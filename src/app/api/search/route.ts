import { NextResponse } from 'next/server';
import { fetchResults, FlightResult } from '../../utils/api';
import { CommonFlight } from '../../types';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { origins, dateFrom, dateTo, departureDays, returnDays } = body;

        // Validate inputs
        if (!origins || !Array.isArray(origins) || origins.length < 2 || !dateFrom || !dateTo) {
            return NextResponse.json({ error: 'Invalid parameters. Need at least 2 origins.' }, { status: 400 });
        }

        const parsedDateFrom = new Date(dateFrom);
        const parsedDateTo = new Date(dateTo);

        // Define all cities excluding origins
        let allCities = [
            // Major Hubs
            'LON', 'PAR', 'FRA', 'AMS', 'MAD', 'BCN', 'MUC', 'ROM', 'ZRH', 'VIE', 'LIS', 'ATH', 'DUB',
            // Northern Europe
            'CPH', 'OSL', 'ARN', 'HEL', 'KEF',
            // Eastern Europe
            'PRG', 'BUD', 'WAW', 'IST', 'SAW', 'KRK', 'OTP',
            // Germany/Central
            'BER', 'HAM', 'DUS', 'GVA', 'BSL', 'BRU', 'CRL',
            // Italy
            'MXP', 'LIN', 'BGY', 'VCE', 'BLQ', 'NAP', 'CTA', 'PMO', 'TRN', 'VRN',
            // Spain/Portugal
            'AGP', 'VLC', 'PMI', 'OPO', 'FAO', 'SVQ',
            // France
            'NCE', 'LYS', 'MRS', 'BOD',
            // UK/Ireland
            'MAN', 'EDI', 'BHX', 'GLA',
            // Others
            'MLA', 'LCA'
        ];

        // Filter out any city that is an origin
        allCities = allCities.filter(city => !origins.includes(city));

        // Split into chunks to avoid URL length limits
        const chunkSize = Math.ceil(allCities.length / 3);
        const cityChunks: string[][] = [];
        for (let i = 0; i < allCities.length; i += chunkSize) {
            cityChunks.push(allCities.slice(i, i + chunkSize));
        }

        // Fetch results for each origin -> all destinations
        // We need to keep track of which results belong to which origin
        const fetchPromises = origins.flatMap(origin =>
            cityChunks.map(chunk =>
                fetchResults(origin, chunk, { start: parsedDateFrom, end: parsedDateTo }, departureDays, returnDays)
                    .then(results => {
                        // Filter out flights where return leg doesn't start from the destination city
                        const validResults = results.filter(flight => {
                            // Find the first segment of the return trip
                            const returnLeg = flight.route.find(r => r.return === 1);

                            // If there's no return leg (one-way), it's valid (or handle as needed)
                            // If there is a return leg, its origin must match the flight's destination
                            if (returnLeg) {
                                return returnLeg.cityCodeFrom === flight.cityCodeTo;
                            }
                            return true;
                        });
                        return { origin, results: validResults };
                    })
            )
        );

        const responses = await Promise.all(fetchPromises);

        // Group flights by Destination|Date -> Origin -> Flight
        // Map<"Dest|Date", Map<"Origin", FlightResult>>
        const potentialMatches = new Map<string, Map<string, FlightResult>>();

        responses.forEach(({ origin, results }) => {
            results.forEach((flight: FlightResult) => {
                const date = flight.local_arrival.split('T')[0];
                const key = `${flight.cityCodeTo}|${date}`;

                if (!potentialMatches.has(key)) {
                    potentialMatches.set(key, new Map());
                }

                const originMap = potentialMatches.get(key)!;

                // If multiple flights from same origin to same dest/date, keep cheapest
                if (!originMap.has(origin) || originMap.get(origin)!.price > flight.price) {
                    originMap.set(origin, flight);
                }
            });
        });

        // Find intersections where ALL origins have a flight
        const commonFlights: CommonFlight[] = [];

        potentialMatches.forEach((originMap, key) => {
            // Check if we have flights from ALL origins
            if (originMap.size === origins.length) {
                const flights = Array.from(originMap.values());
                const combinedPrice = flights.reduce((sum, f) => sum + f.price, 0);
                const cityCodeTo = key.split('|')[0];

                commonFlights.push({
                    cityCodeTo,
                    combinedPrice,
                    flights
                });
            }
        });

        // Sort by combined price and take top 5
        const sortedFlights = commonFlights
            .sort((a, b) => a.combinedPrice - b.combinedPrice)
            .slice(0, 5);

        return NextResponse.json(sortedFlights);

    } catch (error: any) {
        console.error('Search API Error:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

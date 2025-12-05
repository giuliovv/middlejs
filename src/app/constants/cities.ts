// src/app/constants/cities.ts

export interface City {
    code: string;
    name: string;
}

export const cities: City[] = [
    { code: 'AGP', name: 'Malaga' },
    { code: 'AMS', name: 'Amsterdam' },
    { code: 'ARN', name: 'Stockholm' },
    { code: 'ATH', name: 'Athens' },
    { code: 'BCN', name: 'Barcelona' },
    { code: 'BER', name: 'Berlin' },
    { code: 'BGY', name: 'Milan Bergamo' },
    { code: 'BHX', name: 'Birmingham' },
    { code: 'BLQ', name: 'Bologna' },
    { code: 'BRU', name: 'Brussels' },
    { code: 'BUD', name: 'Budapest' },
    { code: 'CGN', name: 'Cologne' },
    { code: 'CPH', name: 'Copenhagen' },
    { code: 'CRL', name: 'Brussels Charleroi' },
    { code: 'CTA', name: 'Catania' },
    { code: 'DUB', name: 'Dublin' },
    { code: 'DUS', name: 'Dusseldorf' },
    { code: 'EDI', name: 'Edinburgh' },
    { code: 'FRA', name: 'Frankfurt' },
    { code: 'GLA', name: 'Glasgow' },
    { code: 'GVA', name: 'Geneva' },
    { code: 'HAM', name: 'Hamburg' },
    { code: 'HEL', name: 'Helsinki' },
    { code: 'IST', name: 'Istanbul' },
    { code: 'KRK', name: 'Krakow' },
    { code: 'LCY', name: 'London City' },
    { code: 'LGW', name: 'London Gatwick' },
    { code: 'LHR', name: 'London Heathrow' },
    { code: 'LIN', name: 'Milan Linate' },
    { code: 'LIS', name: 'Lisbon' },
    { code: 'LON', name: 'London (All Airports)' },
    { code: 'LTN', name: 'London Luton' },
    { code: 'LYS', name: 'Lyon' },
    { code: 'MAD', name: 'Madrid' },
    { code: 'MAN', name: 'Manchester' },
    { code: 'MRS', name: 'Marseille' },
    { code: 'MUC', name: 'Munich' },
    { code: 'MXP', name: 'Milan Malpensa' },
    { code: 'NAP', name: 'Naples' },
    { code: 'NCE', name: 'Nice' },
    { code: 'OSL', name: 'Oslo' },
    { code: 'PAR', name: 'Paris' },
    { code: 'PMI', name: 'Palma de Mallorca' },
    { code: 'PMO', name: 'Palermo' },
    { code: 'PRG', name: 'Prague' },
    { code: 'ROM', name: 'Rome' },
    { code: 'SEN', name: 'London Southend' },
    { code: 'STN', name: 'London Stansted' },
    { code: 'SVQ', name: 'Sevilla' },
    { code: 'TRN', name: 'Turin' },
    { code: 'VCE', name: 'Venice' },
    { code: 'VIE', name: 'Vienna' },
    { code: 'VLC', name: 'Valencia' },
    { code: 'VRN', name: 'Verona' },
    { code: 'WAW', name: 'Warsaw' },
    { code: 'ZRH', name: 'Zurich' },
].sort((a, b) => a.name.localeCompare(b.name));

export const getCityName = (code: string): string => {
    const city = cities.find(c => c.code === code);
    return city ? city.name : code;
};

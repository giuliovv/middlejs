// src/app/types/index.ts
export interface FlightResult {
  price: number;
  cityCodeTo: string;
  local_departure: string;
  local_arrival: string;
  duration: {
    departure: number;
    return: number;
  };
  route: Array<{
    utc_departure: string;
  }>;
  deep_link: string;
}

export interface CommonFlight {
  cityCodeTo: string;
  combinedPrice: number;
  flights: FlightResult[];
}
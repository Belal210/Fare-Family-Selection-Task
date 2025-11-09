export interface Amenity {
  type: string;
  description: string;
  free: boolean;
}

export interface FareFamily {
  code: string;
  itinerary_id: number;
  starts_from_price: number;
  amenities: Amenity[];
}

export interface TripFare {
  trip_index: number;
  flight_id: string;
  fareFamilies: FareFamily[];
}

export interface Combination {
  iti_id: number;
  price: number;
}

export interface Itinerary {
  id: number;
  cabin_class: string | null;
  passengers: Passenger[];
  prices: PassengerPrice;
  trips: ItineraryTrip[];
}

export interface PassengerPrice {
  currency: string;
  total: number;
  base: number;
  taxes: number;
  total_currency: string;
}

export interface Passenger {
  id: number;
  type: string; // "ADT"
  prices: PassengerPrice;
  prices_info: null; 
  ancillaries: []; 
}


export interface ItineraryTrip {
  id: number;
  departure: string;
  arrival: string;
  total_flight_time: number;
  avail_code: string | null;
  flights: number[];
}

export interface FareData {
  tripFares: TripFare[];
  availableCombinations: Record<string, Combination>;
  itineraries: Itinerary[];
}
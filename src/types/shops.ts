export type Coordinates = [number, number];

export interface Shop {
  id: number;
  coordinates: Coordinates;
  name: string;
}

export interface Location {
  name: string;
  center: Coordinates;
  shops: Shop[];
}

export type Locations = Record<string, Location>;
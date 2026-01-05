export interface IStation {
  id: number;
  name: string;
  city: string;
  lat: number;
  lng: number;
}

export interface IStationsState {
  stations: IStation[];
  filteredStations: IStation[];
  selectedCity: string;
  selectedStation: IStation | null;
  loading: boolean;
  error: string | null;
}

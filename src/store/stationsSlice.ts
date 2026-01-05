import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import type { IStation, IStationsState } from "../types";
import { fetchStations } from "../services/api";

const initialState: IStationsState = {
  stations: [],
  filteredStations: [],
  selectedCity: "",
  selectedStation: null,
  loading: false,
  error: null,
};

export const loadStations = createAsyncThunk(
  "stations/loadStations",
  async () => {
    const stations = await fetchStations();
    return stations;
  }
);

const stationsSlice = createSlice({
  name: "stations",
  initialState,
  reducers: {
    setCityFilter: (state, action: PayloadAction<string>) => {
      state.selectedCity = action.payload;
      if (action.payload === "") {
        state.filteredStations = state.stations;
      } else {
        state.filteredStations = state.stations.filter(
          (station) =>
            station.city.toLowerCase() === action.payload.toLowerCase()
        );
      }
    },
    setSelectedStation: (state, action: PayloadAction<IStation | null>) => {
      state.selectedStation = action.payload;
    },
    clearFilter: (state) => {
      state.selectedCity = "";
      state.filteredStations = state.stations;
      state.selectedStation = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadStations.fulfilled, (state, action) => {
        state.loading = false;
        state.stations = action.payload;
        state.filteredStations = action.payload;
      })
      .addCase(loadStations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load stations";
      });
  },
});

export const { setCityFilter, setSelectedStation, clearFilter } =
  stationsSlice.actions;
export default stationsSlice.reducer;

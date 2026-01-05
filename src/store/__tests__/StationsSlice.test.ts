import { describe, it, expect } from "vitest";

import stationsReducer, {
  setCityFilter,
  setSelectedStation,
  clearFilter,
  loadStations,
} from "../stationsSlice";
import type { IStation } from "../../types";

const mockStations: IStation[] = [
  { id: 1, name: "Berlin Hbf", city: "Berlin", lat: 52.5251, lng: 13.3694 },
  { id: 2, name: "Hamburg Hbf", city: "Hamburg", lat: 53.553, lng: 10.0067 },
  {
    id: 3,
    name: "Berlin Ostbahnhof",
    city: "Berlin",
    lat: 52.5108,
    lng: 13.4348,
  },
];

describe("stationsSlice", () => {
  const initialState = {
    stations: [],
    filteredStations: [],
    selectedCity: "",
    selectedStation: null,
    loading: false,
    error: null,
  };

  it("should handle initial state", () => {
    expect(stationsReducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("should handle setCityFilter", () => {
    const state = {
      ...initialState,
      stations: mockStations,
      filteredStations: mockStations,
    };

    const actual = stationsReducer(state, setCityFilter("Berlin"));

    expect(actual.selectedCity).toBe("Berlin");
    expect(actual.filteredStations).toHaveLength(2);
    expect(actual.filteredStations[0].city).toBe("Berlin");
  });

  it("should handle setSelectedStation", () => {
    const state = {
      ...initialState,
      stations: mockStations,
      filteredStations: mockStations,
    };

    const actual = stationsReducer(state, setSelectedStation(mockStations[0]));

    expect(actual.selectedStation).toEqual(mockStations[0]);
  });

  it("should handle clearFilter", () => {
    const state = {
      ...initialState,
      stations: mockStations,
      filteredStations: [mockStations[0]],
      selectedCity: "Berlin",
      selectedStation: mockStations[0],
    };

    const actual = stationsReducer(state, clearFilter());

    expect(actual.selectedCity).toBe("");
    expect(actual.filteredStations).toEqual(mockStations);
    expect(actual.selectedStation).toBeNull();
  });

  it("should handle loadStations.pending", () => {
    const action = { type: loadStations.pending.type };
    const actual = stationsReducer(initialState, action);

    expect(actual.loading).toBe(true);
    expect(actual.error).toBeNull();
  });

  it("should handle loadStations.fulfilled", () => {
    const action = {
      type: loadStations.fulfilled.type,
      payload: mockStations,
    };
    const actual = stationsReducer(initialState, action);

    expect(actual.loading).toBe(false);
    expect(actual.stations).toEqual(mockStations);
    expect(actual.filteredStations).toEqual(mockStations);
  });

  it("should handle loadStations.rejected", () => {
    const action = {
      type: loadStations.rejected.type,
      error: { message: "Failed to fetch" },
    };
    const actual = stationsReducer(initialState, action);

    expect(actual.loading).toBe(false);
    expect(actual.error).toBe("Failed to fetch");
  });
});

import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import StationList from "../StationList";
import stationsReducer from "../../store/stationsSlice";
import type { IStation } from "../../types";

const mockStations: IStation[] = [
  { id: 1, name: "Berlin Hbf", city: "Berlin", lat: 52.5251, lng: 13.3694 },
  { id: 2, name: "Hamburg Hbf", city: "Hamburg", lat: 53.553, lng: 10.0067 },
  { id: 3, name: "Munich Hbf", city: "Munich", lat: 48.1402, lng: 11.5586 },
];

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      stations: stationsReducer,
    },
    preloadedState: {
      stations: {
        stations: mockStations,
        filteredStations: mockStations,
        selectedCity: "",
        selectedStation: null,
        loading: false,
        error: null,
        ...initialState,
      },
    },
  });
};

describe("StationList", () => {
  it("renders all stations when no filter is applied", () => {
    const store = createMockStore();

    const { getByText } = render(
      <Provider store={store}>
        <StationList />
      </Provider>
    );

    expect(getByText("Berlin Hbf")).toBeInTheDocument();
    expect(getByText("Hamburg Hbf")).toBeInTheDocument();
    expect(getByText("Munich Hbf")).toBeInTheDocument();
  });

  it("filters stations by city", () => {
    const store = createMockStore({
      selectedCity: "Berlin",
      filteredStations: [mockStations[0]],
    });

    const { getByText, queryByText } = render(
      <Provider store={store}>
        <StationList />
      </Provider>
    );

    expect(getByText("Berlin Hbf")).toBeInTheDocument();
    expect(queryByText("Hamburg Hbf")).not.toBeInTheDocument();
    expect(queryByText("Munich Hbf")).not.toBeInTheDocument();
  });

  it("displays station count", () => {
    const store = createMockStore();

    const { getByText } = render(
      <Provider store={store}>
        <StationList />
      </Provider>
    );

    expect(getByText(/Showing 3 of 3 stations/)).toBeInTheDocument();
  });

  it("shows message when no stations match filter", () => {
    const store = createMockStore({
      selectedCity: "Frankfurt",
      filteredStations: [],
    });

    const { getByText } = render(
      <Provider store={store}>
        <StationList />
      </Provider>
    );

    expect(
      getByText(/No stations found for the selected city/)
    ).toBeInTheDocument();
  });
});

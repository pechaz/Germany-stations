import { useMemo } from "react";

import { useAppSelector, useAppDispatch } from "../store/hooks";
import { setSelectedStation, setCityFilter } from "../store/stationsSlice";
import type { IStation } from "../types";

const StationList = () => {
  const dispatch = useAppDispatch();
  const { filteredStations, selectedCity, selectedStation, stations } =
    useAppSelector((state) => state.stations);

  const cities = useMemo(() => {
    const uniqueCities = Array.from(
      new Set(stations.map((station) => station.city))
    );
    return uniqueCities.sort();
  }, [stations]);

  const handleStationClick = (station: IStation) => {
    dispatch(setSelectedStation(station));
  };

  const handleCityChange = (city: string) => {
    dispatch(setCityFilter(city));
    dispatch(setSelectedStation(null));
  };

  const handleClearFilter = () => {
    dispatch(setCityFilter(""));
    dispatch(setSelectedStation(null));
  };

  return (
    <div className="flex flex-col h-full bg-white shadow-lg">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Train Stations
        </h2>

        <div className="space-y-3">
          <label
            htmlFor="city-filter"
            className="block text-sm font-medium text-gray-700"
          >
            Filter by City
          </label>
          <select
            id="city-filter"
            value={selectedCity}
            onChange={(e) => handleCityChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          {selectedCity && (
            <button
              onClick={handleClearFilter}
              className="w-full px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredStations.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No stations found for the selected city.
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {filteredStations.map((station) => (
              <li
                key={station.id}
                onClick={() => handleStationClick(station)}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedStation?.id === station.id
                    ? "bg-blue-50 border-l-4 border-blue-500"
                    : "hover:bg-gray-50"
                }`}
              >
                <h3 className="font-semibold text-gray-900">{station.name}</h3>
                <p className="text-sm text-gray-600">{station.city}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-sm text-gray-600 text-center">
          Showing {filteredStations.length} of {stations.length} stations
        </p>
      </div>
    </div>
  );
};

export default StationList;

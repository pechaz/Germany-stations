import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Icon } from "leaflet";

import "leaflet/dist/leaflet.css";

import type { IStation } from "../types";
import { useAppSelector } from "../store/hooks";

const defaultIcon = new Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const selectedIcon = new Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [35, 51],
  iconAnchor: [17, 51],
  popupAnchor: [1, -34],
  shadowSize: [51, 51],
  className: "selected-marker",
});

const MapViewUpdater = ({
  selectedStation,
}: {
  selectedStation: IStation | null;
}) => {
  const map = useMap();

  useEffect(() => {
    if (selectedStation) {
      map.setView([selectedStation.lat, selectedStation.lng], 15, {
        animate: true,
        duration: 1,
      });
    }
  }, [selectedStation, map]);

  return null;
};

const Map = () => {
  const { filteredStations, selectedStation } = useAppSelector(
    (state) => state.stations
  );

  const center: [number, number] = [51.1657, 10.4515];
  const zoom = 6;

  return (
    <div className="h-full w-full">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapViewUpdater selectedStation={selectedStation} />
        {filteredStations.map((station) => (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            icon={
              selectedStation?.id === station.id ? selectedIcon : defaultIcon
            }
          >
            <Popup>
              <div className="text-center">
                <h3 className="font-bold text-lg">{station.name}</h3>
                <p className="text-gray-600">{station.city}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;

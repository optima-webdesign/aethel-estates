// File: components/sections/MapComponent.js
"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

function MapFlyTo({ activeProperty }) {
  const map = useMap();
  useEffect(() => {
    if (activeProperty && activeProperty.lat && activeProperty.lng) {
      map.flyTo([activeProperty.lat, activeProperty.lng], 13, {
        duration: 1.5,
      });
    }
  }, [activeProperty, map]);
  return null;
}

export default function MapComponent({ properties, activeProperty }) {
  const customIcon = useMemo(() => {
    if (typeof window !== "undefined") {
      return new L.Icon({
        iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });
    }
    return null;
  }, []);

  if (!customIcon) {
    return (
      <div className="flex items-center justify-center h-full text-brand-teal font-bold animate-pulse">
        Initializing Map...
      </div>
    );
  }

  return (
    <MapContainer
      center={activeProperty?.lat ? [activeProperty.lat, activeProperty.lng] : [40.7128, -74.006]}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%", zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />

      <MapFlyTo activeProperty={activeProperty} />

      {properties.map((prop) => {
        if (!prop.lat || !prop.lng) return null;
        return (
          <Marker key={prop.id} position={[prop.lat, prop.lng]} icon={customIcon}>
            <Popup className="rounded-xl overflow-hidden font-sans">
              <div className="font-bold text-brand-dark mb-1">{prop.title}</div>
              <div className="text-brand-teal font-black">{prop.price}</div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import truckIconImg from "../../assets/truck.png";
import L from "leaflet";
import API from "../../services/api";
import {io}  from "socket.io-client";

const truckIcon = new L.Icon({
    iconUrl: truckIconImg,
    iconSize: [45 , 45],
    });

const socket = io("http://localhost:5000");

import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

export default function MapTracking() {

  // Pune
const [pickupCoords, setPickupCoords] = useState([18.5204, 73.8567]);
const [dropCoords, setDropCoords] = useState([19.0760, 72.8777]);

    const [trip, setTrip] = useState(null);

  // Vehicle live position
  const [vehiclePosition, setVehiclePosition] = useState([18.5204, 73.8567]);

const getCoordinates = async (place) => {

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
  );

  const data = await response.json();

  if (data.length > 0) {

    return [
      parseFloat(data[0].lat),
      parseFloat(data[0].lon),
    ];
  }

  return null;
};

  // Simulate live movement
 useEffect(() => {

  // FETCH TRIP
  API.get("/trips/tracking/1")
    .then(async (res) => {

      setTrip(res.data);

      const pickupData =
        await getCoordinates(
          res.data.pickup
        );

      const dropData =
        await getCoordinates(
          res.data.drop_location
        );

      if (pickupData) {

        setPickupCoords(
          pickupData
        );

        setVehiclePosition(
          pickupData
        );

      }

      if (dropData) {

        setDropCoords(
          dropData
        );

      }

    });

  // RECEIVE LIVE LOCATION
  socket.on(
    "receive-location",
    (data) => {

      setVehiclePosition([
        data.lat,
        data.lng,
      ]);

    }
  );

  // CLEANUP
  return () => {

    socket.off(
      "receive-location"
    );

  };

}, []);
return (
  <div style={{ display: "flex", height: "100vh" }}>

    {/* LEFT PANEL */}
    <div
      style={{
        width: "320px",
        background: "#111827",
        color: "white",
        padding: "20px",
      }}
    >

      <h1 style={{
        fontSize: "28px",
        fontWeight: "bold",
        marginBottom: "30px",
      }}>
        🚚 Fleet Tracking
      </h1>

      {/* DRIVER CARD */}
      <div
        style={{
          background: "#1F2937",
          padding: "20px",
          borderRadius: "16px",
          marginBottom: "20px",
        }}
      >

        <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
          Driver Details
        </h2>

        <p>👨 Driver: {trip?.driver_name }</p>

        <p>🚛 Vehicle: {trip?.vehicle_name }  </p>

        <p>⚡ Speed: 62 km/h</p>

        <p>⛽ Fuel: 72%</p>

        <p>📍 Status: {trip?.status }</p>

        <p>⏱ ETA: 2h 15m</p>

      </div>

      {/* PROGRESS */}
      <div
        style={{
          background: "#1F2937",
          padding: "20px",
          borderRadius: "16px",
        }}
      >

        <h2 style={{ marginBottom: "15px" }}>
          Trip Progress
        </h2>

        <div
          style={{
            width: "100%",
            height: "16px",
            background: "#374151",
            borderRadius: "20px",
          }}
        >

          <div
            style={{
              width: "45%",
              height: "100%",
              background: "#10B981",
              borderRadius: "20px",
            }}
          />

        </div>

        <p style={{ marginTop: "10px" }}>
          45% Completed
        </p>

      </div>

    </div>

    {/* MAP */}
    <div style={{ flex: 1 }}>

      <MapContainer
        center={pickupCoords}
        zoom={7}
        style={{ height: "100%", width: "100%" }}
      >

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={pickupCoords}>
          <Popup>Pickup</Popup>
        </Marker>

        <Marker position={dropCoords}>
          <Popup>Destination</Popup>
        </Marker>

        <Marker position={vehiclePosition} icon={truckIcon}>
          <Popup>🚚 Live Vehicle</Popup>
        </Marker>

        <Polyline positions={[pickupCoords, vehiclePosition, dropCoords]} />

      </MapContainer>

    </div>

  </div>
);
}
import { useEffect, useState } from "react";
import API from "../../services/api";
import {io}  from "socket.io-client";


const socket = io("http://localhost:5000");
import { motion } from "framer-motion";

import {
  FaMapMarkerAlt,
  FaFlagCheckered,
  FaUser,
  FaTruck,
  FaPlay,
  FaStop,
  FaClock,
} from "react-icons/fa";

export default function DriverDashboard() {

  const [trips, setTrips] = useState([]);

useEffect(() => {

  fetchTrips();

  // LIVE GPS TRACKING
  navigator.geolocation.watchPosition(

    (position) => {

      socket.emit(
        "send-location",
        {

          lat:
            position.coords.latitude,

          lng:
            position.coords.longitude,

        }
      );

      console.log(
        "📍 Sending Location:",
        position.coords.latitude,
        position.coords.longitude
      );

    },

    (err) => {

      console.log(err);

    },

    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000,
    }

  );

}, []);

  const fetchTrips = async () => {
    const res = await API.get("/trips/driver");
    setTrips(res.data);
  };

  const updateStatus = async (id, status) => {

    await API.put(`/trips/${id}`, {
      status,
    });

    fetchTrips();
  };

  const [reports, setReports] = useState({
    fuel_expense: "",
    notes: "",
    proof_image: "",
  });

  const socket = io("http://localhost:5000");

  return (
    <div className="min-h-screen bg-[#0F172A] p-8 text-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold">
            🚚 Driver Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Manage assigned trips in real-time
          </p>
        </div>

        <div className="bg-green-500 px-4 py-2 rounded-xl shadow-lg">
          Online
        </div>

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-5 mb-8">

        <div className="bg-[#1E293B] p-5 rounded-2xl shadow-xl">
          <p className="text-gray-400">Assigned Trips</p>
          <h2 className="text-3xl font-bold mt-2">
            {trips.length}
          </h2>
        </div>

        <div className="bg-[#1E293B] p-5 rounded-2xl shadow-xl">
          <p className="text-gray-400">Completed</p>
          <h2 className="text-3xl font-bold mt-2">
            {
              trips.filter(
                (t) => t.status === "Completed"
              ).length
            }
          </h2>
        </div>

        <div className="bg-[#1E293B] p-5 rounded-2xl shadow-xl">
          <p className="text-gray-400">Ongoing</p>
          <h2 className="text-3xl font-bold mt-2">
            {
              trips.filter(
                (t) => t.status === "Ongoing"
              ).length
            }
          </h2>
        </div>

      </div>

      {/* TRIPS */}
      <div className="grid gap-6">

        {trips.map((trip, index) => (

          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#1E293B] rounded-3xl p-6 shadow-2xl border border-gray-700"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-2xl font-bold mb-4">
                  Trip #{trip.id}
                </h2>

                <div className="space-y-3 text-gray-300">

                  <p className="flex items-center gap-3">
                    <FaUser className="text-blue-400" />
                    Client:
                    <span className="text-white">
                      {trip.client_name}
                    </span>
                  </p>

                  <p className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-pink-400" />
                    Pickup:
                    <span className="text-white">
                      {trip.pickup}
                    </span>
                  </p>

                  <p className="flex items-center gap-3">
                    <FaFlagCheckered className="text-green-400" />
                    Drop:
                    <span className="text-white">
                      {trip.drop_location}
                    </span>
                  </p>

                  <p className="flex items-center gap-3">
                    <FaTruck className="text-yellow-400" />
                    Status:
                    <span className="text-cyan-400 font-bold">
                      {trip.status}
                    </span>
                  </p>

                </div>

              </div>

              {/* STATUS BADGE */}
              <div
                className={`
                  px-4 py-2 rounded-xl font-bold

                  ${
                    trip.status === "Completed"
                      ? "bg-green-500"
                      : trip.status === "Ongoing"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  }
                `}
              >
                {trip.status}
              </div>

            </div>

            {/* PROGRESS */}
            <div className="mt-6">

              <div className="flex justify-between mb-2">

                <p className="flex items-center gap-2 text-gray-400">
                  <FaClock />
                  Trip Progress
                </p>

                <p>
                  {trip.status === "Completed"
                    ? "100%"
                    : trip.status === "Ongoing"
                    ? "60%"
                    : "10%"}
                </p>

              </div>

              <div className="w-full h-4 bg-gray-700 rounded-full">

                <div
                  className={`
                    h-4 rounded-full transition-all duration-500

                    ${
                      trip.status === "Completed"
                        ? "w-full bg-green-500"
                        : trip.status === "Ongoing"
                        ? "w-[60%] bg-yellow-400"
                        : "w-[10%] bg-blue-500"
                    }
                  `}
                />

              </div>

            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-8">

              <button
                onClick={() =>
                  updateStatus(
                    trip.id,
                    "Ongoing"
                  )
                }
                className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 px-5 py-3 rounded-2xl font-bold transition-all"
              >
                <FaPlay />
                Start Trip
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    trip.id,
                    "Completed"
                  )
                }
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-3 rounded-2xl font-bold transition-all"
              >
                <FaStop />
                End Trip
              </button>

            </div>

            {/* REPORT UPLOAD */}
<div className="mt-6 bg-[#0F172A] p-5 rounded-2xl">

  <h2 className="text-xl font-bold mb-4">
    Upload Trip Report
  </h2>

  <input
    type="number"
    placeholder="Fuel Expense"
    className="w-full p-3 rounded-xl bg-gray-800 mb-3"
    onChange={(e) =>
      setReports({
        ...reports,
        fuel_expense: e.target.value,
      })
    }
  />

  <textarea
    placeholder="Trip Notes"
    className="w-full p-3 rounded-xl bg-gray-800 mb-3"
    onChange={(e) =>
      setReports({
        ...reports,
        notes: e.target.value,
      })
    }
  />

  <input
    placeholder="Proof Image URL"
    className="w-full p-3 rounded-xl bg-gray-800 mb-4"
    onChange={(e) =>
      setReports({
        ...reports,
        proof_image: e.target.value,
      })
    }
  />

  <button
    onClick={async () => {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      await API.post("/reports", {

        trip_id: trip.id,

        driver_id: user.id,

        fuel_expense:
          reports.fuel_expense,

        notes:
          reports.notes,

        proof_image:
          reports.proof_image,

      });

      alert("Report Uploaded");

    }}
    className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl font-bold"
  >
    Upload Report
  </button>

</div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const searchData = location.state;

  // 🚨 Prevent direct access
  useEffect(() => {
    if (!searchData) {
      alert("Please search first");
      navigate("/");
    }
  }, []);

  // 🚀 Fetch vehicles
  useEffect(() => {
    API.get("/vehicles")
      .then(res => {
        setCars(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleBook = (car) => {
    navigate("/booking", {
      state: { car, search: searchData }
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* 🔥 SEARCH SUMMARY */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-xl font-semibold">
          {searchData?.pickup} → {searchData?.drop}
        </h2>
        <p className="text-gray-500">
          {searchData?.start} to {searchData?.end}
        </p>
      </div>

      {/* 🔄 LOADING */}
      {loading && <p>Loading vehicles...</p>}

      {/* ❌ EMPTY */}
      {!loading && cars.length === 0 && (
        <p>No vehicles available</p>
      )}

      {/* 🚗 VEHICLE CARDS */}
      <div className="grid grid-cols-3 gap-6">
        {cars.map(car => (
          <div
            key={car.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
          >
            {/* IMAGE */}
            <img
              src="https://cdn.pixabay.com/photo/2012/05/29/00/43/car-49278_1280.jpg"
              alt="car"
              className="rounded mb-3 h-40 w-full object-cover"
            />

            {/* DETAILS */}
            <h3 className="text-lg font-bold">{car.name}</h3>
            <p className="text-gray-600">{car.type}</p>

            <p className="text-green-600 font-semibold mt-2">
              ₹{car.price_per_day}/day
            </p>

            {/* BUTTON */}
            <button
              onClick={() => handleBook(car)}
              className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
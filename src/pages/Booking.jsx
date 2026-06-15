import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Booking() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [days, setDays] = useState(0);
  const [total, setTotal] = useState(0);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🚨 Prevent direct access
  useEffect(() => {
    if (!state) {
      alert("Invalid access");
      navigate("/");
    }
  }, []);

  // 📅 Calculate days + price
  useEffect(() => {
    if (state) {
      const start = new Date(state.search.start);
      const end = new Date(state.search.end);

      const diff = Math.ceil(
        (end - start) / (1000 * 60 * 60 * 24)
      );

      setDays(diff === 0 ? 1 : diff); // Minimum 1 day

      const totalDays = diff === 0 ? 1 : diff;

      setDays(totalDays);

      setTotal(totalDays * state.car.price_per_day);
    }
  }, [state]);

  // 🚀 Confirm booking
  const handleConfirm = async () => {
    if (!user) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      await API.post("/trips", {
        client_id: user.id,
        vehicle_id: state.car.id,
        pickup: state.search.pickup,
        drop_location: state.search.drop,
        start_date: state.search.start,
        end_date: state.search.end,
      });

      alert("Booking Confirmed 🚀");
      navigate("/client");
    } catch (err) {
      alert("Booking Failed");
    }
  };

  return (
  <div className="min-h-screen bg-[#0F172A] flex justify-center items-center p-6">

    <div className="bg-[#111827] text-white p-8 rounded-3xl shadow-2xl w-[550px] border border-gray-700">

      <h2 className="text-4xl font-bold mb-6 text-center">
        🚘 Confirm Booking
      </h2>

      {/* CAR IMAGE */}
      <img
        src={state?.car.image}
        alt="car"
        className="w-full h-56 object-cover rounded-2xl mb-6"
      />

      {/* CAR INFO */}
      <div className="bg-[#1F2937] p-5 rounded-2xl mb-5">

        <h3 className="text-2xl font-bold mb-2">
          {state?.car.name}
        </h3>

        <p className="text-gray-300">
          {state?.car.type}
        </p>

        <p className="text-cyan-400 text-xl mt-2 font-bold">
          ₹{state?.car.price_per_day}/day
        </p>

      </div>

      {/* ROUTE */}
      <div className="bg-[#1F2937] p-5 rounded-2xl mb-5">

        <h3 className="text-xl font-bold mb-3">
          📍 Trip Details
        </h3>

        <p className="mb-2">
          <span className="text-gray-400">
            Pickup:
          </span>
          {" "}
          {state?.search.pickup}
        </p>

        <p className="mb-2">
          <span className="text-gray-400">
            Drop:
          </span>
          {" "}
          {state?.search.drop}
        </p>

        <p>
          <span className="text-gray-400">
            Dates:
          </span>
          {" "}
          {state?.search.start}
          {" → "}
          {state?.search.end}
        </p>

      </div>

      {/* PRICE */}
      <div className="bg-[#1F2937] p-5 rounded-2xl mb-6 flex justify-between items-center">

        <div>
          <p className="text-gray-400">
            Total Days
          </p>

          <h3 className="text-2xl font-bold">
            {days}
          </h3>
        </div>

        <div className="text-right">
          <p className="text-gray-400">
            Total Price
          </p>

          <h3 className="text-3xl font-bold text-green-400">
            ₹{total}
          </h3>
        </div>

      </div>

      {/* BUTTON */}
      <button
        onClick={handleConfirm}
        className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all py-4 rounded-2xl text-xl font-bold"
      >
        Confirm Booking 🚀
      </button>

    </div>

  </div>
);
}
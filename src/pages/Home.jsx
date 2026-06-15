import { useNavigate } from "react-router-dom";
import { useState } from "react";
import LocationInput from "../components/LocationInput";

export default function Home() {
  const navigate = useNavigate(); // ✅ MUST be here

  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    start: new Date().toISOString().split("T")[0], // Today's date
    end: "",
  });

  return (
    <div
      className="h-screen w-full bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg')",
      }}
    >
      <div className="h-full w-full bg-black/60 flex flex-col">

        {/* NAVBAR */}
        <div className="flex justify-between items-center px-10 py-5 text-white">
          <h1 className="text-2xl font-bold">🚗 FleetPro</h1>

          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="bg-green-500 px-4 py-2 rounded-lg"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="bg-green-500 px-4 py-2 rounded-lg"
            >
              Register
            </button>
          </div>
        </div>

        {/* CENTER */}
        <div className="flex flex-1 items-center justify-center">
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl w-[800px] shadow-xl">

            <h2 className="text-white text-3xl text-center mb-6">
              Rent a Car 🚗
            </h2>

              <div className="grid grid-cols-4 gap-4">

              <LocationInput
                placeholder="Pickup Location"
                onSelect={(val) => setForm({ ...form, pickup: val })}
              />

              <LocationInput
                placeholder="Drop Location"
                onSelect={(val) => setForm({ ...form, drop: val })}
              />

                <input
                  type="date"
                  className="p-3 rounded bg-white"
                  value={form.start}
                  onChange={(e) => setForm({ ...form, start: e.target.value })}
                />

                <input
                  type="date"
                  className="p-3 rounded bg-white"
                  value={form.end}
                  onChange={(e) => setForm({ ...form, end: e.target.value })}
                />

              </div>

              <button
                onClick={() => {
                  if (!form.pickup || !form.drop || !form.start || !form.end) {
                    alert("Fill all fields");
                    return;
                  }

                  navigate("/cars", { state: form });
                }}
                className="w-full mt-5 bg-green-500 text-white py-3 rounded-lg"
              >
                Search Cars
              </button>
          </div>
        </div>
      </div>
    </div>
  );
}
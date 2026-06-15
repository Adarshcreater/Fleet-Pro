import { useEffect, useState } from "react";
import API from "../../services/api";


export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  const [selected, setSelected] = useState({});

  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const tripsRes = await API.get("/trips/admin");
    const driversRes = await API.get("/drivers");
    const vehiclesRes = await API.get("/vehicles");

    setTrips(tripsRes.data);
    setDrivers(driversRes.data);
    setVehicles(vehiclesRes.data);
  };  

  const handleAssign = async (tripId, driver_id, vehicle_id) => {
    if (!driver_id || !vehicle_id) {
      alert("Select driver and vehicle");
      return;
    }

    await API.put(`/trips/assign/${tripId}`, {
      driver_id,
      vehicle_id,
    });

    fetchData();
  };

  const handleStatus = async (id, status) => {
    await API.put(`/trips/${id}`, { status });
    fetchData();
  };

return (
  <div className="p-6 bg-gray-100 min-h-screen">
    <h1 className="text-3xl font-bold mb-6">
      🚗 Trip Management
    </h1>

    <div className="grid gap-4">
      {trips.map((t) => (
        <div
          key={t.id}
          className="bg-white rounded-2xl shadow p-5"
        >
          {/* TOP */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">
                Trip #{t.id}
              </h2>

              <p className="text-gray-500">
                {t.pickup} → {t.drop_location}
              </p>
            </div>

            <StatusBadge status={t.status} />
          </div>

          {/* TIMELINE */}
          <div className="flex items-center gap-3 mt-5">
            <Step active={true} title="Booked" />

            <Line />

            <Step
              active={
                t.status === "Assigned" ||
                t.status === "Ongoing" ||
                t.status === "Completed"
              }
              title="Assigned"
            />

            <Line />

            <Step
              active={
                t.status === "Ongoing" ||
                t.status === "Completed"
              }
              title="Ongoing"
            />

            <Line />

            <Step
              active={t.status === "Completed"}
              title="Completed"
            />
          </div>

          {/* ASSIGN */}
          {t.status === "Pending" && (
            <div className="flex gap-3 mt-5">

              <select
                className="border p-2 rounded"
                onChange={(e) =>
                  setSelected({
                    ...selected,
                    [t.id]: {
                      ...selected[t.id],
                      driver_id: e.target.value,
                    },
                  })
                }
              >
                <option>Select Driver</option>

                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <select
                className="border p-2 rounded"
                onChange={(e) =>
                  setSelected({
                    ...selected,
                    [t.id]: {
                      ...selected[t.id],
                      vehicle_id: e.target.value,
                    },
                  })
                }
              >
                <option>Select Vehicle</option>

                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>

              <button
                onClick={() =>
                  handleAssign(
                    t.id,
                    selected[t.id]?.driver_id,
                    selected[t.id]?.vehicle_id
                  )
                }
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-lg"
              >
                Assign
              </button>
            </div>
          )}

          {/* ACTIONS */}
          <div className="flex gap-3 mt-5">

            {t.status === "Assigned" && (
              <button
                onClick={() =>
                  handleStatus(t.id, "Ongoing")
                }
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
              >
                Start Trip
              </button>
            )}

            {t.status === "Ongoing" && (
              <button
                onClick={() =>
                  handleStatus(t.id, "Completed")
                }
                className="bg-green-500 text-white px-4 py-2 rounded-lg"
              >
                Complete Trip
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);
}
function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-gray-200 text-gray-700",
    Assigned: "bg-blue-100 text-blue-600",
    Ongoing: "bg-yellow-100 text-yellow-700",
    Completed: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function Step({ active, title }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-6 h-6 rounded-full ${
          active ? "bg-blue-500" : "bg-gray-300"
        }`}
      />

      <p className="text-xs mt-1">{title}</p>
    </div>
  );
}

function Line() {
  return <div className="flex-1 h-1 bg-gray-300" />;
}
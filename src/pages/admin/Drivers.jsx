import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    const res = await API.get("/drivers");
    setDrivers(res.data);
  };

  const approveDriver = async (id) => {
    try {
      await API.put(`/drivers/approve/${id}`);
      fetchDrivers();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDriver = async (id) => {
    try {
      await API.delete(`/drivers/${id}`);
      fetchDrivers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        👨‍✈️ Driver Management
      </h1>

      <div className="grid gap-4">
        {drivers.map((d) => (
          <div
            key={d.id}
            className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-semibold">{d.name}</h2>

              <p className="text-gray-500">
                License: {d.license || "N/A"}
              </p>

              <div className="mt-2">
                {d.status === "approved" ? (
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                    Approved
                  </span>
                ) : (
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                    Pending Approval
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              {d.status !== "approved" && (
                <button
                  onClick={() => approveDriver(d.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Approve
                </button>
              )}

              <button
                onClick={() => deleteDriver(d.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    number: "",
    type: "",
    status: "Available",
  });

  const fetchVehicles = async () => {
    const res = await API.get("/vehicles");
    setVehicles(res.data);
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleAdd = async () => {
    await API.post("/vehicles", form);
    fetchVehicles();
  };

  const handleDelete = async (id) => {
    await API.delete(`/vehicles/${id}`);
    fetchVehicles();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">🚗 Vehicles</h2>

      <div className="flex gap-2 mb-4">
        <input placeholder="Number" onChange={(e)=>setForm({...form, number:e.target.value})}/>
        <input placeholder="Type" onChange={(e)=>setForm({...form, type:e.target.value})}/>
        <button onClick={handleAdd} className="bg-blue-500 text-white px-3">Add</button>
      </div>

      {vehicles.map(v => (
        <div key={v.id} className="flex justify-between border p-2 mb-2">
          <span>{v.number} - {v.type}</span>
          <button onClick={()=>handleDelete(v.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
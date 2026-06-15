import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Fuel() {
  const [fuel, setFuel] = useState([]);
  const [form, setForm] = useState({ vehicle_id: "", litres: "", cost: "" });

  const fetch = async () => {
    const res = await API.get("/fuel");
    setFuel(res.data);
  };

  useEffect(() => { fetch(); }, []);

  const handleAdd = async () => {
    await API.post("/fuel", form);
    fetch();
  };

  return (
    <div>
      <h2>Fuel Logs</h2>

      <input placeholder="Vehicle ID" onChange={e=>setForm({...form, vehicle_id:e.target.value})}/>
      <input placeholder="Litres" onChange={e=>setForm({...form, litres:e.target.value})}/>
      <input placeholder="Cost" onChange={e=>setForm({...form, cost:e.target.value})}/>

      <button onClick={handleAdd}>Add</button>

      {fuel.map(f => (
        <div key={f.id}>
          {f.name} | {f.litres}L | ₹{f.cost}
        </div>
      ))}
    </div>
  );
}
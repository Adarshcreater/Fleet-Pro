import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
  name: "",
  username: "",
  email: "",
  phone: "",
  license: "",
  password: "",
  confirm_password: "",
  role: "client",
});

  const handleRegister = async () => {
    if (
  !form.name ||
  !form.username ||
  !form.email ||
  !form.phone ||
  !form.password ||
  !form.confirm_password
) {
      alert("All fields required");
      return;
    }

    if (form.password !== form.confirm_password) {
      alert("Passwords do not match");
      return;
    }
    
    if (form.role === "driver" && !form.license) {
      alert("License number required for drivers");
      return;
    } 


    try {
      await API.post("/auth/register", form);
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || "Registration Failed");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-white p-6 rounded-xl w-80 shadow-lg">
        <h2 className="text-2xl mb-4 text-center">Register</h2>

        <input
          placeholder="Name"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

          <input 
          placeholder="Username"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
            placeholder="Phone Number"
            className="w-full p-2 border mb-3 rounded"
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          {form.role === "driver" && (
          <input
            placeholder="License Number"
            className="w-full p-2 border mb-3 rounded"
            onChange={(e) =>
              setForm({ ...form, license: e.target.value })
            }
          />
        )}

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
        />

        <select
          className="w-full p-2 border mb-2"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="client">User</option>
          <option value="driver">Driver</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 text-white p-2 rounded"
        >
          Register
        </button>
      </div>
    </div>
  );
}
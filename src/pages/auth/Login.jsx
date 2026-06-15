import { useState, useContext } from "react";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    console.log("🚀 Sending request:", form);

    try {
      const res = await API.post("/auth/login", form);

      //store token
      localStorage.setItem("token", res.data.token);

      login(res.data);
      
      console.log("✅ Response:", res.data);

      login(res.data);

      if(!form.email || !form.password) {
        alert("Please fill in all fields");
        return;
      }

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else if (res.data.user.role === "client") {
        navigate("/client");
      } else {
        navigate("/driver");
      }

    } 
    catch (err) {
      const msg = err.response?.data?.msg || "";

      if (msg === "Waiting for admin approval") {
        alert("Driver not approved yet");
      } else if (msg === "User not found") {
        alert("Please register first");
        navigate("/register");
      } else {
        alert("Invalid credentials");
      }
      if (msg === "waiting for admin approval") {
        alert("Driver not approved yet. Please wait for admin approval.");
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-white p-6 rounded-xl w-80 shadow-lg">
        <h2 className="text-2xl mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-3 rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Login
        </button>

        <p className="text-sm text-center mt-3">
          New user?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-600 cursor-pointer"
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}
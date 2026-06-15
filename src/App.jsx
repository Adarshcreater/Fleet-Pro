import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import ClientDashboard from "./pages/client/Dashboard";
import DriverDashboard from "./pages/driver/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Vehicles from "./pages/admin/Vehicles";
import Drivers from "./pages/admin/Drivers";
import Trips from "./pages/admin/Trips";
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import Booking from "./pages/Booking";
import Register from "./pages/auth/Register";
import AdminLayout from "./pages/admin/adminLayout";
import Payments from "./pages/admin/Payments";
import Analytics from "./pages/admin/Analytics";
import MapTracking from "./pages/admin/MapTracking";



function App() {
  return (
<BrowserRouter>
  <Routes>

    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route
      path="/admin"
      element={
        <ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>
      }
    />

    <Route path="/admin/*" element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="drivers" element={<Drivers />} />
      <Route path="trips" element={<Trips />} />
      <Route path="vehicles" element={<Vehicles />} />
      <Route path="payments" element={<Payments/>} />
      <Route path="analytics" element={<Analytics/>} />
      <Route path="tracking" element={<MapTracking/>} />
    </Route>

    <Route
      path="/client"
      element={
        <ProtectedRoute role="client">
          <ClientDashboard />
        </ProtectedRoute>
      }
    />

    <Route
      path="/driver"
      element={
        <ProtectedRoute role="driver">
          <DriverDashboard />
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin/vehicles"
      element={
        <ProtectedRoute role="admin">
          <Vehicles />
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin/drivers"
      element={
        <ProtectedRoute role="admin">
          <Drivers />
        </ProtectedRoute>
      }
    />

    <Route
      path="/admin/payments"
      element={
        <ProtectedRoute role="admin">
          <Payments />
        </ProtectedRoute>
      }
    />


    <Route
      path="/admin/trips"
      element={
        <ProtectedRoute role="admin">
          <Trips />
        </ProtectedRoute>
      }
    />
        <Route path="/home" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/payments"element={<Payments />}
      />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
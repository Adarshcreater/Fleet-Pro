import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* SIDEBAR */}
      <div
        style={{
          width: "250px",
          background: "white",
          padding: "20px",
          borderRight: "1px solid #ddd",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
          🚘 FleetPro
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginTop: "40px",
          }}
        >
          <Link to="/admin">Dashboard</Link>
          <Link to="/admin/drivers">Drivers</Link>
          <Link to="/admin/trips">Trips</Link>
          <Link to="/admin/vehicles">Vehicles</Link>
          <Link to="/admin/payments">Payments</Link>
          <Link to="/admin/analytics">Analytics</Link>
          <Link to="/admin/tracking">Map Tracking</Link>
        </div>
      </div>

      {/* CONTENT */}
      <div
        style={{
          flex: 1,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <Outlet />
      </div>

    </div>
  );
}
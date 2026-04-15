import { useState } from "react";
import AdminPanel from "./AdminPanel";

export default function UserGateway() {
  const [user, setUser] = useState({
    name: "Alex",
    role: "admin",
    status: "active",
  });

  // 🚫 Suspended
  if (user.status === "suspended") {
    return (
      <div className="alert-danger">
        ⚠️ Your account is suspended. Please contact support.
      </div>
    );
  }

  // 👑 Admin
  if (user.role === "admin") {
    return (
      <div className="container card">
        <AdminPanel user={user} />

        <button
          className="btn btn-admin"
          onClick={() => setUser({ ...user, role: "user" })}
        >
          Switch to User 👤
        </button>
      </div>
    );
  }

  // 👤 User
  return (
    <div className="container card">
      <h2>Welcome, {user.name}</h2>

      <button
        className="btn btn-user"
        onClick={() => setUser({ ...user, role: "admin" })}
      >
        Switch to Admin 
      </button>
    </div>
  );
}
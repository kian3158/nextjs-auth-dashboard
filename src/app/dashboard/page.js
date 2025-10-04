"use client";

import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";
import api from "@/lib/axios"; // axios instance
import "../globals.css";

export default function Dashboard() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch profile on load
  useEffect(() => {
    api.get("/profile")
      .then((res) => {
        setUser({ name: res.data.name, email: res.data.email });
      })
      .catch((err) => {
        console.error("Error fetching profile:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  // Update profile
  const handleUpdate = async () => {
    setMessage("");
    try {
      const res = await api.put("/profile", {
        name: user.name,
        email: user.email,
        password,
      });
      setMessage(res.data.message);
      setPassword("");
    } catch (err) {
      console.error("Update error:", err);
      setMessage("Update failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <main>
      <div className="container">
        <h1>Dashboard</h1>

        {message && (
          <p className={message.includes("successfully") ? "success" : "error"}>
            {message}
          </p>
        )}

        <input
          type="text"
          placeholder="Name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="dashboard-buttons">
          <button className="primary" onClick={handleUpdate}>
            Update
          </button>
          <button
            className="danger"
            onClick={() => signOut({ redirect: true, callbackUrl: "/signin" })}
          >
            Sign Out
          </button>
        </div>
      </div>
    </main>
  );
}

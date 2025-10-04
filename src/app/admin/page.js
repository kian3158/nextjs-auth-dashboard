"use client";

import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import "../globals.css";

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    api.get("/users")
      .then((res) => setUsers(res.data))
      .catch(() => setError("You are not authorized to view this page."));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!users.length) return <p>Loading users...</p>;

  return (
    <main>
      <div className="container">
        <h1>Admin Dashboard</h1>

        <div className="dashboard-buttons" style={{ marginBottom: "1rem" }}>
          <button className="primary" onClick={() => router.push("/dashboard")}>
            My Dashboard
          </button>
          <button
            className="danger"
            onClick={() => signOut({ redirect: true, callbackUrl: "/signin" })}
          >
            Sign Out
          </button>
        </div>

        <ul className="admin-list">
          {users.map((u) => (
            <li key={u.id} className="admin-list-item">
              <div className="user-info">
                <strong className="name">
                  {u.name || "(No name)"}
                  {u.role === "ADMIN" && (
                    <span className="admin-badge" title="Admin"></span>
                  )}
                </strong>
                <span className="email">{u.email}</span>
                <span className="role">{u.role}</span>
                <span className="createdAt">{new Date(u.createdAt).toLocaleDateString()}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

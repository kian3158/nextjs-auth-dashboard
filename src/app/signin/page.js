"use client";

import { signIn, getSession } from "next-auth/react";
import { useState } from "react";
import "../globals.css";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Sign in with credentials
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false, // important to handle redirect manually
    });

    if (res?.error) {
      setError("Invalid credentials");
      return;
    }

    // Fetch session after successful login
    const session = await getSession();

    if (!session) {
      setError("Failed to get session");
      return;
    }

    // Redirect based on role
    if (session.user.role === "ADMIN") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/dashboard";
    }
  };

  return (
    <main>
      <div className="container">
        <h1>Sign In</h1>
        {error && <p style={{ color: "var(--danger)" }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="primary">Sign In</button>
        </form>
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          Don’t have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </main>
  );
}

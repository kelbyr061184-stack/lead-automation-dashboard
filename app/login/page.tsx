"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function login() {
    if (loading) return;

    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    try {
      setLoading(true);

      // ✅ LOGIN REAL contra backend producción
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const token = res.data.token;

      if (!token) {
        throw new Error("Token not received");
      }

      // ✅ guardar token (frontend)
      localStorage.setItem("token", token);

      // ✅ cookie para middleware Next.js
      document.cookie = `token=${token}; path=/`;

      // ✅ redireccionar dashboard
      router.push("/dashboard");

    } catch (error: any) {
      console.error(error);
      alert(
        error?.response?.data?.message ||
        "Login failed"
      );
      setLoading(false);
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-zinc-950 text-white">
      <div className="bg-zinc-900 p-8 rounded-xl shadow-lg w-[350px] space-y-4 border border-zinc-800">

        <h1 className="text-2xl font-bold text-center">
          🚀 Lead Automation Platform
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-zinc-700 bg-zinc-800 p-2 w-full rounded outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-zinc-700 bg-zinc-800 p-2 w-full rounded outline-none"
        />

        <button
          onClick={login}
          disabled={loading}
          className="bg-white text-black w-full py-2 rounded font-semibold hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </div>
    </div>
  );
}
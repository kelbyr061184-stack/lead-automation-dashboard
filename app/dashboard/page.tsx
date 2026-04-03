"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);

  // Evita hydration mismatch en Next.js
  useEffect(() => {
    setMounted(true);
  }, []);

  function logout() {
    // borrar cookie auth
    document.cookie = "token=; path=/; max-age=0";

    // redirigir al login
    window.location.href = "/login";
  }

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-black text-white p-10">
      {/* HEADER */}
      <div className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            🚀 Lead Automation Platform
          </h1>

          <p className="text-gray-400">
            Dashboard principal
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Leads" value="124" />
        <Card title="Automations" value="8" />
        <Card title="Executions Today" value="37" />
      </div>
    </main>
  );
}

/* =========================
   CARD COMPONENT
========================= */
function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-zinc-600 transition">
      <p className="text-gray-400">{title}</p>

      <h2 className="text-3xl font-semibold mt-2">
        {value}
      </h2>
    </div>
  );
}
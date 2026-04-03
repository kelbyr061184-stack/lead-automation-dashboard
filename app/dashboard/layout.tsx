"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    }
  }, []);

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <aside className="w-64 bg-black text-white p-6 space-y-6">
        <h2 className="text-xl font-bold">🚀 LAP</h2>

        <nav className="space-y-3">
          <p className="cursor-pointer">Dashboard</p>
          <p className="cursor-pointer">Leads</p>
          <p className="cursor-pointer">Automations</p>
        </nav>

        <button
          onClick={logout}
          className="bg-red-500 px-3 py-2 rounded"
        >
          Logout
        </button>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-10 bg-gray-100">
        {children}
      </main>
    </div>
  );
}
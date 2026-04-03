"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";

type Lead = {
  _id: string;
  email: string;
  name?: string;
  source?: string;
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);

  // ======================
  // LOAD LEADS
  // ======================
  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/leads");

      setLeads(res.data?.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load leads");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }

  // ======================
  // CREATE LEAD
  // ======================
  async function createLead() {
    if (!email) return;

    try {
      setCreating(true);

      await API.post("/leads", {
        email,
        name,
        source: "dashboard",
      });

      setEmail("");
      setName("");

      await fetchLeads();
    } catch (err) {
      console.error(err);
      setError("Failed to create lead");
    } finally {
      setCreating(false);
    }
  }

  // ======================
  // UI
  // ======================
  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">
        🚀 Leads Dashboard
      </h1>

      {/* CREATE LEAD */}
      <div className="border rounded-xl p-6 mb-10 space-y-4 shadow-sm">
        <h2 className="text-xl font-semibold">
          Create Lead
        </h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
        />

        <input
          type="email"
          placeholder="Email *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded"
        />

        <button
          onClick={createLead}
          disabled={creating || !email}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {creating ? "Creating..." : "Create Lead"}
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      {/* LOADING */}
      {loading && <p>Loading leads...</p>}

      {/* EMPTY STATE */}
      {!loading && leads.length === 0 && (
        <div className="border rounded-lg p-6 text-center text-gray-500">
          No leads yet.
          <br />
          Create your first automation lead 🚀
        </div>
      )}

      {/* LEADS LIST */}
      <div className="grid gap-4">
        {leads.map((lead) => (
          <div
            key={lead._id}
            className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            <p className="font-semibold text-lg">
              {lead.email}
            </p>

            {lead.name && (
              <p className="text-gray-600">
                {lead.name}
              </p>
            )}

            {lead.source && (
              <p className="text-xs text-gray-400 mt-1">
                Source: {lead.source}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
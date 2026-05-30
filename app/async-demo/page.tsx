"use client";

import { useState, useEffect } from "react";

export default function AsyncDemoPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  async function loadData() {
    try {
const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function refresh() {
    setRefreshing(true);
    await loadData();
  }

  if (loading) {
    return (
      <div className="p-6 space-y-3">
        <div className="h-6 w-48 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <p role="alert" className="text-red-600">
          Error: {error}
        </p>
      </div>
    );
  }

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">
        Week 7 Async Fetch Demo
      </h1>

      <button
        onClick={refresh}
        disabled={refreshing}
        aria-busy={refreshing}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        {refreshing ? "Refreshing..." : "Refresh Data"}
      </button>

      <div className="border p-4 rounded">
        <h2 className="font-bold">{data.name}</h2>
        <p>Email: {data.email}</p>
        <p>Company: {data.company.name}</p>
        <p>Website: {data.website}</p>
      </div>
    </main>
  );
}

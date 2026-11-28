"use client";

import { useRouter } from "next/navigation";
import { clearAuthData } from "@/lib/auth";

export default function DashboardPage() {
  const router = useRouter();

  function handleLogout() {
    clearAuthData();
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <section className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold">LabGuard-X Dashboard</h1>
            <p className="text-slate-400 mt-2">
              Initial dashboard placeholder for A-02 authentication flow.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2 font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
            <h2 className="font-semibold text-lg">Devices</h2>
            <p className="text-slate-400 mt-2">
              Device overview will be added in upcoming tasks.
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
            <h2 className="font-semibold text-lg">Alerts</h2>
            <p className="text-slate-400 mt-2">
              Alert summary will be shown here after backend integration.
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
            <h2 className="font-semibold text-lg">Environment</h2>
            <p className="text-slate-400 mt-2">
              Temperature and humidity data will be shown in later phases.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-blue-500/10 border border-blue-500/40 p-5 text-blue-200">
          A-02 status: Login UI is integration-ready using Suleman&apos;s
          authentication API contract. Full backend testing is pending backend
          availability.
        </div>
      </section>
    </main>
  );
}
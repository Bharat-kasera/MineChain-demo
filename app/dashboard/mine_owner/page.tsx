"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/lib/store";
import Link from "next/link";

export default function MineOwnerDashboard() {
  const user = useStore((state) => state.user);
  
  // Dummy analytics data
  const stats = [
    { label: "Total Shipments", value: "1,456", change: "+28%", color: "text-green-500" },
    { label: "Active DOs", value: "18", change: "+7", color: "text-blue-500" },
    { label: "Pending Requests", value: "9", change: "New", color: "text-amber-500" },
    { label: "Total Value", value: "₹45.2L", change: "+32%", color: "text-green-500" },
  ];

  const [rating, setRating] = useState(4);

  return (
    <DashboardLayout role="mine_owner">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.fullName}!</h1>
          <p className="text-zinc-400">Monitor your mining operations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-zinc-400 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`px-2 py-1 bg-zinc-800 rounded text-xs font-medium ${stat.color}`}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating Widget */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Mine Rating</h3>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className="focus:outline-none"
                  disabled
                >
                  <svg
                    className={`w-8 h-8 ${star <= rating ? "text-amber-500" : "text-zinc-700"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
            </div>
            <span className="text-2xl font-bold">{rating}.0 / 5</span>
          </div>
          <p className="text-sm text-zinc-400 mt-2">Based on 1,456 completed shipments</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/dashboard/mine_owner/requests">
            <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl p-6 text-left hover:from-amber-600 hover:to-orange-700 transition-all">
              <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <h4 className="font-semibold mb-1">New Shipment</h4>
              <p className="text-sm text-white/80">Create shipment request</p>
            </button>
          </Link>
          
          <Link href="/dashboard/mine_owner/delivery-orders">
            <button className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-left hover:border-amber-500/50 transition-all">
              <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h4 className="font-semibold mb-1">Track Shipments</h4>
              <p className="text-sm text-zinc-400">View all shipments</p>
            </button>
          </Link>
          
          <Link href="/dashboard/mine_owner/tracking">
            <button className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-left hover:border-amber-500/50 transition-all">
              <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h4 className="font-semibold mb-1">Live Tracking</h4>
              <p className="text-sm text-zinc-400">Monitor truck locations</p>
            </button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}


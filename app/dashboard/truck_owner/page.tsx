"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore } from "@/lib/store";

export default function TruckOwnerDashboard() {
  const user = useStore((state) => state.user);
  
  // Dummy analytics data
  const stats = [
    { label: "Total Deliveries", value: "156", change: "+12%", color: "text-green-500" },
    { label: "Active DOs", value: "8", change: "+3", color: "text-blue-500" },
    { label: "Pending Requests", value: "5", change: "New", color: "text-amber-500" },
    { label: "Total Revenue", value: "₹12.5L", change: "+18%", color: "text-green-500" },
  ];

  const recentActivity = [
    { action: "Request Accepted", time: "2 hours ago", status: "success" },
    { action: "DO Completed", time: "5 hours ago", status: "success" },
    { action: "New Request Received", time: "1 day ago", status: "pending" },
  ];

  const [rating, setRating] = useState(4);

  return (
    <DashboardLayout role="truck_owner">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.fullName}!</h1>
          <p className="text-zinc-400">Here's what's happening with your fleet today</p>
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
          <h3 className="text-xl font-semibold mb-4">Your Rating</h3>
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
          <p className="text-sm text-zinc-400 mt-2">Based on 127 completed deliveries</p>
        </div>

        {/* Recent Activity */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                  <span>{activity.action}</span>
                </div>
                <span className="text-sm text-zinc-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/dashboard/truck_owner/requests" className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl p-6 text-left hover:from-amber-600 hover:to-orange-700 transition-all block">
            <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h4 className="font-semibold mb-1">View Requests</h4>
            <p className="text-sm text-white/80">Check pending delivery requests</p>
          </Link>
          
          <Link href="/dashboard/truck_owner/delivery-orders" className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-left hover:border-amber-500/50 transition-all block">
            <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            <h4 className="font-semibold mb-1">Scan QR</h4>
            <p className="text-sm text-zinc-400">Update delivery status</p>
          </Link>
          
          <Link href="/dashboard/truck_owner/tracking" className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-left hover:border-amber-500/50 transition-all block">
            <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h4 className="font-semibold mb-1">Track Fleet</h4>
            <p className="text-sm text-zinc-400">View real-time locations</p>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}


"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { getRoleName } from "@/lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: string;
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const router = useRouter();
  const { user, logout } = useStore();
  const [activeTab, setActiveTab] = useState("");

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Navigation */}
      <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-3">
                <Image 
                  src="/icons/Circle_Logo.png" 
                  alt="MineChain Logo" 
                  width={40} 
                  height={40}
                  className="rounded-lg"
                />
                <span className="text-xl font-bold">MineChain</span>
              </Link>
              
              <div className="hidden md:flex items-center gap-1 px-3 py-1.5 bg-zinc-800 rounded-lg text-sm">
                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-zinc-300">{getRoleName(role)}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:block text-sm text-zinc-400">
                {user.fullName}
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Secondary Navigation */}
      <div className="border-b border-zinc-800 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            <Link
              href={`/dashboard/${role}`}
              className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
            >
              Dashboard
            </Link>
            <Link
              href={`/dashboard/${role}/requests`}
              className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
            >
              Requests
            </Link>
            <Link
              href={`/dashboard/${role}/delivery-orders`}
              className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
            >
              Delivery Orders
            </Link>
            <Link
              href={`/dashboard/${role}/chat`}
              className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
            >
              Messages
            </Link>
            <Link
              href={`/dashboard/${role}/tracking`}
              className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
            >
              Tracking
            </Link>
            <Link
              href={`/dashboard/${role}/associations`}
              className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
            >
              Associations
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}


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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navLinks = [
    { href: `/dashboard/${role}`, label: "Dashboard" },
    { href: `/dashboard/${role}/requests`, label: "Requests" },
    { href: `/dashboard/${role}/delivery-orders`, label: "Delivery Orders" },
    { href: `/dashboard/${role}/chat`, label: "Messages" },
    { href: `/dashboard/${role}/tracking`, label: "Tracking" },
    { href: `/dashboard/${role}/associations`, label: "Associations" },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Navigation */}
      <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Side - Logo */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <Image 
                  src="/icons/Circle_Logo.png" 
                  alt="MineChain Logo" 
                  width={35} 
                  height={35}
                  className="rounded-lg"
                />
                <span className="text-lg sm:text-xl font-bold">MineChain</span>
              </Link>
              
              <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 bg-zinc-800 rounded-lg text-xs sm:text-sm ml-2">
                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-zinc-300">{getRoleName(role)}</span>
              </div>
            </div>

            {/* Right Side - User & Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden lg:block text-sm text-zinc-400 truncate max-w-[150px]">
                {user.fullName}
              </div>
              
              {/* Desktop Logout */}
              <button
                onClick={handleLogout}
                className="hidden sm:block px-3 sm:px-4 py-2 text-xs sm:text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              >
                Logout
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-zinc-800 bg-zinc-900">
            <div className="px-4 py-3 space-y-1">
              {/* User Info */}
              <div className="pb-3 mb-3 border-b border-zinc-800">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-sm text-zinc-400">{getRoleName(role)}</span>
                </div>
                <div className="text-sm font-medium">{user.fullName}</div>
                <div className="text-xs text-zinc-400">{user.email}</div>
              </div>

              {/* Navigation Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-sm font-medium hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Logout */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left px-4 py-3 text-sm font-medium text-red-400 hover:bg-zinc-800 rounded-lg transition-colors mt-2"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Desktop Secondary Navigation */}
      <div className="hidden sm:block border-b border-zinc-800 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium border-b-2 border-transparent hover:border-amber-500 transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}


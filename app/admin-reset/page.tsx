"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { database } from "@/lib/firebase";
import { ref, remove } from "firebase/database";
import toast, { Toaster } from "react-hot-toast";

export default function AdminResetPage() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Simple password - change this to whatever you want
  const ADMIN_PASSWORD = "minechain2025";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      toast.success("Access granted!");
    } else {
      toast.error("Wrong password!");
    }
  };

  const handleResetAll = async () => {
    if (!confirm("⚠️ This will DELETE ALL DATA from Firebase!\n\nRequests, Delivery Orders, Messages, Chat Threads - EVERYTHING will be cleared.\n\nAre you absolutely sure?")) {
      return;
    }

    setIsResetting(true);
    
    try {
      // Delete all data from Firebase
      const requests = ref(database, 'requests');
      const deliveryOrders = ref(database, 'delivery_orders');
      const messages = ref(database, 'messages');
      const chatThreads = ref(database, 'chat_threads');
      const shipmentNotifications = ref(database, 'shipment_notifications');
      const associationChat = ref(database, 'association_chat');

      await Promise.all([
        remove(requests),
        remove(deliveryOrders),
        remove(messages),
        remove(chatThreads),
        remove(shipmentNotifications),
        remove(associationChat)
      ]);

      // Clear local storage
      if (typeof window !== 'undefined') {
        localStorage.clear();
      }

      toast.success("✅ All data cleared successfully!");
      toast.success("🔄 Refresh the page to start fresh!", { duration: 5000 });
      
    } catch (error) {
      console.error("Reset error:", error);
      toast.error("Failed to reset data. Check console.");
    } finally {
      setIsResetting(false);
    }
  };

  const handleClearLocalStorage = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
      toast.success("Local storage cleared!");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Toaster position="top-center" />
        
        <div className="w-full max-w-md px-6">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <Image 
                src="/icons/Circle_Logo.png" 
                alt="MineChain Logo" 
                width={60} 
                height={60}
                className="rounded-lg"
              />
              <span className="text-2xl font-bold">MineChain</span>
            </Link>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
            <h1 className="text-3xl font-bold mb-2">Admin Reset</h1>
            <p className="text-zinc-400 mb-8">Enter password to access reset controls</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="Enter admin password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg"
              >
                Access Admin Panel
              </button>
            </form>

            <p className="text-center text-sm text-zinc-500 mt-6">
              <Link href="/" className="text-amber-500 hover:text-amber-400">
                ← Back to Home
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Toaster position="top-center" />
      
      {/* Navigation */}
      <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/icons/Circle_Logo.png" 
                alt="MineChain Logo" 
                width={40} 
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl font-bold">MineChain Admin</span>
            </Link>
            <Link 
              href="/" 
              className="px-4 py-2 text-sm text-zinc-300 hover:text-white transition-colors"
            >
              Exit Admin
            </Link>
          </div>
        </div>
      </nav>

      {/* Admin Panel */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <h1 className="text-3xl font-bold mb-2">Reset Controls</h1>
          <p className="text-zinc-400 mb-8">Use these controls to prepare for a fresh demo</p>

          <div className="space-y-6">
            {/* Full Reset */}
            <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-red-500 mb-2">🔥 Full Reset (Recommended)</h3>
                  <p className="text-zinc-400 mb-4">
                    Clears ALL data from Firebase + Local Storage
                  </p>
                  <ul className="text-sm text-zinc-500 space-y-1 mb-4">
                    <li>✓ All Requests deleted</li>
                    <li>✓ All Delivery Orders deleted</li>
                    <li>✓ All Messages deleted</li>
                    <li>✓ All Chat Threads deleted</li>
                    <li>✓ All User Sessions cleared</li>
                  </ul>
                  <p className="text-xs text-amber-500 bg-amber-500/10 p-2 rounded">
                    ⚠️ This action cannot be undone! Use before each demo.
                  </p>
                </div>
              </div>
              <button
                onClick={handleResetAll}
                disabled={isResetting}
                className="w-full mt-4 px-6 py-4 bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                {isResetting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Resetting...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    DELETE ALL DATA
                  </>
                )}
              </button>
            </div>

            {/* Local Storage Only */}
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">🔄 Clear Local Storage Only</h3>
                  <p className="text-zinc-400 mb-4">
                    Clears browser data without touching Firebase
                  </p>
                  <ul className="text-sm text-zinc-500 space-y-1">
                    <li>✓ Logged out on this browser</li>
                    <li>✓ Firebase data remains intact</li>
                    <li>✓ Other users not affected</li>
                  </ul>
                </div>
              </div>
              <button
                onClick={handleClearLocalStorage}
                className="w-full mt-4 px-6 py-4 bg-zinc-700 hover:bg-zinc-600 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Clear Local Storage
              </button>
            </div>

            {/* Instructions */}
            <div className="bg-blue-500/10 border border-blue-500/50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-500 mb-2">📋 When to Use</h3>
              <div className="text-sm text-zinc-400 space-y-2">
                <p><strong className="text-white">Before Each Demo:</strong></p>
                <ol className="list-decimal list-inside space-y-1 ml-4">
                  <li>Click "DELETE ALL DATA" button above</li>
                  <li>Wait for success message</li>
                  <li>Refresh the page (F5)</li>
                  <li>Ready for fresh demo! ✨</li>
                </ol>
                <p className="mt-4"><strong className="text-white">If Someone Logged In:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Use "Clear Local Storage" to log them out</li>
                  <li>Or just use incognito mode for demos</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access Link */}
        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-3">🔗 Admin Access Link</h3>
          <p className="text-sm text-zinc-400 mb-3">
            Bookmark this URL for quick access to reset controls:
          </p>
          <div className="bg-black border border-zinc-800 rounded-lg p-3 font-mono text-sm text-amber-500">
            {typeof window !== 'undefined' ? window.location.origin : 'https://your-app.vercel.app'}/admin-reset
          </div>
          <p className="text-xs text-zinc-500 mt-3">
            Password: <code className="bg-zinc-800 px-2 py-1 rounded">minechain2025</code> (change in code if needed)
          </p>
        </div>
      </div>
    </div>
  );
}


"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const dashboardRef = useRef(null);
  const rolesRef = useRef(null);
  const featuresRef = useRef(null);
  const ctaRef = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Handle video playback
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 1.0; // Normal speed
      video.play().catch(err => console.log("Video autoplay failed:", err));
    }

    // Set initial states
    gsap.set(".hero-badge", { opacity: 0, y: -20 });
    gsap.set(".hero-title", { opacity: 0, y: 30 });
    gsap.set(".hero-description", { opacity: 0, y: 20 });
    gsap.set(".hero-buttons > *", { opacity: 0, y: 20 });

    // Hero section animations
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.to(".hero-badge", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.2,
    })
    .to(".hero-title", {
      opacity: 1,
      y: 0,
      duration: 1,
    }, "-=0.5")
    .to(".hero-description", {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, "-=0.6")
    .to(".hero-buttons > *", {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 0.6,
    }, "-=0.4");

    // Dashboard preview animation
    ScrollTrigger.create({
      trigger: dashboardRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(".dashboard-preview", {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        });
      },
      once: true,
    });
    gsap.set(".dashboard-preview", { opacity: 0, y: 50 });

    // Role cards animation
    ScrollTrigger.create({
      trigger: rolesRef.current,
      start: "top 75%",
      onEnter: () => {
        gsap.to(".role-card", {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power3.out",
        });
      },
      once: true,
    });
    gsap.set(".role-card", { opacity: 0, y: 50 });

    // Feature cards animation
    ScrollTrigger.create({
      trigger: featuresRef.current,
      start: "top 75%",
      onEnter: () => {
        gsap.to(".feature-card", {
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: "back.out(1.7)",
        });
      },
      once: true,
    });
    gsap.set(".feature-card", { opacity: 0, scale: 0.9 });

    // CTA section animation
    ScrollTrigger.create({
      trigger: ctaRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(".cta-section", {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
        });
      },
      once: true,
    });
    gsap.set(".cta-section", { opacity: 0, scale: 0.95 });

    // Section titles animation
    const sectionTitles = document.querySelectorAll(".section-title");
    sectionTitles.forEach((title) => {
      gsap.set(title, { opacity: 0, y: 30 });
      ScrollTrigger.create({
        trigger: title,
        start: "top 85%",
        onEnter: () => {
          gsap.to(title, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
          });
        },
        once: true,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white" ref={heroRef}>
      {/* Navigation */}
      <nav className="border-b border-zinc-800 bg-black/50 backdrop-blur-xl fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <Image
                src="/icons/Circle_Logo.png" 
                alt="MineChain Logo" 
                width={40} 
                height={40}
                className="rounded-lg w-8 h-8 sm:w-10 sm:h-10"
              />
              <span className="text-base sm:text-lg lg:text-xl font-bold">MineChain</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <Link 
                href="/login" 
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-zinc-300 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link 
                href="/signup" 
                className="px-3 sm:px-6 py-1.5 sm:py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-amber-600 hover:to-orange-700 transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 sm:pt-28 md:pt-32 pb-16 sm:pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-screen flex items-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/video/waves-animation.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="hero-badge inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-full text-xs sm:text-sm text-zinc-400 mb-6 sm:mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Live Multi-Device Syncing
            </div>
            
            <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent leading-tight px-2">
              Streamline Your Mining Logistics
            </h1>
            
            <p className="hero-description text-sm sm:text-base md:text-lg lg:text-xl text-zinc-400 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
              Real-time coordination across Truck Owners, Transporters, and Mine Owners. 
              Track deliveries, manage requests, and communicate seamlessly—all in one platform.
            </p>
            
            <div className="hero-buttons flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Link 
                href="/signup" 
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl text-sm sm:text-base font-semibold hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40"
              >
                Get Started
              </Link>
              <Link 
                href="#features" 
                className="px-6 sm:px-8 py-3 sm:py-4 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 text-white rounded-xl text-sm sm:text-base font-semibold hover:bg-zinc-800 transition-all"
              >
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-black" ref={dashboardRef}>
        <div className="max-w-7xl mx-auto">
          <div className="dashboard-preview relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none"></div>
            <div className="bg-zinc-900 rounded-xl sm:rounded-2xl border border-zinc-800 p-4 sm:p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-4 sm:mb-6">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="bg-black rounded-lg p-4 sm:p-6 md:p-8 min-h-[200px] sm:min-h-[250px] md:min-h-[300px] flex items-center justify-center border border-zinc-800">
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-amber-500/20 to-orange-600/20 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-zinc-500">Real-time Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="features" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-zinc-950" ref={rolesRef}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-4">
              Three Roles, One Platform
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto px-4">
              Designed for seamless collaboration across all stakeholders in the mining logistics chain
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Truck Owner */}
            <div className="role-card bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Truck Owner</h3>
              <p className="text-zinc-400 mb-6">
                Receive and manage delivery requests. Accept or reject based on availability and track your fleet in real-time.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Accept/Reject Requests
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Real-time Tracking
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                  Fleet Management
                </li>
              </ul>
            </div>

            {/* Transporter */}
            <div className="role-card bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Transporter</h3>
              <p className="text-zinc-400 mb-6">
                Create delivery requests, manage delivery orders, and coordinate with truck owners and mine operators.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  Create Requests
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  Manage Delivery Orders
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  Live Communication
                </li>
              </ul>
            </div>

            {/* Mine Owner */}
            <div className="role-card bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Mine Owner</h3>
              <p className="text-zinc-400 mb-6">
                Oversee operations, create delivery requests, and monitor the entire logistics workflow from mine to destination.
              </p>
              <ul className="space-y-2 text-sm text-zinc-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Monitor Operations
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Create Requests
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Analytics Dashboard
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8" ref={featuresRef}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-4">
              Powerful Features
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto px-4">
              Everything you need to manage mining logistics efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="feature-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 transition-all">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-time Syncing</h3>
              <p className="text-sm text-zinc-400">Instant updates across all devices without manual refresh</p>
            </div>

            <div className="feature-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 transition-all">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">QR Code Tracking</h3>
              <p className="text-sm text-zinc-400">Generate and scan QR codes for seamless delivery tracking</p>
            </div>

            <div className="feature-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 transition-all">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Live Messaging</h3>
              <p className="text-sm text-zinc-400">Real-time chat for instant communication between roles</p>
            </div>

            <div className="feature-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 transition-all">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">GPS Tracking</h3>
              <p className="text-sm text-zinc-400">Track your fleet location and status in real-time</p>
            </div>

            <div className="feature-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 transition-all">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Delivery Orders</h3>
              <p className="text-sm text-zinc-400">Complete DO lifecycle management with status tracking</p>
            </div>

            <div className="feature-card bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 hover:bg-zinc-900 transition-all">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">Analytics Dashboard</h3>
              <p className="text-sm text-zinc-400">Comprehensive insights into your logistics operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8" ref={ctaRef}>
        <div className="max-w-4xl mx-auto">
          <div className="cta-section bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 px-2">
              Ready to Transform Your Mining Logistics?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Join the future of mining operations with real-time coordination and seamless workflow management
            </p>
            <Link 
              href="/signup" 
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-white text-amber-600 rounded-xl text-sm sm:text-base font-semibold hover:bg-zinc-100 transition-all shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <Image
                src="/icons/Circle_Logo.png" 
                alt="MineChain Logo" 
                width={40} 
                height={40}
                className="rounded-lg w-10 h-10 sm:w-12 sm:h-12"
              />
              <span className="text-base sm:text-lg md:text-xl font-bold">MineChain</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500">
              © 2025 MineChain. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

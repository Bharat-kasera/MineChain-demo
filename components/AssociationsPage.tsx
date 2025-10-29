"use client";

import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";

interface AssociationsPageProps {
  role: string;
}

export default function AssociationsPage({ role }: AssociationsPageProps) {
  const association = {
    name: "KMATOA",
    fullName: "Koida Mining Area Truck Owner's Association",
    established: "1993",
    members: "800+",
    location: "Koida, Odisha",
    pendingDOs: "12"
  };

  const handleDistributeDOs = () => {
    toast.success("Distributing pending DOs... (Demo)");
  };

  const transporter = {
    name: "GEM",
    fullName: "Global Earth Minerals",
    type: "Transporter Company",
    established: "2015",
    fleet: "85 Trucks",
    specialization: "Iron Ore & Coal Transportation",
    rating: 4.8
  };

  const owner = {
    name: "Prasanta Kumar Pani",
    role: "Truck Owner",
    experience: "12 Years",
    totalTrucks: 4,
    rating: 4.5,
    location: "Koida, Odisha"
  };

  const trucks = [
    { id: 1, number: "OD02AB6666", model: "Tata 2518", capacity: "25 Tons", year: "2021", status: "Active" },
    { id: 2, number: "OD02AB7777", model: "Ashok Leyland 2820", capacity: "28 Tons", year: "2020", status: "Active" },
    { id: 3, number: "OD02AB8888", model: "Tata 3118", capacity: "31 Tons", year: "2022", status: "Active" },
    { id: 4, number: "OD02AB9999", model: "Bharat Benz 2823", capacity: "28 Tons", year: "2021", status: "Active" },
  ];

  return (
    <>
      <Toaster position="top-center" />
      
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Associations</h1>
          <p className="text-zinc-400">Industry associations and member details</p>
        </div>

        {/* Association Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">{association.name}</h2>
              <p className="text-lg text-zinc-400">{association.fullName}</p>
            </div>
            <div className="px-4 py-2 bg-green-500/20 text-green-500 rounded-lg text-sm font-medium">
              VERIFIED
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div>
              <p className="text-sm text-zinc-500 mb-1">Established</p>
              <p className="text-xl font-semibold">{association.established}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500 mb-1">Total Members</p>
              <p className="text-xl font-semibold">{association.members}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500 mb-1">Location</p>
              <p className="text-xl font-semibold">{association.location}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500 mb-1">No of Pending DO</p>
              <p className="text-xl font-semibold text-amber-500">{association.pendingDOs}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4 border-t border-zinc-800">
            <Link href={`/dashboard/${role}/chat?association=true`} className={role === 'truck_owner' ? 'flex-1' : 'w-full'}>
              <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
                Group Chat
              </button>
            </Link>
            {role === 'truck_owner' && (
              <button
                onClick={handleDistributeDOs}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Distribute Pending DO
              </button>
            )}
          </div>
        </div>

      {/* Transporter Company */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">{transporter.name}</h2>
            <p className="text-lg text-zinc-400 mb-2">{transporter.fullName}</p>
            <span className="px-3 py-1 bg-amber-500/20 text-amber-500 rounded-full text-sm font-medium">
              {transporter.type}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-2xl font-bold">{transporter.rating}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-zinc-500 mb-1">Established</p>
            <p className="text-lg font-semibold">{transporter.established}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-500 mb-1">Fleet Size</p>
            <p className="text-lg font-semibold">{transporter.fleet}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-500 mb-1">Specialization</p>
            <p className="text-lg font-semibold">{transporter.specialization}</p>
          </div>
        </div>
      </div>

      {/* Truck Owner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">{owner.name}</h2>
            <p className="text-lg text-zinc-400 mb-2">{owner.role}</p>
            <span className="px-3 py-1 bg-blue-500/20 text-blue-500 rounded-full text-sm font-medium">
              Independent Owner
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-2xl font-bold">{owner.rating}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
          <div>
            <p className="text-sm text-zinc-500 mb-1">Experience</p>
            <p className="text-lg font-semibold">{owner.experience}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-500 mb-1">Total Trucks</p>
            <p className="text-lg font-semibold">{owner.totalTrucks}</p>
          </div>
          <div>
            <p className="text-sm text-zinc-500 mb-1">Location</p>
            <p className="text-lg font-semibold">{owner.location}</p>
          </div>
        </div>

        {/* Trucks List */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Fleet Details</h3>
          <div className="grid gap-3">
            {trucks.map((truck) => (
              <div key={truck.id} className="bg-black border border-zinc-800 rounded-lg p-4 hover:border-amber-500/50 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">{truck.number}</p>
                      <div className="flex gap-4 text-sm text-zinc-500">
                        <span>{truck.model}</span>
                        <span>•</span>
                        <span>{truck.capacity}</span>
                        <span>•</span>
                        <span>{truck.year}</span>
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-medium">
                    {truck.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}


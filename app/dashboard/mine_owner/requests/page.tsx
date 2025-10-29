"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore, Request } from "@/lib/store";
import { database } from "@/lib/firebase";
import { ref, onValue, set } from "firebase/database";
import { generateId } from "@/lib/utils";
import toast, { Toaster } from "react-hot-toast";
import { formatDate } from "@/lib/utils";

export default function MineOwnerRequestsPage() {
  const user = useStore((state) => state.user);
  const [requests, setRequests] = useState<Request[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    pickupLocation: "",
    dropLocation: "",
    material: "",
    quantity: "",
    ratePerTon: "",
  });

  useEffect(() => {
    // Listen to real-time updates from Firebase
    const requestsRef = ref(database, 'requests');
    const unsubscribe = onValue(requestsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const requestsArray = Object.keys(data).map(key => ({
          ...data[key],
          id: key
        }));
        setRequests(requestsArray);
      } else {
        setRequests([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    const shipmentId = generateId();
    const shipmentNotification = {
      id: shipmentId,
      createdBy: user.id,
      createdByName: user.fullName,
      createdAt: Date.now(),
      pickupLocation: formData.pickupLocation,
      dropLocation: formData.dropLocation,
      material: formData.material,
      quantity: formData.quantity,
      ratePerTon: formData.ratePerTon,
      status: 'new',
      type: 'shipment_request'
    };

    try {
      // Send notification to transporters instead of creating a request
      const notificationRef = ref(database, `shipment_notifications/${shipmentId}`);
      await set(notificationRef, shipmentNotification);
      
      toast.success("Shipment notification sent to transporters!");
      setShowCreateModal(false);
      setFormData({
        pickupLocation: "",
        dropLocation: "",
        material: "",
        quantity: "",
        ratePerTon: "",
      });
    } catch (error) {
      toast.error("Failed to send notification");
      console.error(error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <DashboardLayout role="mine_owner">
      <Toaster position="top-center" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Shipment Requests</h1>
            <p className="text-zinc-400">Create and manage shipment requests</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Shipment
          </button>
        </div>

        {/* Requests List */}
        <div className="grid gap-4">
          {requests.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
              <svg className="w-16 h-16 mx-auto text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-zinc-400 mb-4">No requests yet</p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-2 bg-amber-500 hover:bg-amber-600 rounded-lg font-medium transition-colors"
              >
                Create First Shipment
              </button>
            </div>
          ) : (
            requests.map((request) => (
              <div key={request.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold">{request.material}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        request.status === 'pending' ? 'bg-amber-500/20 text-amber-500' :
                        request.status === 'accepted' ? 'bg-green-500/20 text-green-500' :
                        'bg-red-500/20 text-red-500'
                      }`}>
                        {request.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-zinc-500">Pickup Location</p>
                        <p className="font-medium">{request.pickupLocation}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Drop Location</p>
                        <p className="font-medium">{request.dropLocation}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Quantity</p>
                        <p className="font-medium">{request.quantity}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Created</p>
                        <p className="font-medium">{formatDate(request.createdAt)}</p>
                      </div>
                    </div>
                    {request.assignedToName && (
                      <div className="mt-3 text-sm">
                        <p className="text-zinc-500">Assigned to: <span className="text-white font-medium">{request.assignedToName}</span></p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Create Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Create Shipment Request</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Pickup Location *</label>
                <input
                  type="text"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g., Koida Mine Site"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Drop Location *</label>
                <input
                  type="text"
                  name="dropLocation"
                  value={formData.dropLocation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g., Koida, Odisha"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Material *</label>
                <select
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  required
                >
                  <option value="">Select material</option>
                  <option value="Iron Ore">Iron Ore</option>
                  <option value="Coal">Coal</option>
                  <option value="Bauxite">Bauxite</option>
                  <option value="Manganese">Manganese</option>
                  <option value="Limestone">Limestone</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Quantity *</label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g., 15 Tons"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Rate per Ton *</label>
                <input
                  type="text"
                  name="ratePerTon"
                  value={formData.ratePerTon}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g., ₹5000"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all"
                >
                  Create Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}


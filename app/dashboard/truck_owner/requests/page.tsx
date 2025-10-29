"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useStore, Request, DeliveryOrder } from "@/lib/store";
import { database } from "@/lib/firebase";
import { ref, onValue, set, update } from "firebase/database";
import toast, { Toaster } from "react-hot-toast";
import { formatDate, generateDONumber } from "@/lib/utils";
import { useRouter } from "next/navigation";

export default function TruckOwnerRequestsPage() {
  const router = useRouter();
  const user = useStore((state) => state.user);
  const [requests, setRequests] = useState<Request[]>([]);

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
        // Show only pending requests for truck owner
        setRequests(requestsArray.filter(r => r.status === 'pending'));
      } else {
        setRequests([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleAccept = async (request: Request) => {
    if (!user) return;
    
    try {
      // Update request status
      const requestRef = ref(database, `requests/${request.id}`);
      await update(requestRef, {
        status: 'accepted',
        assignedTo: user.id,
        assignedToName: user.fullName,
      });

      // Auto-generate Delivery Order
      const doNumber = generateDONumber();
      const deliveryOrder: DeliveryOrder = {
        id: `DO-${Date.now()}`,
        requestId: request.id,
        doNumber: doNumber,
        createdAt: Date.now(),
        status: 'created',
        pickupLocation: request.pickupLocation,
        dropLocation: request.dropLocation,
        material: request.material,
        quantity: request.quantity,
        truckOwner: user.id,
        truckOwnerName: user.fullName,
        transporter: request.createdBy,
        transporterName: request.createdByName,
      };

      const doRef = ref(database, `delivery_orders/${deliveryOrder.id}`);
      await set(doRef, deliveryOrder);

      // Create chat thread
      const chatThreadRef = ref(database, `chat_threads/${deliveryOrder.id}`);
      await set(chatThreadRef, {
        doId: deliveryOrder.id,
        doNumber: doNumber,
        participants: [user.id, request.createdBy],
        createdAt: Date.now(),
      });

      toast.success(
        (t) => (
          <div className="flex flex-col gap-2">
            <span className="font-semibold">Request Accepted!</span>
            <span className="text-sm">DO {doNumber} created</span>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                router.push(`/dashboard/truck_owner/chat?doId=${deliveryOrder.id}`);
              }}
              className="mt-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 rounded-lg text-sm font-medium transition-colors"
            >
              Go to Chat
            </button>
          </div>
        ),
        { duration: 5000 }
      );
    } catch (error) {
      toast.error("Failed to accept request");
      console.error(error);
    }
  };

  const handleReject = async (request: Request) => {
    if (!user) return;
    
    try {
      const requestRef = ref(database, `requests/${request.id}`);
      await update(requestRef, {
        status: 'rejected',
      });

      toast.success("Request rejected");
    } catch (error) {
      toast.error("Failed to reject request");
      console.error(error);
    }
  };

  return (
    <DashboardLayout role="truck_owner">
      <Toaster position="top-center" />
      
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Pending Requests</h1>
          <p className="text-zinc-400">Accept or reject delivery requests</p>
        </div>

        {/* Requests List */}
        <div className="grid gap-4">
          {requests.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
              <svg className="w-16 h-16 mx-auto text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-zinc-400">No pending requests at the moment</p>
            </div>
          ) : (
            requests.map((request) => (
              <div key={request.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-all">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold">{request.material}</h3>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-500">
                        PENDING
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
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
                        <p className="text-zinc-500">Created By</p>
                        <p className="font-medium">{request.createdByName}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Created</p>
                        <p className="font-medium">{formatDate(request.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleAccept(request)}
                      className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(request)}
                      className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}


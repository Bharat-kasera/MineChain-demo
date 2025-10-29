"use client";

import { useEffect, useState, useRef } from "react";
import { useStore, DeliveryOrder } from "@/lib/store";
import { database } from "@/lib/firebase";
import { ref, onValue, update } from "firebase/database";
import { formatDate } from "@/lib/utils";
import QRCode from "qrcode";
import jsQR from "jsqr";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";

interface DeliveryOrdersPageProps {
  role: string;
}

export default function DeliveryOrdersPage({ role }: DeliveryOrdersPageProps) {
  const user = useStore((state) => state.user);
  const [deliveryOrders, setDeliveryOrders] = useState<DeliveryOrder[]>([]);
  const [selectedDO, setSelectedDO] = useState<DeliveryOrder | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const [scanInput, setScanInput] = useState("");
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Listen to real-time updates from Firebase
    const doRef = ref(database, 'delivery_orders');
    const unsubscribe = onValue(doRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const doArray = Object.keys(data).map(key => ({
          ...data[key],
          id: key
        }));
        setDeliveryOrders(doArray);
      } else {
        setDeliveryOrders([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Generate QR code when modal opens
  useEffect(() => {
    if (selectedDO && qrCanvasRef.current) {
      // Small delay to ensure canvas is rendered
      setTimeout(() => {
        generateQRCode(selectedDO.doNumber);
      }, 100);
    }
  }, [selectedDO]);

  const generateQRCode = async (doNumber: string) => {
    if (qrCanvasRef.current) {
      try {
        await QRCode.toCanvas(qrCanvasRef.current, doNumber, {
          width: 256,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
      } catch (err) {
        console.error('QR generation error:', err);
      }
    }
  };

  const downloadQR = async (doNumber: string) => {
    try {
      const url = await QRCode.toDataURL(doNumber, {
        width: 512,
        margin: 2
      });
      
      const link = document.createElement('a');
      link.download = `${doNumber}-QR.png`;
      link.href = url;
      link.click();
      
      toast.success("QR Code downloaded!");
    } catch (err) {
      toast.error("Failed to download QR");
      console.error(err);
    }
  };

  const handleViewDO = (deliveryOrder: DeliveryOrder) => {
    setSelectedDO(deliveryOrder);
  };

  const handleQRUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (event) => {
        img.src = event.target?.result as string;
      };

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code) {
          setScanInput(code.data);
          toast.success("QR Code scanned successfully!");
        } else {
          toast.error("No QR code found in image");
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("Failed to scan QR code");
      console.error(error);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleScanQR = async () => {
    if (!scanInput || !user) return;
    
    // Find DO by DO number
    const foundDO = deliveryOrders.find(d => d.doNumber === scanInput);
    
    if (!foundDO) {
      toast.error("DO not found!");
      return;
    }

    // Update status based on current status and role
    let newStatus: DeliveryOrder['status'] = foundDO.status;
    
    if (role === 'mine_owner') {
      // Mine owner can change: created → loaded → in_transit
      if (foundDO.status === 'created') {
        newStatus = 'loaded';
      } else if (foundDO.status === 'loaded') {
        newStatus = 'in_transit';
      } else {
        toast.error("Cannot update this status");
        return;
      }
    }

    try {
      const doRef = ref(database, `delivery_orders/${foundDO.id}`);
      await update(doRef, { status: newStatus });
      
      toast.success(`Status updated to ${newStatus.replace('_', ' ').toUpperCase()}!`);
      setScanInput("");
      setShowScanner(false);
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  const handleGenerateChallan = async (deliveryOrder: DeliveryOrder) => {
    if (!user) return;
    
    try {
      const doRef = ref(database, `delivery_orders/${deliveryOrder.id}`);
      await update(doRef, { status: 'delivered' });
      
      toast.success("Challan generated! Status updated to DELIVERED");
    } catch (error) {
      toast.error("Failed to generate challan");
      console.error(error);
    }
  };

  const handleViewChallan = () => {
    toast.success("View Challan (Demo)");
  };

  const handleMakePayment = () => {
    toast.success("Payment processed (Demo)");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'created': return 'bg-blue-500/20 text-blue-500';
      case 'loaded': return 'bg-amber-500/20 text-amber-500';
      case 'in_transit': return 'bg-purple-500/20 text-purple-500';
      case 'delivered': return 'bg-green-500/20 text-green-500';
      default: return 'bg-zinc-500/20 text-zinc-500';
    }
  };

  return (
    <>
      <Toaster position="top-center" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Delivery Orders</h1>
            <p className="text-zinc-400">Track and manage delivery orders</p>
          </div>
          
          {role === 'mine_owner' && (
            <button
              onClick={() => setShowScanner(true)}
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              Scan QR
            </button>
          )}
        </div>

        {/* Delivery Orders List */}
        <div className="grid gap-4">
          {deliveryOrders.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
              <svg className="w-16 h-16 mx-auto text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-zinc-400">No delivery orders yet</p>
            </div>
          ) : (
            deliveryOrders.map((deliveryOrder) => (
              <div key={deliveryOrder.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-semibold">{deliveryOrder.doNumber}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(deliveryOrder.status)}`}>
                        {deliveryOrder.status.toUpperCase().replace('_', ' ')}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-zinc-500">Material</p>
                        <p className="font-medium">{deliveryOrder.material}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Quantity</p>
                        <p className="font-medium">{deliveryOrder.quantity}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Pickup</p>
                        <p className="font-medium">{deliveryOrder.pickupLocation}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Drop</p>
                        <p className="font-medium">{deliveryOrder.dropLocation}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Truck Owner</p>
                        <p className="font-medium">{deliveryOrder.truckOwnerName}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Created</p>
                        <p className="font-medium">{formatDate(deliveryOrder.createdAt)}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    {/* Generate Challan button - only for transporter when in_transit */}
                    {role === 'transporter' && deliveryOrder.status === 'in_transit' && (
                      <button
                        onClick={() => handleGenerateChallan(deliveryOrder)}
                        className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-lg font-medium transition-colors whitespace-nowrap"
                      >
                        Generate Challan
                      </button>
                    )}

                    {/* View Challan and Make Payment buttons - when delivered */}
                    {deliveryOrder.status === 'delivered' && (
                      <>
                        {(role === 'transporter' || role === 'truck_owner') && (
                          <button
                            onClick={handleViewChallan}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors whitespace-nowrap"
                          >
                            View Challan
                          </button>
                        )}
                        {role === 'transporter' && (
                          <button
                            onClick={handleMakePayment}
                            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-medium transition-colors whitespace-nowrap"
                          >
                            Make Payment
                          </button>
                        )}
                      </>
                    )}

                    {/* Default buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewDO(deliveryOrder)}
                        className="px-4 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg font-medium transition-colors"
                      >
                        View QR
                      </button>
                      {role !== 'mine_owner' && (
                        <Link href={`/dashboard/${role}/chat?doId=${deliveryOrder.id}`}>
                          <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-medium transition-colors">
                            Chat
                          </button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* QR View Modal */}
      {selectedDO && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 max-w-lg w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">DO QR Code</h2>
              <button
                onClick={() => setSelectedDO(null)}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="text-center space-y-4">
              <p className="text-xl font-bold">{selectedDO.doNumber}</p>
              <div className="bg-white p-4 rounded-xl inline-block mx-auto">
                <canvas ref={qrCanvasRef} width="256" height="256"></canvas>
              </div>
              <p className="text-sm text-zinc-400">Scan this QR code to update delivery status</p>
              
              <button
                onClick={() => downloadQR(selectedDO.doNumber)}
                className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download QR Code
              </button>

              {/* Dummy Invoice Button */}
              <button
                onClick={() => toast.success("Invoice download (Demo)")}
                className="w-full px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                Download Invoice
              </button>

              <div className="pt-4 border-t border-zinc-800">
                <div className="flex items-center justify-center gap-2 text-green-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-medium">Payment Request Generated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QR Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 max-w-lg w-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Scan QR Code</h2>
                {role === 'mine_owner' && (
                  <p className="text-sm text-zinc-400 mt-1">Update status: Created → Loaded → In Transit</p>
                )}
              </div>
              <button
                onClick={() => {setShowScanner(false); setScanInput("");}}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* Upload QR Code Section */}
              <div className="bg-zinc-800 border-2 border-dashed border-zinc-700 rounded-xl p-8 text-center hover:border-amber-500/50 transition-all">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleQRUpload}
                  className="hidden"
                  id="qr-upload"
                />
                <label htmlFor="qr-upload" className="cursor-pointer">
                  <svg className="w-16 h-16 mx-auto text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold text-amber-500">Upload QR Code</p>
                    <p className="text-sm text-zinc-400">Click to select QR code image</p>
                    <p className="text-xs text-zinc-600">or drag and drop here</p>
                  </div>
                </label>
              </div>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-700"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-zinc-900 text-zinc-500">OR</span>
                </div>
              </div>

              {/* Manual Entry Section */}
              <div>
                <label className="block text-sm font-medium mb-2">Enter DO Number Manually</label>
                <input
                  type="text"
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="e.g., DO-12345678-ABCD"
                />
              </div>

              <button
                onClick={handleScanQR}
                disabled={!scanInput}
                className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


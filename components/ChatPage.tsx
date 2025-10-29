"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useStore, ChatMessage, DeliveryOrder } from "@/lib/store";
import { database } from "@/lib/firebase";
import { ref, onValue, push, set } from "firebase/database";
import { generateId, formatDate } from "@/lib/utils";
import toast, { Toaster } from "react-hot-toast";

interface ChatPageProps {
  role: string;
}

interface ShipmentNotification {
  id: string;
  createdBy: string;
  createdByName: string;
  createdAt: number;
  pickupLocation: string;
  dropLocation: string;
  material: string;
  quantity: string;
  ratePerTon: string;
  status: string;
  type: string;
}

export default function ChatPage({ role }: ChatPageProps) {
  const searchParams = useSearchParams();
  const doId = searchParams.get('doId');
  const isAssociationChat = searchParams.get('association') === 'true';
  
  const user = useStore((state) => state.user);
  const [deliveryOrder, setDeliveryOrder] = useState<DeliveryOrder | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageText, setMessageText] = useState("");
  const [shipmentNotifications, setShipmentNotifications] = useState<ShipmentNotification[]>([]);
  const [associationMessages, setAssociationMessages] = useState<any[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!doId) return;

    // Get DO details
    const doRef = ref(database, `delivery_orders/${doId}`);
    const unsubscribeDO = onValue(doRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setDeliveryOrder({ ...data, id: doId });
      }
    });

    // Listen to messages
    const messagesRef = ref(database, `messages/${doId}`);
    const unsubscribeMessages = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const messagesArray = Object.keys(data).map(key => ({
          ...data[key],
          id: key
        }));
        setMessages(messagesArray.sort((a, b) => a.timestamp - b.timestamp));
      } else {
        setMessages([]);
      }
    });

    return () => {
      unsubscribeDO();
      unsubscribeMessages();
    };
  }, [doId]);

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, associationMessages]);

  useEffect(() => {
    // For transporters, listen to shipment notifications
    if (role === 'transporter' && !isAssociationChat) {
      const notificationsRef = ref(database, 'shipment_notifications');
      const unsubscribe = onValue(notificationsRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const notificationsArray = Object.keys(data).map(key => ({
            ...data[key],
            id: key
          }));
          // Sort by newest first
          setShipmentNotifications(notificationsArray.sort((a, b) => b.createdAt - a.createdAt));
        } else {
          setShipmentNotifications([]);
        }
      });

      return () => unsubscribe();
    }
  }, [role, isAssociationChat]);

  useEffect(() => {
    // Listen to association group chat messages
    if (isAssociationChat) {
      const associationChatRef = ref(database, 'association_chat');
      const unsubscribe = onValue(associationChatRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const messagesArray = Object.keys(data).map(key => ({
            ...data[key],
            id: key
          }));
          setAssociationMessages(messagesArray.sort((a, b) => a.timestamp - b.timestamp));
        } else {
          setAssociationMessages([]);
        }
      });

      return () => unsubscribe();
    }
  }, [isAssociationChat]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!messageText.trim() || !user) return;

    // Handle association group chat
    if (isAssociationChat) {
      const newMessage = {
        id: generateId(),
        senderId: user.id,
        senderName: user.fullName,
        message: messageText,
        timestamp: Date.now(),
      };

      try {
        const messageRef = ref(database, `association_chat/${newMessage.id}`);
        await set(messageRef, newMessage);
        setMessageText("");
      } catch (error) {
        toast.error("Failed to send message");
        console.error(error);
      }
      return;
    }

    // Handle DO chat
    if (!doId) return;

    const newMessage: ChatMessage = {
      id: generateId(),
      doId: doId,
      senderId: user.id,
      senderName: user.fullName,
      message: messageText,
      timestamp: Date.now(),
    };

    try {
      const messageRef = ref(database, `messages/${doId}/${newMessage.id}`);
      await set(messageRef, newMessage);
      
      setMessageText("");
    } catch (error) {
      toast.error("Failed to send message");
      console.error(error);
    }
  };

  // Show association group chat
  if (isAssociationChat) {
    return (
      <>
        <Toaster position="top-center" />
        
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-2">KMATOA Group Chat</h3>
            <p className="text-sm text-zinc-400">Association-wide communication for all members</p>
          </div>

          {/* Chat Messages */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-[500px] flex flex-col">
            <h2 className="text-xl font-bold mb-4">Messages</h2>
            
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {associationMessages.length === 0 ? (
                <div className="text-center text-zinc-500 py-12">
                  No messages yet. Start the conversation!
                </div>
              ) : (
                associationMessages.map((msg) => {
                  const isOwnMessage = msg.senderId === user?.id;
                  return (
                    <div key={msg.id} className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] ${isOwnMessage ? 'bg-amber-600' : 'bg-zinc-800'} rounded-xl p-4`}>
                        <p className="text-xs text-white/70 mb-1">{msg.senderName}</p>
                        <p className="text-white">{msg.message}</p>
                        <p className="text-xs text-white/50 mt-1">{formatDate(msg.timestamp)}</p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="flex-1 px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
                placeholder="Type your message..."
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg font-semibold hover:from-amber-600 hover:to-orange-700 transition-all"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </>
    );
  }

  if (!doId) {
    // Show shipment notifications for transporters
    if (role === 'transporter') {
      return (
        <>
          <Toaster position="top-center" />
          
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Shipment Notifications</h1>
              <p className="text-zinc-400">New shipment requests from mine owners</p>
            </div>

            {shipmentNotifications.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
                <svg className="w-16 h-16 mx-auto text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-zinc-400">No new shipment notifications</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {shipmentNotifications.map((notification) => (
                  <div key={notification.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-amber-500/50 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{notification.material}</h3>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-500">
                            NEW
                          </span>
                        </div>
                        <p className="text-sm text-zinc-400">From: {notification.createdByName}</p>
                      </div>
                      <p className="text-sm text-zinc-500">{formatDate(notification.createdAt)}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-zinc-500">Pickup Location</p>
                        <p className="font-medium">{notification.pickupLocation}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Drop Location</p>
                        <p className="font-medium">{notification.dropLocation}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Quantity</p>
                        <p className="font-medium">{notification.quantity}</p>
                      </div>
                      <div>
                        <p className="text-zinc-500">Rate per Ton</p>
                        <p className="font-medium">{notification.ratePerTon}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toast.success("Notification acknowledged (Demo)")}
                      className="w-full px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-lg font-medium transition-all"
                    >
                      Acknowledge
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      );
    }
    
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
        <p className="text-zinc-400">Select a delivery order to start chatting</p>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" />
      
      <div className="space-y-6">
        {/* Header */}
        {deliveryOrder && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-2">{deliveryOrder.doNumber}</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-zinc-500">Material</p>
                <p className="font-medium">{deliveryOrder.material}</p>
              </div>
              <div>
                <p className="text-zinc-500">Status</p>
                <p className="font-medium uppercase">{deliveryOrder.status.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-[500px] flex flex-col">
          <h2 className="text-xl font-bold mb-4">Messages</h2>
          
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {messages.length === 0 ? (
              <div className="text-center text-zinc-500 py-12">
                No messages yet. Start the conversation!
              </div>
            ) : (
              messages.map((msg) => {
                const isOwnMessage = msg.senderId === user?.id;
                return (
                  <div key={msg.id} className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] ${isOwnMessage ? 'bg-amber-600' : 'bg-zinc-800'} rounded-xl p-4`}>
                      <p className="text-xs text-white/70 mb-1">{msg.senderName}</p>
                      <p className="text-white">{msg.message}</p>
                      <p className="text-xs text-white/50 mt-1">{formatDate(msg.timestamp)}</p>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="flex-1 px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:outline-none focus:border-amber-500 transition-colors"
              placeholder="Type your message..."
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg font-semibold hover:from-amber-600 hover:to-orange-700 transition-all"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </>
  );
}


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

export default function ChatPage({ role }: ChatPageProps) {
  const searchParams = useSearchParams();
  const doId = searchParams.get('doId');
  
  const user = useStore((state) => state.user);
  const [deliveryOrder, setDeliveryOrder] = useState<DeliveryOrder | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageText, setMessageText] = useState("");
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
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!messageText.trim() || !user || !doId) return;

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

  if (!doId) {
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


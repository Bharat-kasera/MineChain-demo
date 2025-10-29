"use client";

import DashboardLayout from "@/components/DashboardLayout";
import ChatPage from "@/components/ChatPage";

export default function TruckOwnerChatPage() {
  return (
    <DashboardLayout role="truck_owner">
      <ChatPage role="truck_owner" />
    </DashboardLayout>
  );
}


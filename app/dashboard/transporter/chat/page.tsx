"use client";

import DashboardLayout from "@/components/DashboardLayout";
import ChatPage from "@/components/ChatPage";

export default function TransporterChatPage() {
  return (
    <DashboardLayout role="transporter">
      <ChatPage role="transporter" />
    </DashboardLayout>
  );
}


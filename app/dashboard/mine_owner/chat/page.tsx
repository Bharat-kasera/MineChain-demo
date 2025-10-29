"use client";

import DashboardLayout from "@/components/DashboardLayout";
import ChatPage from "@/components/ChatPage";

export default function MineOwnerChatPage() {
  return (
    <DashboardLayout role="mine_owner">
      <ChatPage role="mine_owner" />
    </DashboardLayout>
  );
}


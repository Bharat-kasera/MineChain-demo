"use client";

import DashboardLayout from "@/components/DashboardLayout";
import DeliveryOrdersPage from "@/components/DeliveryOrdersPage";

export default function MineOwnerDOPage() {
  return (
    <DashboardLayout role="mine_owner">
      <DeliveryOrdersPage role="mine_owner" />
    </DashboardLayout>
  );
}


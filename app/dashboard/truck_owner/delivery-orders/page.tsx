"use client";

import DashboardLayout from "@/components/DashboardLayout";
import DeliveryOrdersPage from "@/components/DeliveryOrdersPage";

export default function TruckOwnerDOPage() {
  return (
    <DashboardLayout role="truck_owner">
      <DeliveryOrdersPage role="truck_owner" />
    </DashboardLayout>
  );
}


"use client";

import DashboardLayout from "@/components/DashboardLayout";
import DeliveryOrdersPage from "@/components/DeliveryOrdersPage";

export default function TransporterDOPage() {
  return (
    <DashboardLayout role="transporter">
      <DeliveryOrdersPage role="transporter" />
    </DashboardLayout>
  );
}


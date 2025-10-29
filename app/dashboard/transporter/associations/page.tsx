"use client";

import DashboardLayout from "@/components/DashboardLayout";
import AssociationsPage from "@/components/AssociationsPage";

export default function TransporterAssociationsPage() {
  return (
    <DashboardLayout role="transporter">
      <AssociationsPage role="transporter" />
    </DashboardLayout>
  );
}


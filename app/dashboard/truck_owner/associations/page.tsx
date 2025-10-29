"use client";

import DashboardLayout from "@/components/DashboardLayout";
import AssociationsPage from "@/components/AssociationsPage";

export default function TruckOwnerAssociationsPage() {
  return (
    <DashboardLayout role="truck_owner">
      <AssociationsPage role="truck_owner" />
    </DashboardLayout>
  );
}


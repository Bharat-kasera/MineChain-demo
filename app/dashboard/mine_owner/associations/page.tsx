"use client";

import DashboardLayout from "@/components/DashboardLayout";
import AssociationsPage from "@/components/AssociationsPage";

export default function MineOwnerAssociationsPage() {
  return (
    <DashboardLayout role="mine_owner">
      <AssociationsPage role="mine_owner" />
    </DashboardLayout>
  );
}


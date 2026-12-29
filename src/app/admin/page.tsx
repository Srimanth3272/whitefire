import React from "react";
import { redirect } from "next/navigation";
import { getSessionAdmin } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return <AdminDashboardClient admin={admin} />;
}

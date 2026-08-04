"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/lib/admin-store";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { initialize, bookings } = useAdminStore();

  useEffect(() => {
    if (bookings.length === 0) {
      initialize();
    }
  }, [initialize, bookings.length]);

  return (
    <div className="flex h-screen bg-navy-dark overflow-hidden" dir="rtl">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto p-6 bg-navy-dark">
          {children}
        </main>
      </div>
    </div>
  );
}

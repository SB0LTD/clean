"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/auth";
import { useAdminStore } from "@/lib/admin-store";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, initialized, initialize: initAuth } = useAuthStore();
  const { initialize: initAdmin, initialized: adminInitialized } = useAdminStore();
  const pathname = usePathname();
  const router = useRouter();

  // Initialize auth listener
  useEffect(() => {
    initAuth();
  }, [initAuth]);

  // Redirect to login if not authenticated (except on login page)
  useEffect(() => {
    if (initialized && !user && pathname !== "/admin/login") {
      router.push("/admin/login/");
    }
  }, [initialized, user, pathname, router]);

  // Initialize admin store when authenticated
  useEffect(() => {
    if (user && !adminInitialized) {
      initAdmin();
    }
  }, [user, adminInitialized, initAdmin]);

  // Login page — render without shell
  if (pathname === "/admin/login" || pathname === "/admin/login/") {
    return <>{children}</>;
  }

  // Loading state
  if (!initialized) {
    return (
      <div className="h-screen bg-navy-dark flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-white/40 text-sm">מאמת הרשאות...</p>
        </div>
      </div>
    );
  }

  // Not authenticated — show nothing (redirect is happening)
  if (!user) {
    return (
      <div className="h-screen bg-navy-dark flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Authenticated — show admin shell
  return (
    <div className="flex h-screen bg-navy-dark overflow-hidden" dir="rtl">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto p-6 bg-navy-dark">
          {children}
        </main>
      </div>
    </div>
  );
}

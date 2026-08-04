"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Users,
  Radio,
  Settings,
  Sparkles,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "דשבורד", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "הזמנות", icon: ClipboardList },
  { href: "/admin/calendar", label: "יומן ושיבוץ", icon: CalendarDays },
  { href: "/admin/employees", label: "עובדים", icon: Users },
  { href: "/admin/tracking", label: "מעקב חי", icon: Radio },
  { href: "/admin/settings", label: "הגדרות", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-navy border-l border-white/[0.06] flex flex-col shrink-0">
      {/* Logo */}
      <div className="p-5 border-b border-white/[0.06]">
        <Link href="/admin" className="flex items-center gap-3">
          <img src="/logo.png" alt="SB0" className="h-9 w-9 rounded-lg" />
          <div>
            <div className="text-lg font-bold text-white tracking-tight">
              SB0 <span className="text-gradient-gold">CLEAN</span>
            </div>
            <div className="text-[10px] text-white/30 font-medium tracking-wider uppercase">Backoffice</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));

          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: -2 }}
                className={`relative flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gold/10 text-gold"
                    : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-gold rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={18} />
                <span>{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t border-white/[0.06]">
        <Link href="/" className="flex items-center gap-2 text-white/30 hover:text-gold text-xs transition-colors">
          <Sparkles size={12} />
          <span>עבור לאתר הלקוחות</span>
        </Link>
      </div>
    </aside>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, User, Command } from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";

export function AdminTopbar() {
  const { liveEvents } = useAdminStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const unreadCount = 3;

  return (
    <header className="h-14 bg-navy/80 backdrop-blur-md border-b border-white/[0.06] flex items-center justify-between px-6 shrink-0">
      {/* Search */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-1.5 text-white/40 text-sm hover:border-gold/20 transition-colors"
        >
          <Search size={14} />
          <span>חיפוש...</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 bg-white/[0.06] rounded px-1.5 py-0.5 text-[10px] text-white/30 mr-4">
            <Command size={9} />K
          </kbd>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="hidden sm:flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-400 text-[10px] font-semibold">LIVE</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative p-2 text-white/50 hover:text-gold transition-colors"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -left-0.5 w-4 h-4 bg-gold text-navy-dark text-[9px] font-bold rounded-full flex items-center justify-center"
              >
                {unreadCount}
              </motion.span>
            )}
          </button>

          {/* Notifications dropdown */}
          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute left-0 top-full mt-2 w-80 bg-navy border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-3 border-b border-white/[0.06]">
                  <h4 className="text-white text-sm font-bold">התראות</h4>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {liveEvents.slice(0, 5).map((event) => (
                    <div key={event.id} className="px-3 py-2.5 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                      <p className="text-white/70 text-xs">{event.message}</p>
                      <p className="text-white/30 text-[10px] mt-0.5">
                        {new Date(event.timestamp).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-2 bg-white/[0.04] rounded-lg px-3 py-1.5">
          <div className="w-6 h-6 bg-gold/20 rounded-full flex items-center justify-center">
            <User size={12} className="text-gold" />
          </div>
          <span className="text-white/60 text-xs font-medium hidden sm:block">מנהל מערכת</span>
        </div>
      </div>
    </header>
  );
}

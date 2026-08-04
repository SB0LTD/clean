"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Package,
  Tag,
  Building,
  Edit3,
  Check,
  Plus,
  Trash2,
  Percent,
} from "lucide-react";

// ─── Catalogue Data ────────────────────────────────────────────────
const initialPackages = [
  { id: "classic", name: "Classic", nameHe: "ניקיון שוטף", price: 219, active: true },
  { id: "premium", name: "Premium", nameHe: "ניקיון יסודי", price: 329, active: true },
  { id: "deluxe", name: "Deluxe", nameHe: "ניקיון עמוק ומקיף", price: 499, active: true },
  { id: "master", name: "Master", nameHe: "שירות מלא", price: 799, active: true },
];

const initialAdditions = [
  { id: "windows", name: "חלונות", price: 80, active: true },
  { id: "disinfection", name: "חיטוי וריסוס", price: 120, active: true },
  { id: "repairs", name: "תיקונים", price: 150, active: true },
  { id: "painting", name: "צבע", price: 200, active: true },
  { id: "floors", name: "שיוף רצפה", price: 180, active: true },
  { id: "laundry", name: "כביסה", price: 60, active: true },
];

const initialCoupons = [
  { code: "SB0FREE", discount: 100, description: "עובדי SB0 ואורחי פרימיום", active: true },
  { code: "SB0ICITY", discount: 20, description: "דיירי Itzhak City בלאונרדו", active: true },
  { code: "SB0LEO", discount: 10, description: "דיירי מגדל לאונרדו", active: true },
];

const initialBuildings = [
  { id: "leonardo", name: "מגדל לאונרדו", city: "באר שבע", floors: 37, active: true, discount: 10 },
];

type Tab = "packages" | "additions" | "coupons" | "buildings";

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("packages");
  const [packages, setPackages] = useState(initialPackages);
  const [additions, setAdditions] = useState(initialAdditions);
  const [coupons, setCoupons] = useState(initialCoupons);
  const [buildings, setBuildings] = useState(initialBuildings);
  const [editingId, setEditingId] = useState<string | null>(null);

  const tabs = [
    { id: "packages" as Tab, label: "חבילות", icon: Package, count: packages.length },
    { id: "additions" as Tab, label: "תוספות", icon: Tag, count: additions.length },
    { id: "coupons" as Tab, label: "קופונים", icon: Percent, count: coupons.length },
    { id: "buildings" as Tab, label: "בניינים", icon: Building, count: buildings.length },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">הגדרות</h1>
        <p className="text-white/40 text-sm mt-0.5">ניהול קטלוג שירותים, קופונים ובניינים</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                tab === t.id
                  ? "bg-gold/10 text-gold border border-gold/30"
                  : "text-white/40 border border-white/[0.06] hover:text-white/60 hover:border-white/[0.12]"
              }`}
            >
              <Icon size={16} />
              {t.label}
              <span className="text-[10px] opacity-60">({t.count})</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-navy/80 border border-white/[0.06] rounded-xl overflow-hidden"
      >
        {/* ─── PACKAGES TAB ─── */}
        {tab === "packages" && (
          <div>
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <h3 className="text-white/70 text-sm font-medium">חבילות ניקיון</h3>
              <span className="text-white/30 text-xs">מחירי בסיס (ל-4 חדרים)</span>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {packages.map((pkg) => (
                <div key={pkg.id} className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors">
                  <div className={`w-3 h-3 rounded-full ${pkg.active ? "bg-green-400" : "bg-gray-500"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-white/80 text-sm font-medium">{pkg.name}</div>
                    <div className="text-white/40 text-xs">{pkg.nameHe}</div>
                  </div>
                  <div className="text-white/70 text-sm font-bold">₪{pkg.price}</div>
                  <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-gold transition-colors">
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => setPackages(packages.map(p => p.id === pkg.id ? { ...p, active: !p.active } : p))}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors ${
                      pkg.active
                        ? "bg-green-400/10 border-green-400/20 text-green-400"
                        : "bg-gray-400/10 border-gray-400/20 text-gray-400"
                    }`}
                  >
                    {pkg.active ? "פעיל" : "מושבת"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── ADDITIONS TAB ─── */}
        {tab === "additions" && (
          <div>
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <h3 className="text-white/70 text-sm font-medium">תוספות</h3>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 border border-gold/20 rounded-lg text-gold text-xs font-medium hover:bg-gold/20 transition-colors">
                <Plus size={12} />
                הוסף תוספת
              </button>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {additions.map((add) => (
                <div key={add.id} className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors">
                  <div className={`w-3 h-3 rounded-full ${add.active ? "bg-green-400" : "bg-gray-500"}`} />
                  <div className="flex-1">
                    <div className="text-white/80 text-sm font-medium">{add.name}</div>
                  </div>
                  <div className="text-white/70 text-sm font-bold">₪{add.price}</div>
                  <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-gold transition-colors">
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => setAdditions(additions.map(a => a.id === add.id ? { ...a, active: !a.active } : a))}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors ${
                      add.active
                        ? "bg-green-400/10 border-green-400/20 text-green-400"
                        : "bg-gray-400/10 border-gray-400/20 text-gray-400"
                    }`}
                  >
                    {add.active ? "פעיל" : "מושבת"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── COUPONS TAB ─── */}
        {tab === "coupons" && (
          <div>
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <h3 className="text-white/70 text-sm font-medium">קופונים פעילים</h3>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 border border-gold/20 rounded-lg text-gold text-xs font-medium hover:bg-gold/20 transition-colors">
                <Plus size={12} />
                הוסף קופון
              </button>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {coupons.map((coupon) => (
                <div key={coupon.code} className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors">
                  <div className={`w-3 h-3 rounded-full ${coupon.active ? "bg-green-400" : "bg-gray-500"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-gold text-sm font-bold font-mono" dir="ltr">{coupon.code}</span>
                      <span className="px-2 py-0.5 rounded-full bg-gold/10 text-gold text-[10px] font-bold">
                        {coupon.discount}%
                      </span>
                    </div>
                    <div className="text-white/40 text-xs mt-0.5">{coupon.description}</div>
                  </div>
                  <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-gold transition-colors">
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => setCoupons(coupons.map(c => c.code === coupon.code ? { ...c, active: !c.active } : c))}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors ${
                      coupon.active
                        ? "bg-green-400/10 border-green-400/20 text-green-400"
                        : "bg-gray-400/10 border-gray-400/20 text-gray-400"
                    }`}
                  >
                    {coupon.active ? "פעיל" : "מושבת"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── BUILDINGS TAB ─── */}
        {tab === "buildings" && (
          <div>
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <h3 className="text-white/70 text-sm font-medium">בניינים נתמכים</h3>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gold/10 border border-gold/20 rounded-lg text-gold text-xs font-medium hover:bg-gold/20 transition-colors">
                <Plus size={12} />
                הוסף בניין
              </button>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {buildings.map((bldg) => (
                <div key={bldg.id} className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors">
                  <div className={`w-3 h-3 rounded-full ${bldg.active ? "bg-green-400" : "bg-gray-500"}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-white/80 text-sm font-medium">{bldg.name}</div>
                    <div className="text-white/40 text-xs">{bldg.city} • {bldg.floors} קומות • הנחה {bldg.discount}%</div>
                  </div>
                  <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-gold transition-colors">
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => setBuildings(buildings.map(b => b.id === bldg.id ? { ...b, active: !b.active } : b))}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-medium border transition-colors ${
                      bldg.active
                        ? "bg-green-400/10 border-green-400/20 text-green-400"
                        : "bg-gray-400/10 border-gray-400/20 text-gray-400"
                    }`}
                  >
                    {bldg.active ? "פעיל" : "מושבת"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Info note */}
      <div className="bg-navy/50 border border-white/[0.04] rounded-xl p-4">
        <p className="text-white/30 text-xs">
          שינויים בקטלוג, קופונים ובניינים ישתקפו מיידית באתר הלקוחות. מחירי בסיס מוכפלים לפי מספר חדרים בנכס.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, Loader2, X } from "lucide-react";

interface SearchResult {
  display_name: string;
  lat: string;
  lon: string;
  address?: {
    road?: string;
    house_number?: string;
    city?: string;
    town?: string;
    suburb?: string;
  };
}

interface AddressSearchProps {
  onSelect: (coords: { lat: number; lng: number }, address: string) => void;
  placeholder?: string;
  className?: string;
}

export function AddressSearch({
  onSelect,
  placeholder = "חפשו כתובת, רחוב או שם בניין...",
  className = "",
}: AddressSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const searchAddress = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      // Search within Tel Aviv + Ramat Gan area (viewbox)
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&addressdetails=1&limit=6&accept-language=he&countrycodes=il&viewbox=34.7,32.15,34.9,32.0&bounded=1`,
        { headers: { "User-Agent": "SB0Clean/1.0" } }
      );
      if (res.ok) {
        const data: SearchResult[] = await res.json();
        setResults(data);
        setOpen(data.length > 0);
      }
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleInput = (value: string) => {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchAddress(value), 400);
  };

  const handleSelect = (result: SearchResult) => {
    const coords = { lat: parseFloat(result.lat), lng: parseFloat(result.lon) };
    const addr = result.address;
    const addressStr = addr
      ? [addr.road, addr.house_number, addr.city || addr.town || addr.suburb].filter(Boolean).join(" ")
      : result.display_name.split(",").slice(0, 3).join(", ");

    setQuery(addressStr);
    setOpen(false);
    onSelect(coords, addressStr);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleInput(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="w-full pr-10 pl-10 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white/90 text-sm placeholder:text-white/30 focus:border-gold/40 focus:ring-2 focus:ring-gold/10 outline-none transition-all"
          dir="rtl"
        />
        {loading && (
          <Loader2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold animate-spin" />
        )}
        {query && !loading && (
          <button
            onClick={() => { setQuery(""); setResults([]); setOpen(false); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Results dropdown */}
      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.98 }}
            className="absolute top-full mt-2 left-0 right-0 bg-navy/95 backdrop-blur-md border border-white/[0.1] rounded-xl shadow-2xl overflow-hidden z-50"
          >
            {results.map((result, i) => (
              <button
                key={i}
                onClick={() => handleSelect(result)}
                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-white/[0.04] transition-colors text-right border-b border-white/[0.04] last:border-0"
              >
                <MapPin size={14} className="text-gold shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-white/80 text-sm truncate">
                    {result.address?.road} {result.address?.house_number}
                  </div>
                  <div className="text-white/40 text-[10px] truncate">
                    {result.address?.city || result.address?.town || result.address?.suburb}
                    {result.display_name && ` — ${result.display_name.split(",").slice(0, 2).join(", ")}`}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

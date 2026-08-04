"use client";

import { motion } from "framer-motion";
import { XCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function BookingCancelPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-cream min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto text-center py-8 pt-24 px-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <XCircle size={40} className="text-navy/40" />
          </motion.div>

          <h1 className="text-3xl font-black text-navy mb-2">התשלום בוטל</h1>
          <p className="text-navy/50 mb-8">
            לא בוצע חיוב. ההזמנה שלכם שמורה ותוכלו לחזור ולהשלים את התשלום בכל עת.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/book">
              <Button variant="gold" size="lg" icon={<RefreshCw size={18} />}>
                נסו שוב
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" size="md" icon={<ArrowLeft size={16} />}>
                חזרה לדף הבית
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    </>
  );
}

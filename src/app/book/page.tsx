"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { useBookingStore } from "@/lib/store";
import { BookingStepper } from "@/components/booking/BookingStepper";
import { PropertyStep } from "@/components/booking/PropertyStep";
import { ServiceStep } from "@/components/booking/ServiceStep";
import { ScheduleStep } from "@/components/booking/ScheduleStep";
import { CheckoutStep } from "@/components/booking/CheckoutStep";

function BookingContent() {
  const searchParams = useSearchParams();
  const { step, setPackage, setDiscount, setBuildingContext } = useBookingStore();

  useEffect(() => {
    const pkg = searchParams.get("package");
    const discount = searchParams.get("discount");
    const building = searchParams.get("building");

    if (pkg) setPackage(pkg);
    if (discount) setDiscount(Number(discount));
    if (building) setBuildingContext(building);
  }, [searchParams, setPackage, setDiscount, setBuildingContext]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
      <BookingStepper />
      
      <div className="mt-8">
        {step === 1 && <PropertyStep />}
        {step === 2 && <ServiceStep />}
        {step === 3 && <ScheduleStep />}
        {step === 4 && <CheckoutStep />}
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-cream min-h-screen">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <BookingContent />
        </Suspense>
      </main>
    </>
  );
}

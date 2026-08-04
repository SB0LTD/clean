import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { Packages } from "@/components/landing/Packages";
import { Additions } from "@/components/landing/Additions";
import { Plans } from "@/components/landing/Plans";
import { LeonardoBanner } from "@/components/landing/LeonardoBanner";
import { Business } from "@/components/landing/Business";
import { CTA } from "@/components/landing/CTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Packages />
        <Additions />
        <Plans />
        <LeonardoBanner />
        <Business />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

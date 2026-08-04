import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import { PWARegister } from "@/components/PWARegister";
import { CookieConsent } from "@/components/legal/CookieConsent";
import { AccessibilityWidget } from "@/components/legal/AccessibilityStatement";
import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["latin", "hebrew"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SB0 Clean — שירותי ניקיון פרימיום",
  description:
    "שירותי ניקיון ותחזוקת בית פרימיום, הזמנה בקליק אחד. ניקיון מקצועי, אמין ושקוף דרך SB0Pay.",
  keywords: [
    "ניקיון",
    "שירותי ניקיון",
    "ניקיון פרימיום",
    "ניקיון דירה",
    "ניקיון משרד",
    "SB0 Clean",
    "מגדל לאונרדו",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1a2340",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <PWARegister />
        {children}
        <CookieConsent />
        <AccessibilityWidget />
      </body>
    </html>
  );
}

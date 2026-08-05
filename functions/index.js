import { onRequest } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

initializeApp();
const db = getFirestore();

/**
 * SB0Pay Webhook — receives payment completion notifications
 * and creates bookings in Firestore.
 *
 * Endpoint: https://us-central1-sb0-clean.cloudfunctions.net/sb0payWebhook
 * Method: POST
 * Body: SB0Pay payment object with metadata containing booking details
 */
export const sb0payWebhook = onRequest(
  { cors: true, region: "us-central1" },
  async (req, res) => {
    // Only accept POST
    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    try {
      const payment = req.body;

      // Validate payment data
      if (!payment || !payment.id || !payment.status) {
        res.status(400).json({ error: "Invalid payment data" });
        return;
      }

      // Only process completed payments
      if (payment.status !== "completed") {
        res.status(200).json({ message: "Ignored non-completed payment", status: payment.status });
        return;
      }

      // Extract booking data from payment metadata
      const metadata = payment.metadata || {};
      const PACKAGE_NAMES = {
        classic: "Classic — ניקיון שוטף",
        premium: "Premium — ניקיון יסודי",
        deluxe: "Deluxe — ניקיון עמוק",
        master: "Master — שירות מלא",
      };

      const booking = {
        // Payment info
        paymentId: payment.id,
        total: payment.amount || 0,
        currency: payment.currency || "ILS",

        // Customer info
        customerName: payment.customerName || "",
        customerEmail: payment.customerEmail || "",
        customerPhone: payment.customerPhone || "",

        // Booking details from metadata
        packageId: metadata.bookingPackage || "",
        packageName: PACKAGE_NAMES[metadata.bookingPackage] || metadata.bookingPackage || "",
        date: metadata.bookingDate || "",
        timeSlot: metadata.bookingTime || "",
        building: metadata.buildingContext || "",
        address: metadata.buildingContext === "leonardo" ? "מגדל לאונרדו, באר שבע" : "",
        apartment: metadata.apartment || "",
        floor: metadata.floor || "",
        rooms: parseInt(metadata.rooms) || 3,
        additions: metadata.additions ? metadata.additions.split(",").filter(Boolean) : [],
        couponCode: metadata.couponCode || null,
        discount: parseInt(metadata.discountPercent) || 0,

        // Status
        status: "pending",
        assignedEmployee: null,
        notes: "",
        isBusinessBooking: false,

        // Timestamps
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completedAt: null,
      };

      // Write to Firestore
      const docRef = await db.collection("bookings").add(booking);

      // Add event
      await db.collection("events").add({
        type: "booking_created",
        message: `הזמנה חדשה — ${booking.packageName.split("—")[0]?.trim()}, ${booking.address || "כתובת"} ${booking.apartment ? `דירה ${booking.apartment}` : ""}`,
        timestamp: new Date().toISOString(),
        bookingId: docRef.id,
      });

      // Also add a payment received event
      await db.collection("events").add({
        type: "payment_received",
        message: `תשלום ₪${booking.total} התקבל — ${booking.customerName || booking.customerEmail}`,
        timestamp: new Date().toISOString(),
        bookingId: docRef.id,
      });

      res.status(200).json({
        success: true,
        bookingId: docRef.id,
        message: "Booking created successfully",
      });
    } catch (error) {
      console.error("Webhook error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

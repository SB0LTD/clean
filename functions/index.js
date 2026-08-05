const { onRequest } = require("firebase-functions/v2/https");

let db = null;

function getDb() {
  if (!db) {
    const { initializeApp } = require("firebase-admin/app");
    const { getFirestore } = require("firebase-admin/firestore");
    initializeApp();
    db = getFirestore();
  }
  return db;
}

const PACKAGE_NAMES = {
  classic: "Classic — ניקיון שוטף",
  premium: "Premium — ניקיון יסודי",
  deluxe: "Deluxe — ניקיון עמוק",
  master: "Master — שירות מלא",
};

exports.sb0payWebhook = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const firestore = getDb();
    const payment = req.body;

    if (!payment || !payment.id) {
      res.status(400).json({ error: "Invalid payment data" });
      return;
    }

    if (payment.status !== "completed") {
      res.status(200).json({ message: "Ignored", status: payment.status });
      return;
    }

    const metadata = payment.metadata || {};

    const booking = {
      paymentId: payment.id,
      total: payment.amount || 0,
      currency: payment.currency || "ILS",
      customerName: payment.customerName || "",
      customerEmail: payment.customerEmail || "",
      customerPhone: payment.customerPhone || "",
      packageId: metadata.bookingPackage || "",
      packageName: PACKAGE_NAMES[metadata.bookingPackage] || "",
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
      status: "pending",
      assignedEmployee: null,
      notes: "",
      isBusinessBooking: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: null,
    };

    const docRef = await firestore.collection("bookings").add(booking);

    await firestore.collection("events").add({
      type: "booking_created",
      message: `הזמנה חדשה — ${(booking.packageName || "ניקיון").split("—")[0].trim()}`,
      timestamp: new Date().toISOString(),
      bookingId: docRef.id,
    });

    await firestore.collection("events").add({
      type: "payment_received",
      message: `תשלום ₪${booking.total} התקבל`,
      timestamp: new Date().toISOString(),
      bookingId: docRef.id,
    });

    res.status(200).json({ success: true, bookingId: docRef.id });
  } catch (error) {
    console.error("Webhook error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

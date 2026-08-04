/**
 * SB0 Clean — Mock Data Generator
 * Realistic data for the backoffice system
 */

export type BookingStatus = "pending" | "assigned" | "in_progress" | "completed" | "cancelled";
export type EmployeeStatus = "available" | "on_job" | "off_duty" | "on_leave";
export type Skill = "cleaning" | "windows" | "disinfection" | "painting" | "floors" | "laundry" | "repairs";

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  building: string;
  apartment: string;
  floor: string;
  rooms: number;
  packageId: string;
  packageName: string;
  additions: string[];
  date: string;
  timeSlot: string;
  status: BookingStatus;
  assignedEmployee: string | null;
  total: number;
  couponCode: string | null;
  discount: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
  isBusinessBooking: boolean;
}

export interface Employee {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  skills: Skill[];
  status: EmployeeStatus;
  rating: number;
  jobsCompleted: number;
  onTimeRate: number;
  hireDate: string;
  currentJob: string | null;
  availability: Record<string, boolean>; // day-of-week -> available
}

export interface LiveEvent {
  id: string;
  type: "booking_created" | "booking_assigned" | "service_started" | "service_completed" | "payment_received" | "issue_reported";
  message: string;
  timestamp: string;
  bookingId?: string;
  employeeId?: string;
}

// ─── MOCK EMPLOYEES ────────────────────────────────────────────────
const EMPLOYEE_NAMES = [
  { name: "מריה גונזלס", avatar: "MG" },
  { name: "אנה פטרובה", avatar: "AP" },
  { name: "פאטימה חסן", avatar: "FH" },
  { name: "יוליה קוזנצוב", avatar: "YK" },
  { name: "סאמרה אל-עמרי", avatar: "SA" },
  { name: "נטליה דוברובסקי", avatar: "ND" },
  { name: "רוזה מנדז", avatar: "RM" },
  { name: "אלנה ויטקובסקי", avatar: "EV" },
];

const SKILLS_POOL: Skill[][] = [
  ["cleaning", "windows", "laundry"],
  ["cleaning", "disinfection", "floors"],
  ["cleaning", "painting", "repairs"],
  ["cleaning", "windows", "disinfection", "floors"],
  ["cleaning", "laundry"],
  ["cleaning", "windows", "painting"],
  ["cleaning", "disinfection", "repairs", "floors"],
  ["cleaning", "windows", "laundry", "disinfection"],
];

export function generateEmployees(): Employee[] {
  return EMPLOYEE_NAMES.map((emp, i) => ({
    id: `emp_${String(i + 1).padStart(3, "0")}`,
    name: emp.name,
    phone: `05${Math.floor(Math.random() * 10)}-${String(Math.floor(Math.random() * 9000000) + 1000000)}`,
    email: `worker${i + 1}@clean.sb0.tech`,
    avatar: emp.avatar,
    skills: SKILLS_POOL[i],
    status: i < 4 ? "available" : i === 4 ? "on_job" : i === 5 ? "off_duty" : "available" as EmployeeStatus,
    rating: Math.round((4.2 + Math.random() * 0.8) * 10) / 10,
    jobsCompleted: Math.floor(Math.random() * 200) + 50,
    onTimeRate: Math.round((88 + Math.random() * 12) * 10) / 10,
    hireDate: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split("T")[0],
    currentJob: i === 4 ? "bk_003" : null,
    availability: {
      sunday: true,
      monday: true,
      tuesday: true,
      wednesday: i !== 5,
      thursday: true,
      friday: i < 6,
      saturday: false,
    },
  }));
}

// ─── MOCK BOOKINGS ─────────────────────────────────────────────────
const CUSTOMER_NAMES = [
  "דניאל כהן", "שרה לוי", "אבי מזרחי", "רחל גולדשטיין",
  "יוסי אברהם", "מיכל ברק", "עמית שלום", "נועה רוזנברג",
  "אלון דוידוב", "תמר יעקובי", "גל בן-דוד", "הילה פרידמן",
];

const PACKAGES = [
  { id: "classic", name: "Classic — ניקיון שוטף", base: 219 },
  { id: "premium", name: "Premium — ניקיון יסודי", base: 329 },
  { id: "deluxe", name: "Deluxe — ניקיון עמוק", base: 499 },
  { id: "master", name: "Master — שירות מלא", base: 799 },
];

const ADDITION_OPTIONS = ["windows", "disinfection", "repairs", "painting", "floors", "laundry"];

function randomDate(daysAgo: number, daysAhead: number): string {
  const now = new Date();
  const offset = Math.floor(Math.random() * (daysAgo + daysAhead)) - daysAgo;
  const d = new Date(now);
  d.setDate(now.getDate() + offset);
  return d.toISOString().split("T")[0];
}

const TIME_SLOTS = ["morning-early", "morning", "noon", "afternoon", "evening"];

export function generateBookings(employees: Employee[]): Booking[] {
  const bookings: Booking[] = [];

  for (let i = 0; i < 20; i++) {
    const pkg = PACKAGES[Math.floor(Math.random() * PACKAGES.length)];
    const rooms = Math.floor(Math.random() * 5) + 2;
    const additionCount = Math.floor(Math.random() * 3);
    const additions = ADDITION_OPTIONS.slice(0, additionCount);
    const date = randomDate(5, 10);
    const isPast = new Date(date) < new Date();
    const statusOptions: BookingStatus[] = isPast
      ? ["completed", "completed", "completed", "cancelled"]
      : ["pending", "assigned", "in_progress", "pending"];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    const assignedEmployee = (status !== "pending")
      ? employees[Math.floor(Math.random() * employees.length)].id
      : null;
    const discount = Math.random() > 0.7 ? 10 : 0;
    const multiplier = rooms <= 2 ? 0.85 : rooms === 3 ? 0.95 : rooms === 4 ? 1 : rooms === 5 ? 1.15 : 1.3;
    const basePrice = Math.round(pkg.base * multiplier);
    const additionsPrice = additions.length * 80;
    const total = Math.round((basePrice + additionsPrice) * (1 - discount / 100));

    bookings.push({
      id: `bk_${String(i + 1).padStart(3, "0")}`,
      customerName: CUSTOMER_NAMES[i % CUSTOMER_NAMES.length],
      customerEmail: `customer${i + 1}@gmail.com`,
      customerPhone: `05${Math.floor(Math.random() * 10)}-${String(Math.floor(Math.random() * 9000000) + 1000000)}`,
      building: "leonardo",
      apartment: String(Math.floor(Math.random() * 37) * 100 + Math.floor(Math.random() * 6) + 1),
      floor: String(Math.floor(Math.random() * 37) + 1),
      rooms,
      packageId: pkg.id,
      packageName: pkg.name,
      additions,
      date,
      timeSlot: TIME_SLOTS[Math.floor(Math.random() * TIME_SLOTS.length)],
      status,
      assignedEmployee,
      total,
      couponCode: discount > 0 ? "SB0LEO" : null,
      discount,
      notes: "",
      createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: status === "completed" ? new Date(date + "T14:00:00").toISOString() : null,
      isBusinessBooking: Math.random() > 0.8,
    });
  }

  return bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// ─── MOCK LIVE EVENTS ──────────────────────────────────────────────
export function generateLiveEvents(): LiveEvent[] {
  const now = Date.now();
  return [
    { id: "evt_1", type: "booking_created", message: "הזמנה חדשה — Deluxe, קומה 12 דירה 4", timestamp: new Date(now - 120000).toISOString(), bookingId: "bk_001" },
    { id: "evt_2", type: "payment_received", message: "תשלום ₪449 התקבל — דניאל כהן", timestamp: new Date(now - 300000).toISOString(), bookingId: "bk_001" },
    { id: "evt_3", type: "booking_assigned", message: "מריה גונזלס הוקצתה להזמנה bk_002", timestamp: new Date(now - 600000).toISOString(), bookingId: "bk_002", employeeId: "emp_001" },
    { id: "evt_4", type: "service_started", message: "אנה פטרובה התחילה שירות — קומה 25", timestamp: new Date(now - 900000).toISOString(), bookingId: "bk_003", employeeId: "emp_002" },
    { id: "evt_5", type: "service_completed", message: "שירות הושלם — Premium, דירה 1803", timestamp: new Date(now - 1800000).toISOString(), bookingId: "bk_004", employeeId: "emp_003" },
    { id: "evt_6", type: "booking_created", message: "הזמנה חדשה — Classic, קומה 8 דירה 2", timestamp: new Date(now - 2400000).toISOString(), bookingId: "bk_005" },
    { id: "evt_7", type: "issue_reported", message: "בעיית גישה דווחה — קומה 30 דירה 3", timestamp: new Date(now - 3600000).toISOString(), bookingId: "bk_006" },
    { id: "evt_8", type: "payment_received", message: "תשלום ₪329 התקבל — שרה לוי", timestamp: new Date(now - 5400000).toISOString(), bookingId: "bk_007" },
  ];
}

// ─── KPI CALCULATIONS ──────────────────────────────────────────────
export function calculateKPIs(bookings: Booking[]) {
  const today = new Date().toISOString().split("T")[0];
  const todayBookings = bookings.filter((b) => b.date === today);
  const pendingBookings = bookings.filter((b) => b.status === "pending");
  const activeBookings = bookings.filter((b) => b.status === "in_progress");
  const completedBookings = bookings.filter((b) => b.status === "completed");
  const totalRevenue = completedBookings.reduce((sum, b) => sum + b.total, 0);
  const todayRevenue = todayBookings.filter((b) => b.status === "completed").reduce((sum, b) => sum + b.total, 0);

  return {
    todayBookings: todayBookings.length,
    pendingDispatch: pendingBookings.length,
    activeServices: activeBookings.length,
    completedTotal: completedBookings.length,
    totalRevenue,
    todayRevenue,
    avgRating: 4.7,
    completionRate: completedBookings.length > 0
      ? Math.round((completedBookings.length / (completedBookings.length + bookings.filter(b => b.status === "cancelled").length)) * 100)
      : 100,
  };
}

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  onSnapshot,
  serverTimestamp,
  type DocumentData,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── Collections ────────────────────────────────────────────────────
export const COLLECTIONS = {
  bookings: "bookings",
  employees: "employees",
  events: "events",
  settings: "settings",
} as const;

// ─── Types ──────────────────────────────────────────────────────────
export type BookingStatus = "pending" | "assigned" | "in_progress" | "completed" | "cancelled";
export type EmployeeStatus = "available" | "on_job" | "off_duty" | "on_leave";
export type Skill = "cleaning" | "windows" | "disinfection" | "painting" | "floors" | "laundry" | "repairs";

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  building: string;
  address: string;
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
}

export interface LiveEvent {
  id: string;
  type: string;
  message: string;
  timestamp: string;
  bookingId?: string;
  employeeId?: string;
}

// ─── Bookings CRUD ──────────────────────────────────────────────────
export async function getBookings(filters?: { status?: BookingStatus; date?: string }): Promise<Booking[]> {
  const constraints: QueryConstraint[] = [orderBy("createdAt", "desc")];
  if (filters?.status) constraints.push(where("status", "==", filters.status));
  if (filters?.date) constraints.push(where("date", "==", filters.date));

  const q = query(collection(db, COLLECTIONS.bookings), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Booking));
}

export function subscribeToBookings(callback: (bookings: Booking[]) => void) {
  const q = query(collection(db, COLLECTIONS.bookings), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const bookings = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Booking));
    callback(bookings);
  });
}

export async function createBooking(data: Omit<Booking, "id">): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTIONS.bookings), {
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return docRef.id;
}

export async function updateBooking(id: string, data: Partial<Booking>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.bookings, id), {
    ...data,
    updatedAt: new Date().toISOString(),
  });
}

// ─── Employees CRUD ─────────────────────────────────────────────────
export async function getEmployees(): Promise<Employee[]> {
  const snapshot = await getDocs(collection(db, COLLECTIONS.employees));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Employee));
}

export function subscribeToEmployees(callback: (employees: Employee[]) => void) {
  return onSnapshot(collection(db, COLLECTIONS.employees), (snapshot) => {
    const employees = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Employee));
    callback(employees);
  });
}

export async function createEmployee(data: Omit<Employee, "id">): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTIONS.employees), data);
  return docRef.id;
}

export async function updateEmployee(id: string, data: Partial<Employee>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.employees, id), data);
}

export async function deleteEmployee(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.employees, id));
}

// ─── Events ─────────────────────────────────────────────────────────
export async function addEvent(event: Omit<LiveEvent, "id">): Promise<void> {
  await addDoc(collection(db, COLLECTIONS.events), {
    ...event,
    timestamp: new Date().toISOString(),
  });
}

export function subscribeToEvents(callback: (events: LiveEvent[]) => void) {
  const q = query(collection(db, COLLECTIONS.events), orderBy("timestamp", "desc"));
  return onSnapshot(q, (snapshot) => {
    const events = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as LiveEvent));
    callback(events.slice(0, 20)); // Last 20 events
  });
}

// ─── Seed initial data (run once) ───────────────────────────────────
export async function seedInitialData(): Promise<void> {
  // Check if employees already exist
  const empSnapshot = await getDocs(collection(db, COLLECTIONS.employees));
  if (empSnapshot.size > 0) return; // Already seeded

  // Seed employees
  const employees: Omit<Employee, "id">[] = [
    { name: "מריה גונזלס", phone: "052-1234567", email: "maria@clean.sb0.tech", avatar: "MG", skills: ["cleaning", "windows", "laundry"], status: "available", rating: 4.9, jobsCompleted: 156, onTimeRate: 97, hireDate: "2025-03-15", currentJob: null },
    { name: "אנה פטרובה", phone: "053-2345678", email: "anna@clean.sb0.tech", avatar: "AP", skills: ["cleaning", "disinfection", "floors"], status: "available", rating: 4.8, jobsCompleted: 132, onTimeRate: 95, hireDate: "2025-05-20", currentJob: null },
    { name: "פאטימה חסן", phone: "054-3456789", email: "fatima@clean.sb0.tech", avatar: "FH", skills: ["cleaning", "painting", "repairs"], status: "available", rating: 4.7, jobsCompleted: 98, onTimeRate: 93, hireDate: "2025-07-10", currentJob: null },
    { name: "יוליה קוזנצוב", phone: "050-4567890", email: "yulia@clean.sb0.tech", avatar: "YK", skills: ["cleaning", "windows", "disinfection", "floors"], status: "available", rating: 4.9, jobsCompleted: 187, onTimeRate: 98, hireDate: "2025-01-08", currentJob: null },
    { name: "סאמרה אל-עמרי", phone: "055-5678901", email: "samara@clean.sb0.tech", avatar: "SA", skills: ["cleaning", "laundry"], status: "off_duty", rating: 4.6, jobsCompleted: 74, onTimeRate: 91, hireDate: "2025-09-01", currentJob: null },
    { name: "נטליה דוברובסקי", phone: "052-6789012", email: "natalia@clean.sb0.tech", avatar: "ND", skills: ["cleaning", "windows", "painting"], status: "available", rating: 4.8, jobsCompleted: 145, onTimeRate: 96, hireDate: "2025-04-22", currentJob: null },
  ];

  for (const emp of employees) {
    await addDoc(collection(db, COLLECTIONS.employees), emp);
  }

  // Add initial event
  await addDoc(collection(db, COLLECTIONS.events), {
    type: "system",
    message: "המערכת אותחלה — ברוכים הבאים ל-SB0 Clean Backoffice",
    timestamp: new Date().toISOString(),
  });
}

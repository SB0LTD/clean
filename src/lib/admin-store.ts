import { create } from "zustand";
import {
  type Booking,
  type Employee,
  type LiveEvent,
  type BookingStatus,
  type EmployeeStatus,
  subscribeToBookings,
  subscribeToEmployees,
  subscribeToEvents,
  updateBooking,
  updateEmployee,
  createEmployee,
  deleteEmployee as deleteEmployeeFromDb,
  addEvent,
  seedInitialData,
} from "./firestore";

interface AdminState {
  // Data
  bookings: Booking[];
  employees: Employee[];
  liveEvents: LiveEvent[];
  loading: boolean;

  // UI state
  selectedBooking: string | null;
  bookingFilter: BookingStatus | "all";

  // Subscriptions
  initialized: boolean;

  // Actions
  initialize: () => void;
  cleanup: () => void;
  selectBooking: (id: string | null) => void;
  setBookingFilter: (filter: BookingStatus | "all") => void;
  assignEmployee: (bookingId: string, employeeId: string) => Promise<void>;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => Promise<void>;
  updateEmployeeStatus: (employeeId: string, status: EmployeeStatus) => Promise<void>;
  addBookingNote: (bookingId: string, note: string) => Promise<void>;
  autoDispatch: (bookingId: string) => Promise<string | null>;
  addEmployee: (employee: Omit<Employee, "id">) => Promise<void>;
  removeEmployee: (employeeId: string) => Promise<void>;
}

let unsubBookings: (() => void) | null = null;
let unsubEmployees: (() => void) | null = null;
let unsubEvents: (() => void) | null = null;

export const useAdminStore = create<AdminState>((set, get) => ({
  bookings: [],
  employees: [],
  liveEvents: [],
  loading: true,
  selectedBooking: null,
  bookingFilter: "all",
  initialized: false,

  initialize: () => {
    if (get().initialized) return;
    set({ initialized: true, loading: true });

    // Seed initial data if needed
    seedInitialData().catch(console.error);

    // Subscribe to real-time updates
    unsubBookings = subscribeToBookings((bookings) => {
      set({ bookings, loading: false });
    });

    unsubEmployees = subscribeToEmployees((employees) => {
      set({ employees });
    });

    unsubEvents = subscribeToEvents((liveEvents) => {
      set({ liveEvents });
    });
  },

  cleanup: () => {
    unsubBookings?.();
    unsubEmployees?.();
    unsubEvents?.();
    set({ initialized: false });
  },

  selectBooking: (id) => set({ selectedBooking: id }),
  setBookingFilter: (filter) => set({ bookingFilter: filter }),

  assignEmployee: async (bookingId, employeeId) => {
    const emp = get().employees.find((e) => e.id === employeeId);
    await updateBooking(bookingId, {
      assignedEmployee: employeeId,
      status: "assigned",
    });
    await updateEmployee(employeeId, {
      status: "on_job",
      currentJob: bookingId,
    });
    await addEvent({
      type: "booking_assigned",
      message: `${emp?.name || "עובד"} הוקצתה להזמנה`,
      bookingId,
      employeeId,
      timestamp: new Date().toISOString(),
    });
  },

  updateBookingStatus: async (bookingId, status) => {
    const update: Partial<Booking> = { status };
    if (status === "completed") {
      update.completedAt = new Date().toISOString();
    }
    await updateBooking(bookingId, update);

    // Free up employee if completed/cancelled
    if (status === "completed" || status === "cancelled") {
      const booking = get().bookings.find((b) => b.id === bookingId);
      if (booking?.assignedEmployee) {
        await updateEmployee(booking.assignedEmployee, {
          status: "available",
          currentJob: null,
        });
      }
    }

    const statusLabels: Record<BookingStatus, string> = {
      pending: "ממתין",
      assigned: "הוקצה",
      in_progress: "בביצוע",
      completed: "הושלם",
      cancelled: "בוטל",
    };

    await addEvent({
      type: status === "completed" ? "service_completed" : status === "in_progress" ? "service_started" : "booking_assigned",
      message: `הזמנה ${bookingId.substring(0, 8)} — סטטוס עודכן ל${statusLabels[status]}`,
      bookingId,
      timestamp: new Date().toISOString(),
    });
  },

  updateEmployeeStatus: async (employeeId, status) => {
    await updateEmployee(employeeId, { status });
  },

  addBookingNote: async (bookingId, note) => {
    const booking = get().bookings.find((b) => b.id === bookingId);
    const existingNotes = booking?.notes || "";
    const updatedNotes = existingNotes ? `${existingNotes}\n${note}` : note;
    await updateBooking(bookingId, { notes: updatedNotes });
  },

  autoDispatch: async (bookingId) => {
    const state = get();
    const booking = state.bookings.find((b) => b.id === bookingId);
    if (!booking) return null;

    // Find best available employee by skills match and rating
    const requiredSkills: string[] = ["cleaning", ...booking.additions];
    const availableEmployees = state.employees
      .filter((e) => e.status === "available")
      .map((e) => {
        const skillMatch = requiredSkills.filter((s) => e.skills.includes(s as any)).length / requiredSkills.length;
        return { ...e, score: skillMatch * 0.6 + (e.rating / 5) * 0.2 + (e.onTimeRate / 100) * 0.2 };
      })
      .sort((a, b) => b.score - a.score);

    if (availableEmployees.length === 0) return null;

    const bestMatch = availableEmployees[0];
    await get().assignEmployee(bookingId, bestMatch.id);
    return bestMatch.id;
  },

  addEmployee: async (employeeData) => {
    await createEmployee(employeeData);
  },

  removeEmployee: async (employeeId) => {
    await deleteEmployeeFromDb(employeeId);
  },
}));

// ─── KPI calculations (derived from store data) ─────────────────────
export function calculateKPIs(bookings: Booking[]) {
  const today = new Date().toISOString().split("T")[0];
  const todayBookings = bookings.filter((b) => b.date === today);
  const pendingBookings = bookings.filter((b) => b.status === "pending");
  const activeBookings = bookings.filter((b) => b.status === "in_progress");
  const completedBookings = bookings.filter((b) => b.status === "completed");
  const totalRevenue = completedBookings.reduce((sum, b) => sum + b.total, 0);

  return {
    todayBookings: todayBookings.length,
    pendingDispatch: pendingBookings.length,
    activeServices: activeBookings.length,
    completedTotal: completedBookings.length,
    totalRevenue,
    avgRating: 4.7,
    completionRate: completedBookings.length > 0
      ? Math.round((completedBookings.length / (completedBookings.length + bookings.filter((b) => b.status === "cancelled").length || 1)) * 100)
      : 100,
  };
}

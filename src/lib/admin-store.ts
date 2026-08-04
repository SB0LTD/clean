import { create } from "zustand";
import {
  generateEmployees,
  generateBookings,
  generateLiveEvents,
  calculateKPIs,
  type Booking,
  type Employee,
  type LiveEvent,
  type BookingStatus,
  type EmployeeStatus,
} from "./mock-data";

interface AdminState {
  // Data
  bookings: Booking[];
  employees: Employee[];
  liveEvents: LiveEvent[];
  kpis: ReturnType<typeof calculateKPIs>;

  // UI state
  selectedBooking: string | null;
  bookingFilter: BookingStatus | "all";
  dateFilter: string | null;

  // Actions
  initialize: () => void;
  selectBooking: (id: string | null) => void;
  setBookingFilter: (filter: BookingStatus | "all") => void;
  setDateFilter: (date: string | null) => void;
  assignEmployee: (bookingId: string, employeeId: string) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  updateEmployeeStatus: (employeeId: string, status: EmployeeStatus) => void;
  addBookingNote: (bookingId: string, note: string) => void;
  autoDispatch: (bookingId: string) => string | null;
  addEmployee: (employee: Omit<Employee, "id" | "jobsCompleted" | "onTimeRate" | "rating" | "currentJob">) => void;
  removeEmployee: (employeeId: string) => void;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  bookings: [],
  employees: [],
  liveEvents: [],
  kpis: { todayBookings: 0, pendingDispatch: 0, activeServices: 0, completedTotal: 0, totalRevenue: 0, todayRevenue: 0, avgRating: 4.7, completionRate: 100 },
  selectedBooking: null,
  bookingFilter: "all",
  dateFilter: null,

  initialize: () => {
    const employees = generateEmployees();
    const bookings = generateBookings(employees);
    const liveEvents = generateLiveEvents();
    const kpis = calculateKPIs(bookings);
    set({ employees, bookings, liveEvents, kpis });
  },

  selectBooking: (id) => set({ selectedBooking: id }),

  setBookingFilter: (filter) => set({ bookingFilter: filter }),

  setDateFilter: (date) => set({ dateFilter: date }),

  assignEmployee: (bookingId, employeeId) => {
    set((state) => {
      const bookings = state.bookings.map((b) =>
        b.id === bookingId
          ? { ...b, assignedEmployee: employeeId, status: "assigned" as BookingStatus, updatedAt: new Date().toISOString() }
          : b
      );
      const employees = state.employees.map((e) =>
        e.id === employeeId
          ? { ...e, status: "on_job" as EmployeeStatus, currentJob: bookingId }
          : e
      );
      const newEvent: LiveEvent = {
        id: `evt_${Date.now()}`,
        type: "booking_assigned",
        message: `${state.employees.find(e => e.id === employeeId)?.name} הוקצתה להזמנה ${bookingId}`,
        timestamp: new Date().toISOString(),
        bookingId,
        employeeId,
      };
      return {
        bookings,
        employees,
        liveEvents: [newEvent, ...state.liveEvents],
        kpis: calculateKPIs(bookings),
      };
    });
  },

  updateBookingStatus: (bookingId, status) => {
    set((state) => {
      const bookings = state.bookings.map((b) => {
        if (b.id !== bookingId) return b;
        const update: Partial<Booking> = { status, updatedAt: new Date().toISOString() };
        if (status === "completed") {
          update.completedAt = new Date().toISOString();
        }
        return { ...b, ...update };
      });

      // Free up employee if completed/cancelled
      let employees = state.employees;
      if (status === "completed" || status === "cancelled") {
        const booking = state.bookings.find((b) => b.id === bookingId);
        if (booking?.assignedEmployee) {
          employees = employees.map((e) =>
            e.id === booking.assignedEmployee
              ? { ...e, status: "available" as EmployeeStatus, currentJob: null, jobsCompleted: status === "completed" ? e.jobsCompleted + 1 : e.jobsCompleted }
              : e
          );
        }
      }

      const eventType = status === "completed" ? "service_completed" : status === "in_progress" ? "service_started" : "booking_assigned";
      const newEvent: LiveEvent = {
        id: `evt_${Date.now()}`,
        type: eventType,
        message: `הזמנה ${bookingId} — סטטוס עודכן ל${statusLabels[status]}`,
        timestamp: new Date().toISOString(),
        bookingId,
      };

      return {
        bookings,
        employees,
        liveEvents: [newEvent, ...state.liveEvents],
        kpis: calculateKPIs(bookings),
      };
    });
  },

  updateEmployeeStatus: (employeeId, status) => {
    set((state) => ({
      employees: state.employees.map((e) =>
        e.id === employeeId ? { ...e, status } : e
      ),
    }));
  },

  addBookingNote: (bookingId, note) => {
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === bookingId ? { ...b, notes: b.notes ? `${b.notes}\n${note}` : note } : b
      ),
    }));
  },

  autoDispatch: (bookingId) => {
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
    get().assignEmployee(bookingId, bestMatch.id);
    return bestMatch.id;
  },

  addEmployee: (employeeData) => {
    set((state) => {
      const id = `emp_${String(state.employees.length + 1).padStart(3, "0")}`;
      const newEmployee: Employee = {
        ...employeeData,
        id,
        jobsCompleted: 0,
        onTimeRate: 100,
        rating: 5.0,
        currentJob: null,
      };
      return { employees: [...state.employees, newEmployee] };
    });
  },

  removeEmployee: (employeeId) => {
    set((state) => ({
      employees: state.employees.filter((e) => e.id !== employeeId),
    }));
  },
}));

const statusLabels: Record<BookingStatus, string> = {
  pending: "ממתין",
  assigned: "הוקצה",
  in_progress: "בביצוע",
  completed: "הושלם",
  cancelled: "בוטל",
};

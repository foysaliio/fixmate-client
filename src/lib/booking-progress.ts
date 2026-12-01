import type { CustomerBooking } from "./customer-bookings.ts";

const progressStatuses = ["requested", "accepted", "in-progress", "completed", "paid"] as const;

export function bookingProgress(booking: CustomerBooking) {
  const history = Array.isArray(booking.statusHistory) ? booking.statusHistory : [];
  const current = booking.paymentStatus === "paid" ? "paid" : booking.status;
  const reached = new Map(history.map((entry) => [entry.status, entry.changedAt]));
  if (history.length === 0 && current) reached.set(current, "");

  const terminal = booking.status === "rejected" || booking.status === "cancelled" ? booking.status : null;
  const lastProgress = terminal
    ? Math.max(-1, ...history.map((entry) => progressStatuses.indexOf(entry.status as typeof progressStatuses[number])))
    : progressStatuses.indexOf(current as typeof progressStatuses[number]);
  const statuses = terminal
    ? [...progressStatuses.slice(0, Math.max(0, lastProgress + 1)), terminal]
    : [...progressStatuses];

  return statuses.map((status) => ({
    status,
    reached: reached.has(status),
    current: status === current || status === terminal,
    changedAt: reached.get(status),
  }));
}

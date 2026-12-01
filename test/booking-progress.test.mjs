import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingProgress } from "../src/lib/booking-progress.ts";

test("new paid booking shows every reached step in order", () => {
  const statuses = ["requested", "accepted", "in-progress", "completed", "paid"];
  const steps = bookingProgress({
    status: "completed", paymentStatus: "paid",
    statusHistory: statuses.map((status) => ({ status, changedAt: "2026-12-01T00:00:00.000Z" })),
  });
  assert.deepEqual(steps.map((step) => step.status), statuses);
  assert.ok(steps.every((step) => step.reached));
  assert.equal(steps.at(-1).current, true);
});

test("old booking without history highlights only its current status", () => {
  const steps = bookingProgress({ status: "in-progress", paymentStatus: "unpaid" });
  assert.deepEqual(steps.filter((step) => step.reached).map((step) => step.status), ["in-progress"]);
  assert.equal(steps.find((step) => step.status === "in-progress").current, true);
});

test("cancelled and rejected bookings stop at their terminal step", () => {
  const cancelled = bookingProgress({ status: "cancelled", statusHistory: [
    { status: "requested", changedAt: "2026-12-01T00:00:00.000Z" },
    { status: "cancelled", changedAt: "2026-12-01T01:00:00.000Z" },
  ] });
  assert.deepEqual(cancelled.map((step) => step.status), ["requested", "cancelled"]);
  const rejected = bookingProgress({ status: "rejected" });
  assert.deepEqual(rejected.map((step) => step.status), ["rejected"]);
  assert.equal(rejected[0].current, true);
});

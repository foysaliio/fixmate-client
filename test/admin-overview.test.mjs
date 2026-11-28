import assert from "node:assert/strict";
import { test } from "node:test";
import { adminOverviewStats } from "../src/lib/admin-overview-stats.ts";

test("overview counts match Users and Service Approval rows", () => {
  const users = [
    { role: "admin" },
    { role: "technician" },
    { role: "technician" },
    { role: "customer" },
  ];
  const services = [
    { approvalStatus: "pending" },
    { approvalStatus: "pending" },
    { approvalStatus: "approved" },
    { approvalStatus: "rejected" },
  ];
  const stats = adminOverviewStats(users, services);

  assert.equal(stats.totalUsers, users.length);
  assert.equal(stats.totalTechnicians, users.filter((user) => user.role === "technician").length);
  assert.equal(stats.pendingServices, services.filter((service) => service.approvalStatus === "pending").length);
  assert.deepEqual(stats.byStatus.map(({ key, count }) => [key, count]), [
    ["pending", 2], ["approved", 1], ["rejected", 1],
  ]);
});

test("empty Users and Service Approval rows produce zero counts", () => {
  const stats = adminOverviewStats([], []);
  assert.equal(stats.totalUsers, 0);
  assert.equal(stats.totalTechnicians, 0);
  assert.equal(stats.pendingServices, 0);
  assert.ok(stats.byStatus.every(({ count }) => count === 0));
});

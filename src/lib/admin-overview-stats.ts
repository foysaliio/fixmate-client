const approvalStatuses = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
] as const;

export function adminOverviewStats(
  users: { role: string }[],
  services: { approvalStatus: string }[],
) {
  const byStatus = approvalStatuses.map(({ key, label }) => ({
    key,
    label,
    count: services.filter((service) => service.approvalStatus === key).length,
  }));

  return {
    totalUsers: users.length,
    totalTechnicians: users.filter((user) => user.role === "technician").length,
    pendingServices: byStatus[0].count,
    byStatus,
  };
}

import Link from "next/link";
import { DashboardStatCard } from "@/components/dashboard/dashboard-stat-card";
import { DashboardStatusChart } from "@/components/dashboard/dashboard-status-chart";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { adminOverviewStats } from "@/lib/admin-overview-stats";
import type { AdminService } from "./admin-services-list";
import type { AdminUser } from "./admin-users-list";

export function AdminOverview({
  users,
  services,
}: {
  users: AdminUser[] | null;
  services: AdminService[] | null;
}) {
  const stats = users === null || services === null ? null : adminOverviewStats(users, services);

  return (
    <main className="bg-background py-12 text-foreground sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl [&_h1]:text-[30px] [&_h1]:leading-tight lg:[&_h1]:text-[36px]">
          <SectionHeading label="ADMIN DASHBOARD" level="h1">FixMate admin dashboard</SectionHeading>
          <p className="mt-5 text-base text-muted-foreground">Review services and oversee the FixMate platform.</p>
        </div>

        {stats === null ? (
          <div role="alert" className="mt-8 rounded-xl border border-border bg-card p-6 text-sm text-destructive">
            Could not load users or services. Please try again.
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <DashboardStatCard label="Total Users" value={stats.totalUsers} description="All registered accounts" />
              <DashboardStatCard label="Total Technicians" value={stats.totalTechnicians} description="Accounts with the technician role" />
              <DashboardStatCard label="Pending Services" value={stats.pendingServices} description="Services awaiting approval" />
            </div>

            <DashboardStatusChart
              headingId="service-status-heading"
              headingLabel="SERVICE APPROVAL"
              heading="Services by status"
              rows={stats.byStatus}
              emptyTitle="No services to review yet"
              emptyDescription="Service approval activity will appear here when technicians add services."
            />

            <div className="mt-8 flex flex-wrap gap-3">
              <Button render={<Link href="/dashboard/admin/users" />} nativeButton={false}>Users</Button>
              <Button render={<Link href="/dashboard/admin/services" />} nativeButton={false} variant="outline">Service Approval</Button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

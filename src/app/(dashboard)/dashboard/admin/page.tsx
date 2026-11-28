import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AdminOverview } from "@/components/dashboard/admin-overview";
import type { AdminService } from "@/components/dashboard/admin-services-list";
import type { AdminUser } from "@/components/dashboard/admin-users-list";
import { dashboardPathForRole } from "@/lib/auth-roles";
import { getAuthSession } from "@/lib/server-auth";

async function getAdminOverviewData(): Promise<{
  users: AdminUser[] | null;
  services: AdminService[] | null;
}> {
  const apiBaseUrl = process.env.API_BASE_URL;
  const cookie = (await headers()).get("cookie");
  if (!apiBaseUrl || !cookie) return { users: null, services: null };

  try {
    const tokenResponse = await fetch(new URL("/api/access-token", apiBaseUrl), {
      method: "POST",
      headers: { cookie },
      cache: "no-store",
    });
    if (!tokenResponse.ok) return { users: null, services: null };
    const tokenData: { accessToken?: string } = await tokenResponse.json();
    if (!tokenData.accessToken) return { users: null, services: null };

    const servicesUrl = new URL("/api/admin/services", apiBaseUrl);
    servicesUrl.searchParams.set("status", "all");
    const requestOptions = {
      headers: { authorization: `Bearer ${tokenData.accessToken}` },
      cache: "no-store" as const,
    };
    const [usersResponse, servicesResponse] = await Promise.all([
      fetch(new URL("/api/admin/users", apiBaseUrl), requestOptions),
      fetch(servicesUrl, requestOptions),
    ]);
    const [usersData, servicesData]: unknown[] = await Promise.all([
      usersResponse.ok ? usersResponse.json() : null,
      servicesResponse.ok ? servicesResponse.json() : null,
    ]);
    return {
      users: Array.isArray(usersData) ? usersData as AdminUser[] : null,
      services: Array.isArray(servicesData) ? servicesData as AdminService[] : null,
    };
  } catch {
    return { users: null, services: null };
  }
}

export default async function AdminDashboardPage() {
  const session = await getAuthSession();
  if (!session) redirect("/sign-in");
  if (dashboardPathForRole(session.user.role) !== "/dashboard/admin") {
    redirect(dashboardPathForRole(session.user.role));
  }

  return <AdminOverview {...await getAdminOverviewData()} />;
}

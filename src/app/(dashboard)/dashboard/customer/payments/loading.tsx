import { DashboardListLoading } from "@/components/ui/loading-skeletons";

export default function Loading() {
  return <DashboardListLoading label="Loading payment history" columns={5} />;
}

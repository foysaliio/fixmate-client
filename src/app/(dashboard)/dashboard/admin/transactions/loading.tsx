import { DashboardListLoading } from "@/components/ui/loading-skeletons";

export default function Loading() {
  return <DashboardListLoading label="Loading transactions" columns={6} summaryCard />;
}

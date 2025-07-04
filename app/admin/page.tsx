import { DashboardLayout } from "@/components/admin/layout/dashboard-layout"
import { DashboardOverview } from "@/components/admin/layout/dashboard-overview"

export default function Home() {
  return (
    <DashboardLayout>
      <DashboardOverview />
    </DashboardLayout>
  )
}

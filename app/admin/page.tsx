import { DashboardLayout } from "@/components/admin/dashboard-layout"
import { DashboardOverview } from "@/components/admin/dashboard-overview"

export default function Home() {
  return (
    <DashboardLayout>
      <DashboardOverview />
    </DashboardLayout>
  )
}

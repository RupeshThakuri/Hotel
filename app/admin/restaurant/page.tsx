import { DashboardLayout } from "@/components/admin/dashboard-layout"
import { RestaurantManagement } from "@/components/admin/restaurant-management"


export default function RestaurantPage() {
  return (
    <DashboardLayout>
      <RestaurantManagement />
    </DashboardLayout>
  )
}

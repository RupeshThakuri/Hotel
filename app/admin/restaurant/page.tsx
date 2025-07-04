import { DashboardLayout } from "@/components/admin/layout/dashboard-layout"
import { RestaurantManagement } from "@/components/admin/resturant/restaurant-management"


export default function RestaurantPage() {
  return (
    <DashboardLayout>
      <RestaurantManagement />
    </DashboardLayout>
  )
}

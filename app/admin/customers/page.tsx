import { DashboardLayout } from "@/components/admin/dashboard-layout"
import { CustomerManagement } from "@/components/admin/customer-management"

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <CustomerManagement />
    </DashboardLayout>
  )
}

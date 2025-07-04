import { DashboardLayout } from "@/components/admin/layout/dashboard-layout"
import { CustomerManagement } from "@/components/admin/customer/customer-management"

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <CustomerManagement customerId={0}/>
    </DashboardLayout>
  )
}

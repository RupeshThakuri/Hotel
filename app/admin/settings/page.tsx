import { DashboardLayout } from "@/components/admin/layout/dashboard-layout"
import { RoleManagement } from "@/components/admin/employee/role-management"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <RoleManagement />
    </DashboardLayout>
  )
}

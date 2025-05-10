import { DashboardLayout } from "@/components/admin/dashboard-layout"
import { RoleManagement } from "@/components/admin/role-management"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <RoleManagement />
    </DashboardLayout>
  )
}

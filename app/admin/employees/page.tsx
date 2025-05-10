import { DashboardLayout } from '@/components/admin/dashboard-layout'
import { EmployeeManagement } from '@/components/admin/employee-management'

export default function EmployeesPage() {
  return (
    <DashboardLayout>
      <EmployeeManagement />
    </DashboardLayout>
  )
}

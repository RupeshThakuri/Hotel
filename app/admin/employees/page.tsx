import { DashboardLayout } from '@/components/admin/layout/dashboard-layout'
import { EmployeeManagement } from '@/components/admin/employee/employee-management'

export default function EmployeesPage() {
  return (
    <DashboardLayout>
      <EmployeeManagement />
    </DashboardLayout>
  )
}

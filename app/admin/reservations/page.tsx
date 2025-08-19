import { DashboardLayout } from '@/components/admin/layout/dashboard-layout'
import ReservationManagementPage from '@/components/admin/reservation/reservation_landingPage'



export default function EmployeesPage() {
  return (
    <DashboardLayout>
      <ReservationManagementPage />
    </DashboardLayout>
  )
}

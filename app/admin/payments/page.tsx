import { DashboardLayout } from '@/components/admin/layout/dashboard-layout'
import { PaymentProcessing } from '@/components/admin/room/payment-processing'

export default function PaymentsPage() {
  return (
    <DashboardLayout>
      <PaymentProcessing />
    </DashboardLayout>
  )
}

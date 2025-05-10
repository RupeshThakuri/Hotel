import { DashboardLayout } from '@/components/admin/dashboard-layout'
import { PaymentProcessing } from '@/components/admin/payment-processing'

export default function PaymentsPage() {
  return (
    <DashboardLayout>
      <PaymentProcessing />
    </DashboardLayout>
  )
}

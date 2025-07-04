import { DashboardLayout } from "@/components/admin/layout/dashboard-layout"
import { TransactionHistory } from "@/components/admin/transaction/transaction-history"

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <TransactionHistory />
    </DashboardLayout>
  )
}

import { DashboardLayout } from "@/components/admin/dashboard-layout"
import { TransactionHistory } from "@/components/admin/transaction-history"

export default function TransactionsPage() {
  return (
    <DashboardLayout>
      <TransactionHistory />
    </DashboardLayout>
  )
}

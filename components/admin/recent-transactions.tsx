import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function RecentTransactions() {
  const transactions = [
    {
      id: "T12345",
      name: "John Smith",
      room: "301",
      amount: "$245.50",
      status: "completed",
      date: "2 hours ago",
      type: "Room Service",
    },
    {
      id: "T12346",
      name: "Sarah Johnson",
      room: "205",
      amount: "$120.00",
      status: "processing",
      date: "5 hours ago",
      type: "Restaurant",
    },
    {
      id: "T12347",
      name: "Michael Brown",
      room: "512",
      amount: "$1,250.00",
      status: "completed",
      date: "Yesterday",
      type: "Room Charge",
    },
    {
      id: "T12348",
      name: "Emma Wilson",
      room: "418",
      amount: "$85.75",
      status: "completed",
      date: "Yesterday",
      type: "Spa Services",
    },
    {
      id: "T12349",
      name: "David Lee",
      room: "107",
      amount: "$350.00",
      status: "failed",
      date: "2 days ago",
      type: "Restaurant",
    },
  ]

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="flex items-center justify-between space-x-4">
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src={`/placeholder.svg?height=40&width=40`} alt={transaction.name} />
              <AvatarFallback>
                {transaction.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium leading-none">{transaction.name}</p>
              <p className="text-sm text-muted-foreground">
                Room {transaction.room} • {transaction.type}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">{transaction.amount}</p>
            <Badge
              variant={
                transaction.status === "completed"
                  ? "default"
                  : transaction.status === "processing"
                    ? "outline"
                    : "destructive"
              }
            >
              {transaction.status}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  )
}

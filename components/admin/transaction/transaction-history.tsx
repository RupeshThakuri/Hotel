"use client"

import { useEffect, useState } from "react"
import { Calendar, Download, Search, ArrowUp, ArrowDown, TestTube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ApiService } from "@/components/api/apiService"
import { Transaction } from "@/types/index"

type SortField = "payment_date" | "customer_name" | "total_amount" | "amount_paid" | "due_left"
type SortDirection = "asc" | "desc"

export function TransactionHistory() {
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [date, setDate] = useState<Date | null>(null)
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [usingMockData, setUsingMockData] = useState(false)

    const [sortField, setSortField] = useState<SortField>("payment_date")
    const [sortDirection, setSortDirection] = useState<SortDirection>("desc")

    const fetchTransactions = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await ApiService.getData("payments");
            if (response && Array.isArray(response)) {
                setTransactions(
                    response.map((item: any) => ({
                        id: item.id.toString(),
                        payment_date: item.payment_date,
                        full_name: item.customer?.full_name || "N/A",
                        room_number: item.room?.room_number?.toString() || "N/A",
                        total_amount: Number(item.total_amount) || 0,
                        amount_paid: Number(item.amount_paid) || 0,
                        due_left: Number(item.due_left) || 0,
                        payment_status: item.payment_status || "pending",
                    }))
                );
                setUsingMockData(false);
            } else {
                console.warn("Unexpected API response format");
                setTransactions([]);
            }
        } catch (err) {
            console.error("Error fetching transactions:", err);
            setError(err instanceof Error ? err.message : "Unknown error occurred");
            setTransactions([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions()
    }, [])

    const filteredAndSortedTransactions = transactions
        .filter((transaction) => {
            const customerName = transaction?.full_name || ""
            const roomNumber = transaction?.room_number || ""
            const bookingId = transaction?.toString() || ""

            const matchesSearch =
                bookingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                roomNumber.toLowerCase().includes(searchQuery.toLowerCase())

            const matchesStatus =
                statusFilter === "all" ||
                transaction.payment_status?.toLowerCase() === statusFilter.toLowerCase() ||
                (statusFilter === "completed" && transaction.payment_status?.toLowerCase() === "active") ||
                (statusFilter === "pending" && transaction.payment_status?.toLowerCase() === "inactive")

            const matchesDate = !date || new Date(transaction.payment_date).toDateString() === date.toDateString()

            return matchesSearch && matchesStatus && matchesDate
        })
        .sort((a, b) => {
            let aValue: any
            let bValue: any

            switch (sortField) {
                case "customer_name":
                    aValue = a?.full_name || ""
                    bValue = b?.full_name || ""
                    break
                case "payment_date":
                    aValue = new Date(a.payment_date).getTime()
                    bValue = new Date(b.payment_date).getTime()
                    break
                default:
                    aValue = a[sortField as keyof Transaction]
                    bValue = b[sortField as keyof Transaction]
            }

            if (typeof aValue === "string") {
                aValue = aValue.toLowerCase()
                bValue = bValue.toLowerCase()
            }

            if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
            if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
            return 0
        })

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc")
        } else {
            setSortField(field)
            setSortDirection("asc")
        }
    }

    const getStatusBadge = (status: string) => {
        const normalizedStatus = status?.toLowerCase() || ""
        switch (normalizedStatus) {
            case "active":
            case "completed":
            case "paid":
            case "success":
                return <Badge className="bg-green-500 text-white">Completed</Badge>
            case "inactive":
            case "pending":
                return <Badge className="bg-red-500 text-white">Due</Badge>
            case "failed":
            case "error":
                return <Badge variant="destructive">Failed</Badge>
            case "partial":
                return <Badge className="bg-yellow-500 text-white">Pending</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    const handleExport = () => {
        const csvContent = [
            ["ID", "Date", "Customer", "Room", "Total", "Paid", "Due", "Status"],
            ...filteredAndSortedTransactions.map((t) => [
                t.payment_date,
                new Date(t.payment_date).toLocaleDateString(),
                t?.full_name || "N/A",
                t?.room_number || "N/A",
                t.total_amount.toFixed(2),
                t.amount_paid.toFixed(2),
                t.due_left.toFixed(2),
                t.payment_status || "N/A",
            ]),
        ]
            .map((row) => row.join(","))
            .join("\n")

        const blob = new Blob([csvContent], { type: "text/csv" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `transactions-${new Date().toISOString().split("T")[0]}.csv`
        a.click()
        window.URL.revokeObjectURL(url)
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                    <p>Loading transactions...</p>
                </div>
            </div>
        )
    }


    return (
        <div className="flex flex-col gap-6">
            {usingMockData && (
                <Alert className="border-yellow-200 bg-yellow-50">
                    <TestTube className="h-4 w-4" />
                    <AlertDescription>
                        <strong>Development Mode:</strong> Currently using mock data. Set up your API connection to see real data.
                    </AlertDescription>
                </Alert>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                        placeholder="Search by ID, name, or room number..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="pending">Due</SelectItem>
                        <SelectItem value="remain">Others</SelectItem>
                    </SelectContent>
                </Select>

                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full sm:w-[180px] bg-transparent">
                            <Calendar className="mr-2 h-4 w-4" />
                            {date ? date.toLocaleDateString() : "Filter by date"}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <CalendarComponent
                            mode="single"
                            selected={date || undefined}
                            onSelect={(selectedDate) => setDate(selectedDate || null)}
                            initialFocus
                        />
                        {date && (
                            <div className="p-3 border-t">
                                <Button variant="outline" size="sm" onClick={() => setDate(null)} className="w-full">
                                    Clear Date Filter
                                </Button>
                            </div>
                        )}
                    </PopoverContent>
                </Popover>

                <Button onClick={handleExport} variant="outline" className="w-full sm:w-auto bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            <Card>
                <CardHeader className="p-4">
                    <CardTitle className="flex items-center gap-2">
                        Transaction History
                        {usingMockData && (
                            <Badge variant="outline" className="text-xs">
                                Mock Data
                            </Badge>
                        )}
                    </CardTitle>
                    <CardDescription>
                        {filteredAndSortedTransactions.length} of {transactions.length} transactions
                        {searchQuery && ` matching "${searchQuery}"`}
                        {statusFilter !== "all" && ` with status "${statusFilter}"`}
                        {date && ` on ${date.toLocaleDateString()}`}
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleSort("payment_date")}
                                            className="h-auto p-0 font-semibold"
                                        >
                                            Date
                                            {sortField === "payment_date" &&
                                                (sortDirection === "asc" ? (
                                                    <ArrowUp className="ml-1 h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="ml-1 h-3 w-3" />
                                                ))}
                                        </Button>
                                    </TableHead>
                                    <TableHead>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleSort("customer_name")}
                                            className="h-auto p-0 font-semibold"
                                        >
                                            Customer
                                            {sortField === "customer_name" &&
                                                (sortDirection === "asc" ? (
                                                    <ArrowUp className="ml-1 h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="ml-1 h-3 w-3" />
                                                ))}
                                        </Button>
                                    </TableHead>
                                    <TableHead>Room</TableHead>
                                    <TableHead>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleSort("total_amount")}
                                            className="h-auto p-0 font-semibold"
                                        >
                                            Total
                                            {sortField === "total_amount" &&
                                                (sortDirection === "asc" ? (
                                                    <ArrowUp className="ml-1 h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="ml-1 h-3 w-3" />
                                                ))}
                                        </Button>
                                    </TableHead>
                                    <TableHead>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleSort("amount_paid")}
                                            className="h-auto p-0 font-semibold"
                                        >
                                            Paid
                                            {sortField === "amount_paid" &&
                                                (sortDirection === "asc" ? (
                                                    <ArrowUp className="ml-1 h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="ml-1 h-3 w-3" />
                                                ))}
                                        </Button>
                                    </TableHead>
                                    <TableHead>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleSort("due_left")}
                                            className="h-auto p-0 font-semibold"
                                        >
                                            Due
                                            {sortField === "due_left" &&
                                                (sortDirection === "asc" ? (
                                                    <ArrowUp className="ml-1 h-3 w-3" />
                                                ) : (
                                                    <ArrowDown className="ml-1 h-3 w-3" />
                                                ))}
                                        </Button>
                                    </TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredAndSortedTransactions.length > 0 ? (
                                    filteredAndSortedTransactions.map((transaction) => (
                                        <TableRow key={transaction.id} className="hover:bg-muted/50">
                                            <TableCell className="font-medium">TXA-{transaction.id}</TableCell>
                                            <TableCell>{new Date(transaction.payment_date).toLocaleDateString()}</TableCell>
                                            <TableCell className="font-medium">{transaction.full_name || "N/A"}</TableCell>
                                            <TableCell>{transaction.room_number || "N/A"}</TableCell>
                                            <TableCell className="font-mono">Rs.{transaction.total_amount.toFixed(2)}</TableCell>
                                            <TableCell className="font-mono">Rs.{transaction.amount_paid.toFixed(2)}</TableCell>
                                            <TableCell className="font-mono">Rs.{transaction.due_left.toFixed(2)}</TableCell>
                                            <TableCell>{getStatusBadge(transaction.payment_status)}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center py-8">
                                            <div className="text-muted-foreground">
                                                {transactions.length === 0
                                                    ? "No transactions found"
                                                    : "No transactions match your current filters"}
                                            </div>
                                            {(searchQuery || statusFilter !== "all" || date) && (
                                                <Button
                                                    variant="link"
                                                    onClick={() => {
                                                        setSearchQuery("")
                                                        setStatusFilter("all")
                                                        setDate(null)
                                                    }}
                                                    className="mt-2"
                                                >
                                                    Clear all filters
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

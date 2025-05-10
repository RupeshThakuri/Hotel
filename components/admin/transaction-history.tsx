"use client"

import { useState } from "react"
import { Calendar, Download, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function TransactionHistory() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [date, setDate] = useState(null)

  const transactions = [
    {
      id: "TRX-001",
      date: "2023-05-10",
      customer: "John Smith",
      room: "301",
      amount: "$245.50",
      type: "Room Service",
      status: "completed",
      items: "Dinner, Wine, Dessert",
    },
    {
      id: "TRX-002",
      date: "2023-05-10",
      customer: "Sarah Johnson",
      room: "205",
      amount: "$120.00",
      type: "Restaurant",
      status: "processing",
      items: "Lunch for two",
    },
    {
      id: "TRX-003",
      date: "2023-05-09",
      customer: "Michael Brown",
      room: "512",
      amount: "$1,250.00",
      type: "Room Charge",
      status: "completed",
      items: "3 nights - Deluxe Suite",
    },
    {
      id: "TRX-004",
      date: "2023-05-09",
      customer: "Emma Wilson",
      room: "418",
      amount: "$85.75",
      type: "Spa Services",
      status: "completed",
      items: "Massage, Facial",
    },
    {
      id: "TRX-005",
      date: "2023-05-08",
      customer: "David Lee",
      room: "107",
      amount: "$350.00",
      type: "Restaurant",
      status: "failed",
      items: "Dinner party of 4",
    },
    {
      id: "TRX-006",
      date: "2023-05-08",
      customer: "Jennifer Garcia",
      room: "220",
      amount: "$75.00",
      type: "Room Service",
      status: "completed",
      items: "Breakfast, Newspaper",
    },
    {
      id: "TRX-007",
      date: "2023-05-07",
      customer: "Robert Martinez",
      room: "315",
      amount: "$180.00",
      type: "Spa Services",
      status: "completed",
      items: "Couples Massage",
    },
    {
      id: "TRX-008",
      date: "2023-05-07",
      customer: "Lisa Anderson",
      room: "401",
      amount: "$950.00",
      type: "Room Charge",
      status: "completed",
      items: "2 nights - Presidential Suite",
    },
    {
      id: "TRX-009",
      date: "2023-05-06",
      customer: "James Wilson",
      room: "210",
      amount: "$65.00",
      type: "Restaurant",
      status: "completed",
      items: "Breakfast Buffet",
    },
    {
      id: "TRX-010",
      date: "2023-05-06",
      customer: "Patricia Moore",
      room: "118",
      amount: "$225.00",
      type: "Room Service",
      status: "refunded",
      items: "Dinner, Champagne",
    },
  ]

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.room.includes(searchQuery)

    const matchesType = typeFilter === "all" || transaction.type === typeFilter
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter
    const matchesDate = !date || transaction.date === date.toISOString().split("T")[0]

    return matchesSearch && matchesType && matchesStatus && matchesDate
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">Completed</Badge>
      case "processing":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            Processing
          </Badge>
        )
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "refunded":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-500">
            Refunded
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  const transactionTypes = ["Room Service", "Restaurant", "Room Charge", "Spa Services"]
  const statuses = ["completed", "processing", "failed", "refunded"]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transaction History</h1>
        <p className="text-muted-foreground">View and manage all financial transactions</p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search transactions..."
              className="pl-8 w-full md:w-[300px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Transaction Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {transactionTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full md:w-auto">
                <Calendar className="mr-2 h-4 w-4" />
                {date ? date.toLocaleDateString() : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent mode="single" selected={date} onSelect={setDate} initialFocus />
            </PopoverContent>
          </Popover>

          {(searchQuery || typeFilter !== "all" || statusFilter !== "all" || date) && (
            <Button
              variant="ghost"
              onClick={() => {
                setSearchQuery("")
                setTypeFilter("all")
                setStatusFilter("all")
                setDate(null)
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>

        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      <Card>
        <CardHeader className="p-4">
          <CardTitle>All Transactions</CardTitle>
          <CardDescription>
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead className="hidden md:table-cell">Type</TableHead>
                <TableHead className="hidden md:table-cell">Items</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.id}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>{transaction.customer}</TableCell>
                  <TableCell>{transaction.room}</TableCell>
                  <TableCell>{transaction.amount}</TableCell>
                  <TableCell className="hidden md:table-cell">{transaction.type}</TableCell>
                  <TableCell className="hidden md:table-cell">{transaction.items}</TableCell>
                  <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}

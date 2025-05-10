"use client"

import { useState, useEffect } from "react"
import { format, formatDistanceToNow, parseISO, subMonths } from "date-fns"
import { Download, MoreHorizontal, Search, SlidersHorizontal, Trash, UserPlus, Undo, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import type { Customer } from "@/types"

export function CustomerManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"active" | "deleted">("active")
  const [sortBy, setSortBy] = useState("name")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  // Mock customer data - would be replaced with API calls
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: "c001",
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "(123) 456-7890",
      address: "123 Main St",
      city: "New York",
      country: "USA",
      postalCode: "10001",
      vip: true,
      totalStays: 15,
      totalSpent: 8500,
      lastVisit: "2023-04-15",
      notes: "Prefers rooms with city view",
      createdAt: "2020-03-15",
      updatedAt: "2023-04-15",
      deletedAt: null,
    },
    {
      id: "c002",
      name: "Sarah Johnson",
      email: "sarah.johnson@example.com",
      phone: "(234) 567-8901",
      address: "456 Park Ave",
      city: "Chicago",
      country: "USA",
      postalCode: "60601",
      vip: false,
      totalStays: 3,
      totalSpent: 1200,
      lastVisit: "2023-05-22",
      notes: "",
      createdAt: "2022-01-10",
      updatedAt: "2023-05-22",
      deletedAt: null,
    },
    {
      id: "c003",
      name: "Michael Brown",
      email: "michael.brown@example.com",
      phone: "(345) 678-9012",
      address: "789 Oak St",
      city: "Los Angeles",
      country: "USA",
      postalCode: "90001",
      vip: true,
      totalStays: 8,
      totalSpent: 4200,
      lastVisit: "2023-03-05",
      notes: "Allergic to nuts",
      createdAt: "2021-06-20",
      updatedAt: "2023-03-05",
      deletedAt: null,
    },
    {
      id: "c004",
      name: "Emma Wilson",
      email: "emma.wilson@example.com",
      phone: "(456) 789-0123",
      address: "321 Pine St",
      city: "Seattle",
      country: "USA",
      postalCode: "98101",
      vip: false,
      totalStays: 2,
      totalSpent: 950,
      lastVisit: "2023-06-10",
      notes: "First stay was for honeymoon",
      createdAt: "2022-12-05",
      updatedAt: "2023-06-10",
      deletedAt: "2023-07-01",
    },
    {
      id: "c005",
      name: "David Lee",
      email: "david.lee@example.com",
      phone: "(567) 890-1234",
      address: "654 Maple Ave",
      city: "San Francisco",
      country: "USA",
      postalCode: "94101",
      vip: false,
      totalStays: 1,
      totalSpent: 450,
      lastVisit: "2023-02-18",
      notes: "",
      createdAt: "2023-02-15",
      updatedAt: "2023-02-18",
      deletedAt: "2023-06-20",
    },
    {
      id: "c006",
      name: "Linda Martinez",
      email: "linda.martinez@example.com",
      phone: "(678) 901-2345",
      address: "987 Cedar Rd",
      city: "Miami",
      country: "USA",
      postalCode: "33101",
      vip: true,
      totalStays: 12,
      totalSpent: 7800,
      lastVisit: "2023-05-05",
      notes: "Prefers suite accommodation",
      createdAt: "2020-08-10",
      updatedAt: "2023-05-05",
      deletedAt: null,
    },
  ])

  // Auto-clear deleted customers after one month
  useEffect(() => {
    // Only for demo purposes - in production, this would be a server-side task
    const now = new Date()
    const oneMonthAgo = subMonths(now, 1)

    // Filter out customers deleted more than a month ago
    const updatedCustomers = customers.filter((customer) => {
      if (!customer.deletedAt) return true
      const deletedDate = parseISO(customer.deletedAt)
      return deletedDate > oneMonthAgo
    })

    if (updatedCustomers.length !== customers.length) {
      setCustomers(updatedCustomers)
    }
  }, [customers])

  // Helper function to soft delete a customer
  const softDeleteCustomer = (id: string) => {
    setCustomers(
      customers.map((customer) =>
        customer.id === id ? { ...customer, deletedAt: new Date().toISOString() } : customer,
      ),
    )
  }

  // Helper function to restore a deleted customer
  const restoreCustomer = (id: string) => {
    setCustomers(customers.map((customer) => (customer.id === id ? { ...customer, deletedAt: null } : customer)))
  }

  // Filter customers based on active/deleted status
  const filteredCustomers = customers.filter((customer) => {
    const isDeleted = customer.deletedAt !== null
    if (viewMode === "active" && isDeleted) return false
    if (viewMode === "deleted" && !isDeleted) return false

    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery)

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "vip" && customer.vip) ||
      (statusFilter === "regular" && !customer.vip)

    return matchesSearch && matchesStatus
  })

  // Sort customers based on selected sort field and order
  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    let valueA: any
    let valueB: any

    switch (sortBy) {
      case "name":
        valueA = a.name
        valueB = b.name
        break
      case "lastVisit":
        valueA = a.lastVisit
        valueB = b.lastVisit
        break
      case "totalStays":
        valueA = a.totalStays
        valueB = b.totalStays
        break
      case "totalSpent":
        valueA = a.totalSpent
        valueB = b.totalSpent
        break
      default:
        valueA = a.name
        valueB = b.name
    }

    if (sortOrder === "asc") {
      return valueA > valueB ? 1 : -1
    } else {
      return valueA < valueB ? 1 : -1
    }
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Management</h1>
          <p className="text-muted-foreground">Manage hotel guests and their information</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>
                Enter the details for the new customer. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-name">Full Name</Label>
                  <Input id="customer-name" placeholder="John Smith" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-email">Email</Label>
                  <Input id="customer-email" type="email" placeholder="john.smith@example.com" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-phone">Phone</Label>
                  <Input id="customer-phone" placeholder="(123) 456-7890" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-status">Status</Label>
                  <div className="flex items-center space-x-2">
                    <Switch id="customer-vip" />
                    <Label htmlFor="customer-vip">VIP Customer</Label>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-address">Address</Label>
                <Input id="customer-address" placeholder="123 Main St" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-city">City</Label>
                  <Input id="customer-city" placeholder="New York" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-country">Country</Label>
                  <Input id="customer-country" placeholder="USA" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-postal">Postal Code</Label>
                  <Input id="customer-postal" placeholder="10001" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-notes">Notes</Label>
                <Textarea
                  id="customer-notes"
                  placeholder="Any special preferences or information about this customer"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Customer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Tabs defaultValue="customers" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <TabsList>
              <TabsTrigger value="customers" onClick={() => setViewMode("active")}>
                Customers
              </TabsTrigger>
              <TabsTrigger value="recycle-bin" onClick={() => setViewMode("deleted")}>
                Recycle Bin
              </TabsTrigger>
            </TabsList>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 md:flex-none">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search customers..."
                  className="pl-8 w-full md:w-[300px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Customers</SelectItem>
                  <SelectItem value="vip">VIP</SelectItem>
                  <SelectItem value="regular">Regular</SelectItem>
                </SelectContent>
              </Select>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[200px]">
                  <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="p-2">
                    <Label htmlFor="sort-by" className="text-xs">
                      Sort By
                    </Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger id="sort-by">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="name">Name</SelectItem>
                        <SelectItem value="lastVisit">Last Visit</SelectItem>
                        <SelectItem value="totalStays">Total Stays</SelectItem>
                        <SelectItem value="totalSpent">Total Spent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="p-2">
                    <Label htmlFor="sort-order" className="text-xs">
                      Order
                    </Label>
                    <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as "asc" | "desc")}>
                      <SelectTrigger id="sort-order">
                        <SelectValue placeholder="Sort order" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asc">Ascending</SelectItem>
                        <SelectItem value="desc">Descending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>

          <TabsContent value="customers" className="mt-4">
            <Card>
              <CardHeader className="p-4">
                <CardTitle>All Customers</CardTitle>
                <CardDescription>
                  Showing {filteredCustomers.length} of {customers.filter((c) => c.deletedAt === null).length} customers
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead className="hidden md:table-cell">Location</TableHead>
                      <TableHead className="hidden md:table-cell">Last Visit</TableHead>
                      <TableHead className="hidden md:table-cell">Total Stays</TableHead>
                      <TableHead>Total Spent</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedCustomers.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={`/placeholder.svg?height=40&width=40`} alt={customer.name} />
                              <AvatarFallback>
                                {customer.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{customer.name}</p>
                              {customer.vip && <Badge className="bg-amber-500">VIP</Badge>}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col text-sm">
                            <span>{customer.email}</span>
                            <span className="text-muted-foreground">{customer.phone}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {customer.city}, {customer.country}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {format(new Date(customer.lastVisit), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{customer.totalStays}</TableCell>
                        <TableCell>${customer.totalSpent.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>View Details</DropdownMenuItem>
                              <DropdownMenuItem>Edit Customer</DropdownMenuItem>
                              <DropdownMenuItem>Make Reservation</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => softDeleteCustomer(customer.id)}>
                                <Trash className="mr-2 h-4 w-4" />
                                <span>Delete Customer</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recycle-bin" className="mt-4">
            <Card>
              <CardHeader className="p-4">
                <CardTitle>Recycle Bin</CardTitle>
                <CardDescription>Deleted customers are automatically removed after 30 days</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead className="hidden md:table-cell">Deleted</TableHead>
                      <TableHead className="hidden md:table-cell">Auto Delete</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedCustomers.length > 0 ? (
                      sortedCustomers.map((customer) => (
                        <TableRow key={customer.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarImage src={`/placeholder.svg?height=40&width=40`} alt={customer.name} />
                                <AvatarFallback>
                                  {customer.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{customer.name}</p>
                                <p className="text-xs text-muted-foreground">{customer.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col text-sm">
                              <span>{customer.email}</span>
                              <span className="text-muted-foreground">{customer.phone}</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {customer.deletedAt &&
                              formatDistanceToNow(new Date(customer.deletedAt), { addSuffix: true })}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {customer.deletedAt && (
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>{format(addMonths(new Date(customer.deletedAt), 1), "MMM d, yyyy")}</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button variant="outline" size="sm" onClick={() => restoreCustomer(customer.id)}>
                                <Undo className="mr-2 h-4 w-4" />
                                Restore
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-8">
                          <p className="text-muted-foreground">No deleted customers found</p>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function addMonths(date: Date, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

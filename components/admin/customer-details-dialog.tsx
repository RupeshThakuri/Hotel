"use client"

import { useEffect, useState } from "react"
import { BookOpen, CreditCard, Edit, History, Mail, MapPin, Phone, ThumbsUp } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import type { Customer } from "@/types"

interface CustomerDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  customerId: string | null
}

export function CustomerDetailsDialog({ open, onOpenChange, customerId }: CustomerDetailsDialogProps) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (open && customerId) {
      setIsLoading(true)
      // This would be an API call in a real application
      setTimeout(() => {
        // Mock customer data - would be fetched from API
        const mockCustomer: Customer = {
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
          notes: "Prefers rooms with city view. Allergic to feather pillows. Requests extra towels.",
          createdAt: "2020-03-15",
          updatedAt: "2023-04-15",
          deletedAt: null,
        }
        setCustomer(mockCustomer)
        setIsLoading(false)
      }, 500)
    } else {
      setCustomer(null)
    }
  }, [open, customerId])

  // Mock booking history data
  const bookings = [
    {
      id: "b001",
      roomNumber: "301",
      roomType: "Suite",
      checkIn: "2023-01-10",
      checkOut: "2023-01-15",
      nights: 5,
      total: 2250,
      status: "completed",
    },
    {
      id: "b002",
      roomNumber: "205",
      roomType: "Deluxe",
      checkIn: "2022-09-22",
      checkOut: "2022-09-25",
      nights: 3,
      total: 750,
      status: "completed",
    },
    {
      id: "b003",
      roomNumber: "402",
      roomType: "Presidential",
      checkIn: "2022-05-15",
      checkOut: "2022-05-20",
      nights: 5,
      total: 6000,
      status: "completed",
    },
  ]

  // Mock payment methods
  const paymentMethods = [
    {
      id: "pm001",
      type: "Credit Card",
      last4: "4242",
      expiry: "05/25",
      name: "John Smith",
      isDefault: true,
    },
    {
      id: "pm002",
      type: "Credit Card",
      last4: "1234",
      expiry: "11/24",
      name: "John Smith",
      isDefault: false,
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Customer Details</DialogTitle>
          <DialogDescription>View detailed information about this customer</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <p className="text-muted-foreground">Loading customer information...</p>
          </div>
        ) : customer ? (
          <div className="py-4">
            <div className="flex items-start gap-4 mb-6">
              <Avatar className="h-16 w-16">
                <AvatarImage src={`/placeholder.svg?height=80&width=80`} alt={customer.full_name} />
                <AvatarFallback>
                  {customer.full_name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold">{customer.name}</h3>
                  {customer.vip && <Badge className="bg-amber-500">VIP</Badge>} 
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{customer.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{customer.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {customer.address}, {customer.city}, {customer.country} {customer.postalCode}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-card p-4 rounded-lg border">
                <div className="text-sm text-muted-foreground">Total Stays</div>
                <div className="text-2xl font-bold">{customer.totalStays}</div>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <div className="text-sm text-muted-foreground">Total Spent</div>
                <div className="text-2xl font-bold">${customer.totalSpent.toLocaleString()}</div>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <div className="text-sm text-muted-foreground">Last Visit</div>
                <div className="text-xl font-bold">{new Date(customer.lastVisit).toLocaleDateString()}</div>
              </div>
            </div>

            <Tabs defaultValue="bookings">
              <TabsList className="mb-4">
                <TabsTrigger value="bookings">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Bookings
                </TabsTrigger>
                <TabsTrigger value="payments">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Payment Methods
                </TabsTrigger>
                <TabsTrigger value="preferences">
                  <ThumbsUp className="mr-2 h-4 w-4" />
                  Preferences
                </TabsTrigger>
                <TabsTrigger value="history">
                  <History className="mr-2 h-4 w-4" />
                  Activity
                </TabsTrigger>
              </TabsList>

              <TabsContent value="bookings">
                <div className="border rounded-md overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="text-sm font-medium text-left p-2">Room</th>
                        <th className="text-sm font-medium text-left p-2">Check In</th>
                        <th className="text-sm font-medium text-left p-2">Check Out</th>
                        <th className="text-sm font-medium text-left p-2">Nights</th>
                        <th className="text-sm font-medium text-right p-2">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="border-t">
                          <td className="p-2">
                            <div className="font-medium">Room {booking.roomNumber}</div>
                            <div className="text-xs text-muted-foreground">{booking.roomType}</div>
                          </td>
                          <td className="p-2">{new Date(booking.checkIn).toLocaleDateString()}</td>
                          <td className="p-2">{new Date(booking.checkOut).toLocaleDateString()}</td>
                          <td className="p-2">{booking.nights}</td>
                          <td className="p-2 text-right font-medium">Rs.{booking.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="flex justify-end mt-4">
                  <Button>New Booking</Button>
                </div>
              </TabsContent>

              <TabsContent value="payments">
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="border rounded-md p-4 flex justify-between items-center">
                      <div>
                        <div className="flex items-center">
                          <CreditCard className="h-5 w-5 mr-2" />
                          <span className="font-medium">
                            {method.type} ending in {method.last4}
                          </span>
                          {method.isDefault && (
                            <Badge variant="outline" className="ml-2">
                              Default
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          Expires {method.expiry} • {method.name}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    Add Payment Method
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="preferences">
                <div className="space-y-4">
                  <div className="border rounded-md p-4">
                    <h3 className="font-medium mb-2">Notes & Preferences</h3>
                    <p className="text-sm">{customer.notes || "No preferences recorded."}</p>
                  </div>
                  <div className="border rounded-md p-4">
                    <h3 className="font-medium mb-2">Room Preferences</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm">
                        <span className="font-medium">Preferred Room Type:</span> Suite
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Preferred View:</span> City
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Bed Type:</span> King
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Floor Preference:</span> High floor
                      </div>
                    </div>
                  </div>
                  <div className="border rounded-md p-4">
                    <h3 className="font-medium mb-2">Food & Dietary Preferences</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="text-sm">
                        <span className="font-medium">Dietary Restrictions:</span> None
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Meal Preferences:</span> None
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="history">
                <div className="border rounded-md p-4">
                  <h3 className="font-medium mb-2">Recent Activity</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-1 rounded-full bg-primary/20"></div>
                      <div>
                        <div className="text-sm font-medium">Checked out of Room 301</div>
                        <div className="text-xs text-muted-foreground">April 15, 2023 - 11:35 AM</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-1 rounded-full bg-primary/20"></div>
                      <div>
                        <div className="text-sm font-medium">Checked in to Room 301</div>
                        <div className="text-xs text-muted-foreground">April 10, 2023 - 2:15 PM</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-1 rounded-full bg-primary/20"></div>
                      <div>
                        <div className="text-sm font-medium">Made reservation for Room 301</div>
                        <div className="text-xs text-muted-foreground">March 20, 2023 - 10:45 AM</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-1 rounded-full bg-primary/20"></div>
                      <div>
                        <div className="text-sm font-medium">Checked out of Room 205</div>
                        <div className="text-xs text-muted-foreground">January 15, 2023 - 10:12 AM</div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        ) : (
          <div className="flex justify-center items-center min-h-[300px]">
            <p className="text-muted-foreground">Customer not found</p>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {customer && <Button>Make Reservation</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

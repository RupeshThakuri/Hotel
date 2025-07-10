"use client"

import React, { useState ,useEffect } from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Check,
  Clock,
  User,
  Maximize,
  BedDouble,
  Wrench,
  ShoppingCart,
  Calculator,
  CreditCard,
  Receipt,
  Save,
  Plus
} from "lucide-react"
import type { Room } from "@/types"
import ItemsManager from "./items-manager"
import { Employee, Customer } from "@/types"

interface RoomDetailsDialogProps {
  room: Room | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onCustomerDetailsClick?: (customerId: string) => void
}

export function RoomDetailsDialog({
  room,
  open,
  onOpenChange,
  onCustomerDetailsClick
}: RoomDetailsDialogProps) {
  const [activeTab, setActiveTab] = useState("details")
  const [showReceipt, setShowReceipt] = useState(false)
  const [items, setItems] = useState([
    { id: 1, name: "Room Service - Dinner", price: 85.0, quantity: 1 },
    { id: 2, name: "Premium Wi-Fi", price: 15.0, quantity: 1 },
  ])
  const [showAddCustomer, setShowAddCustomer] = useState(false)
  const [newCustomerName, setNewCustomerName] = useState("")
  const [checkIn, setCheckIn] = useState("");
  const [guests, setGuests] = useState("");
  const [employee, setEmployee] = useState("");
  const [customer, setCustomer] = useState("");
  const [employeeList, setEmployeeList] = useState<Employee[]>([]);
  const [customerList, setCustomerList] = useState<Customer[]>([]);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const [empRes, custRes] = await Promise.all([
        fetch("http://127.0.0.1:8000/api/employees"),
        fetch("http://127.0.0.1:8000/api/customers")
      ]);

      const employees = await empRes.json();
      const customers = await custRes.json();

      // ✅ Fix: use .data from the response
      if (Array.isArray(employees.data)) {
        setEmployeeList(employees.data);
      } else {
        console.error("Employees is not an array", employees);
      }

      if (Array.isArray(customers)) {
        setCustomerList(customers);
      } else {
        console.error("Customers is not an array", customers);
      }
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  fetchData();
}, []);




 

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500">Available</Badge>
      case "occupied":
        return <Badge className="bg-blue-500">Occupied</Badge>
      case "reserved":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-500">
            Reserved
          </Badge>
        )
      case "maintenance":
        return <Badge variant="destructive">Maintenance</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }


  const handleCheckout = () => {
    // Handle checkout logic here
    alert("Proceeding to checkout...")
  }



 





if (!room) {
  return null
}

  const handleBooking = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/bookings", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          room_id: room.id,
          check_in: checkIn,
          guests: guests,
          employee_id: employee,
          customer_id: customer,

        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Booking successful!");
      } else {
        alert("Booking failed: " + data.message);
      }
    } catch (error) {
      console.error("Error booking room:", error);
      alert("Something went wrong!");
    }
  };






  const handleAddCustomer = () => {
    if (newCustomerName.trim()) {
      // Here you would typically add the customer to your database
      console.log("Adding new customer:", newCustomerName)
      setNewCustomerName("")
      setShowAddCustomer(false)
    }
  }


  //payment
  const itemsFormat = [
    { id: 1, name: "Room Service - Dinner", price: 85.0, quantity: 1 },
    { id: 2, name: "Premium Wi-Fi", price: 15.0, quantity: 1 },
  ]

  if (!room) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Room {room.room_number} Details</span>
            {getStatusBadge(room.status)}
          </DialogTitle>
          <DialogDescription>
            {room.type} - Floor {room.floor}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Room Details</TabsTrigger>
            <TabsTrigger value="services">Services & Items</TabsTrigger>
            <TabsTrigger value="booking">Payment / Checkout</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="relative rounded-md overflow-hidden">
                  <img
                    src={room.image || "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"}
                    alt={`Room ${room.room_number}`}
                    className="w-full aspect-video object-cover"
                  />
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <h3 className="font-medium">Description</h3>
                    <p className="text-sm text-muted-foreground">
                      {room.description || "A comfortable and well-appointed room with modern amenities."}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-medium">Features & Amenities</h3>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {room.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm gap-2">
                          <Check className="h-4 w-4 text-green-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 rounded-md border">
                  <div className="text-2xl font-bold">
                    Rs.{room.price} <span className="text-sm font-normal text-muted-foreground">per night</span>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium">Room Type</h4>
                        <p className="text-sm">{room.type}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Status</h4>
                        <p className="text-sm capitalize">{room.status}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <h4 className="text-sm font-medium">Capacity</h4>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <p className="text-sm">{room.capacity} guests</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Size</h4>
                        <div className="flex items-center gap-2">
                          <Maximize className="h-4 w-4 text-muted-foreground" />
                          <p className="text-sm">{room.area} m²</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Bed</h4>
                        <div className="flex items-center gap-2">
                          <BedDouble className="h-4 w-4 text-muted-foreground" />
                          <p className="text-sm">{room.bed_type}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium">Last Cleaned</h4>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <p className="text-sm">{room.last_cleaned}</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Floor</h4>
                        <p className="text-sm">{room.floor}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Room Status Specific Content */}
                {room.status === "available" && (
                  <div className="space-y-4 border rounded-md p-4">
                    <h3 className="font-medium">Make a Booking</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="check-in">Check In</Label>
                        <Input
                          id="check-in"
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="guests">Guests</Label>
                        <Select value={guests} onValueChange={setGuests}>
                          <SelectTrigger id="guests">
                            <SelectValue placeholder="Select number of guests" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Guest</SelectItem>
                            <SelectItem value="2">2 Guests</SelectItem>
                            <SelectItem value="3">3 Guests</SelectItem>
                            <SelectItem value="4">4 Guests</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="employee">Employee</Label>
                        <Select value={employee} onValueChange={setEmployee}>
                          <SelectTrigger id="employee">
                            <SelectValue placeholder="Select employee" />
                          </SelectTrigger>
                          <SelectContent>
                            {employeeList.map((emp) => (
                              <SelectItem key={emp.id} value={emp.id}>
                                {emp.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="customer">Customer</Label>
                        <div className="flex gap-2">
                          <Select value={customer} onValueChange={setCustomer}>
                            <SelectTrigger id="customer" className="flex-1">
                              <SelectValue placeholder="Select customer" />
                            </SelectTrigger>
                            <SelectContent>
                              {customerList.map((cust) => (
                                <SelectItem key={cust.id} value={cust.id}>
                                  {cust.full_name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => setShowAddCustomer(true)}
                            className="bg-white text-gray-600 hover:bg-gray-50"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>

                    {showAddCustomer && (
                      <div className="space-y-2 p-3 border rounded-md bg-gray-50">
                        <Label htmlFor="new-customer">Add New Customer</Label>
                        <div className="flex gap-2">
                          <Input
                            id="new-customer"
                            placeholder="Enter customer name"
                            value={newCustomerName}
                            onChange={(e) => setNewCustomerName(e.target.value)}
                            className="flex-1"
                          />
                          <Button onClick={handleAddCustomer} size="sm">
                            Add
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setShowAddCustomer(false);
                              setNewCustomerName("");
                            }}
                            className="bg-white text-gray-600"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}



                    <Button className="w-full" onClick={handleBooking}>
                      Book Room
                    </Button>
                  </div>
                )}

                {room.status === "occupied" && (
                  <div className="space-y-4 border rounded-md p-4">
                    <h3 className="font-medium">Current Guest</h3>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg" alt="John Smith" />
                        <AvatarFallback>JS</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">John Smith</p>
                        <p className="text-sm text-muted-foreground">john.smith@example.com</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">Check In</p>
                        <p>May 8, 2023</p>
                      </div>
                      <div>
                        <p className="font-medium">Check Out</p>
                        <p>May 12, 2023</p>
                      </div>
                      <div>
                        <p className="font-medium">Nights</p>
                        <p>4</p>
                      </div>
                      <div>
                        <p className="font-medium">Total</p>
                        <p className="font-bold">Rs.{room.price * 4}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => onCustomerDetailsClick?.("c001")}
                      >
                        View Guest Details
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Extend Stay
                      </Button>
                    </div>
                  </div>
                )}

                {room.status === "maintenance" && (
                  <div className="space-y-4 border rounded-md p-4">
                    <h3 className="font-medium">Maintenance Details</h3>
                    <div className="flex items-center text-red-500 gap-2">
                      <Wrench className="h-5 w-5" />
                      <span>Room under maintenance</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Issue Description</p>
                      <p className="text-sm text-muted-foreground">
                        Plumbing issues in the bathroom. Expected to be fixed by May 15, 2023.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="maintenance-notes">Add Notes</Label>
                      <Textarea id="maintenance-notes" placeholder="Add maintenance updates" />
                    </div>
                    <Button>Update Maintenance Status</Button>
                  </div>
                )}

                {room.status === "reserved" && (
                  <div className="space-y-4 border rounded-md p-4">
                    <h3 className="font-medium">Reservation Details</h3>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg" alt="Sarah Johnson" />
                        <AvatarFallback>SJ</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">Sarah Johnson</p>
                        <p className="text-sm text-muted-foreground">sarah.johnson@example.com</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium">Check In</p>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>May 15, 2023</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">Check Out</p>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>May 20, 2023</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">Nights</p>
                        <p>5</p>
                      </div>
                      <div>
                        <p className="font-medium">Total</p>
                        <p className="font-bold">Rs.{room.price * 5}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => onCustomerDetailsClick?.("c002")}
                      >
                        View Guest Details
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Modify Reservation
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Room Services & Items</h3>
                  <p className="text-sm text-muted-foreground">
                    Add services and items for Room {room.room_number}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Manage Orders</span>
                </div>
              </div>

              <Separator />

              <div className="bg-gray-50 rounded-lg p-6">
                <ItemsManager />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="booking" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Payment / Checkout</h3>
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle>Payment Summary</CardTitle>
                  <CardDescription>Review and process payment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Subtotal</span>
                      <span>Rs{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Tax (8%)</span>
                      <span>Rs{tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between font-medium">
                      <span>Total</span>
                      <span>Rs{total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Payment Method</Label>
                    <RadioGroup defaultValue="card">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex items-center">
                          <CreditCard className="mr-2 h-4 w-4" />
                          Credit Card
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cash" id="cash" />
                        <Label htmlFor="cash">Cash</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="room" id="room" />
                        <Label htmlFor="room">Charge to Room</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" placeholder="Add any special instructions or notes" />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-2">
                  <div className="grid grid-cols-2 gap-2 w-full">
                    <Button variant="outline" onClick={() => setShowReceipt(true)}>
                      <Receipt className="mr-2 h-4 w-4" />
                      Preview Receipt
                    </Button>
                    <Button>
                      <Save className="mr-2 h-4 w-4" />
                      Process Payment
                    </Button>
                  </div>
                  <Button variant="ghost" className="w-full">
                    <Calculator className="mr-2 h-4 w-4" />
                    Calculate Split Bill
                  </Button>
                </CardFooter>
              </Card>
            </div>s
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex justify-between items-center">
          <div className="flex gap-2">
            {room.status !== "maintenance" && (
              <Button variant="outline" size="sm">
                <Wrench className="mr-2 h-4 w-4" />
                Schedule Maintenance
              </Button>
            )}
            {room.status === "maintenance" && (
              <Button variant="outline" size="sm">
                <Check className="mr-2 h-4 w-4" />
                Mark as Available
              </Button>
            )}
          </div>

          <div className="flex gap-2">
            {(room.status === "occupied" || room.status === "reserved") && (
              <Button onClick={handleCheckout} className="bg-green-600 hover:bg-green-700">
                <CreditCard className="mr-2 h-4 w-4" />
                Proceed to Checkout
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
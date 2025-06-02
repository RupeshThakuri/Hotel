"use client"

import { useState } from "react"
import { Calculator, CreditCard, Minus, Plus, Printer, Receipt, Save, Search, Trash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"

export function PaymentProcessing() {
  const [selectedRoom, setSelectedRoom] = useState("")
  const [items, setItems] = useState([
    { id: 1, name: "Room Service - Dinner", price: 85.0, quantity: 1 },
    { id: 2, name: "Premium Wi-Fi", price: 15.0, quantity: 1 },
  ])
  const [newItem, setNewItem] = useState({ name: "", price: "", quantity: "1" })
  const [showReceipt, setShowReceipt] = useState(false)

  const rooms = [
    { id: "101", guest: "John Smith", checkIn: "2023-05-08", checkOut: "2023-05-12", type: "Standard" },
    { id: "205", guest: "Sarah Johnson", checkIn: "2023-05-09", checkOut: "2023-05-14", type: "Deluxe" },
    { id: "301", guest: "Michael Brown", checkIn: "2023-05-07", checkOut: "2023-05-15", type: "Suite" },
    { id: "418", guest: "Emma Wilson", checkIn: "2023-05-10", checkOut: "2023-05-13", type: "Deluxe" },
  ]

  const menuItems = [
    { id: "food-1", name: "Continental Breakfast", price: 25.0, category: "Food" },
    { id: "food-2", name: "Lunch Special", price: 35.0, category: "Food" },
    { id: "food-3", name: "Dinner - Chef's Special", price: 55.0, category: "Food" },
    { id: "food-4", name: "Gourmet Dessert", price: 18.0, category: "Food" },
    { id: "drink-1", name: "House Wine (Bottle)", price: 45.0, category: "Beverage" },
    { id: "drink-2", name: "Premium Cocktail", price: 15.0, category: "Beverage" },
    { id: "service-1", name: "Laundry Service", price: 30.0, category: "Service" },
    { id: "service-2", name: "Premium Wi-Fi", price: 15.0, category: "Service" },
    { id: "service-3", name: "Spa Treatment", price: 120.0, category: "Service" },
  ]

  const addItem = () => {
    if (newItem.name && newItem.price && newItem.quantity) {
      setItems([
        ...items,
        {
          id: items.length + 1,
          name: newItem.name,
          price: Number.parseFloat(newItem.price),
          quantity: Number.parseInt(newItem.quantity),
        },
      ])
      setNewItem({ name: "", price: "", quantity: "1" })
    }
  }

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return
    setItems(items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + tax

  const selectedRoomData = rooms.find((room) => room.id === selectedRoom)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Payment Processing</h1>
        <p className="text-muted-foreground">Process payments and generate receipts</p>
      </div>

      <Tabs defaultValue="new" className="space-y-4">
        <TabsList>
          <TabsTrigger value="new">New Payment</TabsTrigger>
          <TabsTrigger value="history">Payment History</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Room Information</CardTitle>
                <CardDescription>Select a room to process payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input type="search" placeholder="Search rooms..." className="pl-8" />
                    </div>
                    <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select room" />
                      </SelectTrigger>
                      <SelectContent>
                        {rooms.map((room) => (
                          <SelectItem key={room.id} value={room.id}>
                            Room {room.id} - {room.guest}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedRoomData && (
                  <div className="rounded-md border p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium">Guest</p>
                        <p className="text-sm">{selectedRoomData.guest}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Room</p>
                        <p className="text-sm">
                          {selectedRoomData.id} ({selectedRoomData.type})
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Check In</p>
                        <p className="text-sm">{selectedRoomData.checkIn}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Check Out</p>
                        <p className="text-sm">{selectedRoomData.checkOut}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Add Items</Label>
                  <div className="flex items-center space-x-2">
                    <Select
                      onValueChange={(value) => {
                        const selectedMenuItem = menuItems.find((item) => item.id === value)
                        if (selectedMenuItem) {
                          setNewItem({
                            ...newItem,
                            name: selectedMenuItem.name,
                            price: selectedMenuItem.price.toString(),
                          })
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select menu item" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="custom">Custom Item</SelectItem>
                        {menuItems.map((item) => (
                          <SelectItem key={item.id} value={item.id}>
                            {item.name} - {item.price.toFixed(2)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-6">
                      <Label htmlFor="item-name" className="sr-only">
                        Item Name
                      </Label>
                      <Input
                        id="item-name"
                        placeholder="Item name"
                        value={newItem.name}
                        onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                      />
                    </div>
                    <div className="col-span-3">
                      <Label htmlFor="item-price" className="sr-only">
                        Price
                      </Label>
                      <Input
                        id="item-price"
                        placeholder="Price"
                        value={newItem.price}
                        onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="item-quantity" className="sr-only">
                        Qty
                      </Label>
                      <Input
                        id="item-quantity"
                        placeholder="Qty"
                        value={newItem.quantity}
                        onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                      />
                    </div>
                    <div className="col-span-1">
                      <Button onClick={addItem} size="icon" className="w-full">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead className="text-right">Price</TableHead>
                        <TableHead className="text-center">Qty</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>{item.name}</TableCell>
                          <TableCell className="text-right">{item.price.toFixed(2)}</TableCell>
                          <TableCell>
                            <div className="flex items-center justify-center">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                              <Trash className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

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
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>View recent payments and receipts</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">Payment history will be displayed here</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Receipt Preview</DialogTitle>
            <DialogDescription>Review the receipt before printing</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4 mt-2">
            <div className="text-center">
              <h3 className="text-lg font-bold">Global Hotel</h3>
              <p className="text-sm text-muted-foreground">123 Luxury Avenue, City</p>
              <p className="text-sm text-muted-foreground">Tel: (123) 456-7890</p>
            </div>

            <Separator />

            {selectedRoomData && (
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Guest:</span>
                  <span>{selectedRoomData.guest}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Room:</span>
                  <span>{selectedRoomData.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Date:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Receipt #:</span>
                  <span>
                    RCP-
                    {Math.floor(Math.random() * 10000)
                      .toString()
                      .padStart(4, "0")}
                  </span>
                </div>
              </div>
            )}

            <Separator />

            <div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-center">Qty</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="text-sm">{item.name}</TableCell>
                      <TableCell className="text-right text-sm">Rs.{item.price.toFixed(2)}</TableCell>
                      <TableCell className="text-center text-sm">{item.quantity}</TableCell>
                      <TableCell className="text-right text-sm">Rs.{(item.price * item.quantity).toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>Rs.{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (8%):</span>
                <span>Rs.{tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-medium">
                <span>Total:</span>
                <span>Rs.{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="text-center text-sm text-muted-foreground pt-4">
              <p>Thank you for staying at Grand Luxury Hotel!</p>
              <p>We hope to see you again soon.</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReceipt(false)}>
              Close
            </Button>
            <Button>
              <Printer className="mr-2 h-4 w-4" />
              Print Receipt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

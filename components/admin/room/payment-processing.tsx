"use client"

import { useState, useEffect } from "react"
import { Calculator, CreditCard, Receipt, ShoppingCart, CreditCardIcon as PaymentIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import ItemsManager from "./items-manager"
import type { Item } from "@/types"

interface PaymentProcessingProps {
  roomNumber?: string
}

export function PaymentProcessing({ roomNumber = "101" }: PaymentProcessingProps) {
  const [savedItems, setSavedItems] = useState<Item[]>([])
  const [savedTotals, setSavedTotals] = useState({ totalItems: 0, totalPrice: 0 })
  const [selectedRoom, setSelectedRoom] = useState(roomNumber)
  const [roomCharges] = useState(1200) // Example room charges
  const [activeTab, setActiveTab] = useState("items")
  const taxRate = 0.08

  // Available rooms for selection
  const availableRooms = ["101", "102", "103", "201", "202", "203", "301", "302"]

  // Generate room-specific localStorage keys
  const getStorageKey = (room: string, suffix: string) => `hotelItems_room_${room}_${suffix}`

  // Load saved items from localStorage for the selected room
  const loadSavedData = (room: string) => {
    try {
      const items = localStorage.getItem(getStorageKey(room, "items"))
      const totals = localStorage.getItem(getStorageKey(room, "totals"))

      if (items) {
        const parsedItems = JSON.parse(items)
        setSavedItems(Array.isArray(parsedItems) ? parsedItems : [])
      } else {
        setSavedItems([])
      }

      if (totals) {
        const parsedTotals = JSON.parse(totals)
        setSavedTotals(parsedTotals || { totalItems: 0, totalPrice: 0 })
      } else {
        setSavedTotals({ totalItems: 0, totalPrice: 0 })
      }
    } catch (error) {
      console.error("Error loading saved data:", error)
      setSavedItems([])
      setSavedTotals({ totalItems: 0, totalPrice: 0 })
    }
  }

  // Load data when component mounts or room changes
  useEffect(() => {
    loadSavedData(selectedRoom)
  }, [selectedRoom])

  // Listen for custom events when items are updated
  useEffect(() => {
    const handleRoomItemsUpdate = (event: CustomEvent) => {
      if (event.detail.roomNumber === selectedRoom) {
        setSavedItems(Array.isArray(event.detail.items) ? event.detail.items : [])
        setSavedTotals(event.detail.totals || { totalItems: 0, totalPrice: 0 })
      }
    }

    window.addEventListener("roomItemsUpdated", handleRoomItemsUpdate as EventListener)

    // Also check periodically for changes
    const interval = setInterval(() => loadSavedData(selectedRoom), 1000)

    return () => {
      window.removeEventListener("roomItemsUpdated", handleRoomItemsUpdate as EventListener)
      clearInterval(interval)
    }
  }, [selectedRoom])

  const subtotal = roomCharges + savedTotals.totalPrice
  const tax = subtotal * taxRate
  const total = subtotal + tax


  //for payments
  const [payment, setPayment] = useState()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payment Processing</h1>
          <p className="text-muted-foreground">Manage services, items and process payments</p>
        </div>

        {/* Room Selection */}
        <div className="flex items-center gap-2">
          <Label htmlFor="room-select">Room:</Label>
          <Select value={selectedRoom} onValueChange={setSelectedRoom}>
            <SelectTrigger id="room-select" className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {availableRooms.map((room) => (
                <SelectItem key={room} value={room}>
                  Room {room}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="items" className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            Items & Services
            {savedTotals.totalItems > 0 && (
              <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-800">
                {savedTotals.totalItems}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="payment" className="flex items-center gap-2">
            <PaymentIcon className="h-4 w-4" />
            Payment Summary
          </TabsTrigger>
        </TabsList>

        <TabsContent value="items" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Add Services & Items - Room {selectedRoom}
              </CardTitle>
              <CardDescription>Add additional services and items to the guest's bill</CardDescription>
            </CardHeader>
            <CardContent>
              <ItemsManager roomID={Number.parseInt(selectedRoom)} />
            </CardContent>
          </Card>

          {/* Quick Summary in Items Tab */}
          {savedTotals.totalItems > 0 && (
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <ShoppingCart className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-green-800">Items Added Successfully</p>
                      <p className="text-sm text-green-600">
                        {savedTotals.totalItems} items worth Rs.{savedTotals.totalPrice.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <Button onClick={() => setActiveTab("payment")} className="bg-green-600 hover:bg-green-700">
                    Proceed to Payment
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="payment" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Payment Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Bill Summary - Room {selectedRoom}
                </CardTitle>
                <CardDescription>Review all charges before processing payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Room Charges */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Room Charges</span>
                    <span className="font-semibold">Rs.{roomCharges.toFixed(2)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Base accommodation charges</p>
                </div>

                {/* Saved Items Display */}
                {savedTotals.totalItems > 0 && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800">{savedTotals.totalItems}</Badge>
                        <span className="font-medium text-blue-800">Additional Services</span>
                      </div>
                      <span className="font-semibold text-blue-900">Rs.{savedTotals.totalPrice.toFixed(2)}</span>
                    </div>

                    {/* Show individual items */}
                    <div className="space-y-2">
                      {savedItems.map((item: Item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-sm text-blue-700 bg-white/50 px-3 py-2 rounded"
                        >
                          <span>
                            {item.item_name} × {item.quantity}
                          </span>
                          <span className="font-medium">Rs.{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                {/* Payment Calculation */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Subtotal</span>
                    <span>Rs.{subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tax ({(taxRate * 100).toFixed(0)}%)</span>
                    <span>Rs.{tax.toFixed(2)}</span>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span className="text-green-600">Rs.{total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
                <CardDescription>Select payment method and add notes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Label>Payment Method</Label>
                  <RadioGroup defaultValue="card" className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center cursor-pointer flex-1">
                        <CreditCard className="mr-3 h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-medium">Credit/Debit Card</div>
                          <div className="text-sm text-muted-foreground">Visa, Mastercard, etc.</div>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="flex items-center cursor-pointer flex-1">
                        <div className="mr-3 h-5 w-5 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 text-xs font-bold">₹</span>
                        </div>
                        <div>
                          <div className="font-medium">Cash Payment</div>
                          <div className="text-sm text-muted-foreground">Pay with cash</div>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                      <RadioGroupItem value="room" id="room" />
                      <Label htmlFor="room" className="flex items-center cursor-pointer flex-1">
                        <div className="mr-3 h-5 w-5 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 text-xs font-bold">R</span>
                        </div>
                        <div>
                          <div className="font-medium">Charge to Room</div>
                          <div className="text-sm text-muted-foreground">Add to room bill</div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="payment-notes">Payment Notes</Label>
                  <Textarea
                    id="payment-notes"
                    placeholder="Add any special instructions or notes for this payment..."
                    rows={3}
                  />
                </div>
              </CardContent>

              <CardFooter className="flex flex-col space-y-3">
                <div className="grid grid-cols-2 gap-3 w-full">
                  <Button variant="outline">
                    <Receipt className="mr-2 h-4 w-4" />
                    Preview Receipt
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <CreditCard className="mr-2 h-4 w-4" />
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

          {/* Back to Items Button */}
          {savedTotals.totalItems === 0 && (
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-amber-800 font-medium mb-2">No additional items added for Room {selectedRoom}</p>
                  <p className="text-amber-600 text-sm mb-4">Add services and items to enhance the guest experience</p>
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab("items")}
                    className="border-amber-300 text-amber-700 hover:bg-amber-100"
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add Items & Services
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

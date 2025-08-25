"use client"

import { useState, useRef } from "react"
import { CreditCard, Printer, Receipt, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Item, Room, Booking } from "@/types"
import { ApiService } from "@/components/api/apiService"
import { useToast } from "@/components/ui/use-toast"

interface PaymentProcessingProps {
  bookingDetails?: Booking
  itemPrice?: number
  roomItems?: Item[]
  room?: Room | null
}

export function PaymentProcessing({ itemPrice = 0, roomItems = [], room, bookingDetails }: PaymentProcessingProps) {
  const { toast } = useToast()
  const receiptRef = useRef<HTMLDivElement>(null)
  const [savedItems, setSavedItems] = useState<Item[]>(roomItems || [])
  const [savedTotals, setSavedTotals] = useState({
    totalItems: roomItems?.length || 0,
    itemPrice: itemPrice || 0,
  })
  const [selectedRoom, setSelectedRoom] = useState(room?.room_number || 101)
  const [showReceipt, setShowReceipt] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [paymentNotes, setPaymentNotes] = useState("")
  const [paymentAmount, setPaymentAmount] = useState("")
  const [discountRate, setDiscountRate] = useState<string>("0")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  // Calculate amounts
  const subtotal = Number(itemPrice.toFixed(2))
  const roomPrice = Number(room?.price || 0)
  const advancePayment = Number(bookingDetails?.data?.advance || room?.advance || 0)
  const discount = Number.parseFloat(discountRate || "0") / 100
  const totalBeforeDiscount = subtotal + roomPrice
  const discountAmount = totalBeforeDiscount * discount
  const total = Math.max(0, (totalBeforeDiscount - discountAmount)- advancePayment)
  const amountPaid = paymentAmount ? Number.parseFloat(paymentAmount) : total

  // Generate receipt number
  const receiptNumber = `RCP-${Date.now().toString().slice(-8)}`
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  const handlePrint = () => {
    const printContent = receiptRef.current
    if (!printContent) return

    const printWindow = window.open("", "_blank")
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt - ${receiptNumber}</title>
          <style>
            body { 
              font-family: 'Courier New', monospace; 
              margin: 0; 
              padding: 20px; 
              background: white;
              font-size: 12px;
              line-height: 1.4;
            }
            .receipt { 
              max-width: 300px; 
              margin: 0 auto; 
              background: white;
            }
            .center { text-align: center; }
            .bold { font-weight: bold; }
            .line { border-bottom: 1px dashed #000; margin: 10px 0; }
            .flex { display: flex; justify-content: space-between; }
            .item-row { margin: 5px 0; }
            @media print {
              body { margin: 0; padding: 10px; }
            }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const handleDownload = () => {
    const receiptContent = receiptRef.current
    if (!receiptContent) return

    const receiptText = `
GRAND HOTEL & SUITES
123 Main Street, City
Phone: (555) 123-4567
Email: info@grandhotel.com

================================
           RECEIPT
================================

Receipt #: ${receiptNumber}
Date: ${currentDate}
Room: ${selectedRoom}
${bookingDetails?.data?.customer_id ? `Customer ID: ${bookingDetails.data.customer_id}` : ""}

--------------------------------
CHARGES:
--------------------------------

Room Charges               ${roomPrice.toFixed(2)}

${savedItems.length > 0
        ? `
ADDITIONAL SERVICES:
${savedItems
          .map((item) => `${item.item_name} x${item.quantity}        ${(item.price * item.quantity).toFixed(2)}`)
          .join("\n")}

Services Subtotal          ${subtotal.toFixed(2)}
`
        : ""
      }

Subtotal                   ${totalBeforeDiscount.toFixed(2)}
${discount > 0 ? `Discount (${discountRate}%)           -${discountAmount.toFixed(2)}` : ""}

================================
TOTAL                      ${total.toFixed(2)}
================================

Payment Method: ${paymentMethod.toUpperCase()}
Amount Paid:               ${amountPaid.toFixed(2)}
${amountPaid < total ? `Balance Due:               ${(total - amountPaid).toFixed(2)}` : ""}

${paymentNotes
        ? `
Notes: ${paymentNotes}
`
        : ""
      }

--------------------------------
Thank you for your stay!
Visit us again soon.
--------------------------------

Generated on ${new Date().toLocaleString()}
    `.trim()

    const blob = new Blob([receiptText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `receipt-${receiptNumber}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleCheckout = async () => {
    try {
      setIsProcessing(true)

      if (!bookingDetails?.data) {
        throw new Error("Booking details are missing")
      }

      const bookingData = bookingDetails.data

      if (Number(paymentAmount) > amountPaid) {
        alert("Payment amount cannot exceed total amount due.")
        return
      }

      // Prepare form data matching API expectations
      const formData = new FormData()
      formData.append("room_id", bookingData.room_id)
      formData.append("booking_id", bookingData.id)
      formData.append("customer_id", bookingData.customer_id)
      formData.append("total_amount", total)
      formData.append("payment_method", paymentMethod)
      formData.append("amount_paid", paymentAmount)
      formData.append("discounts", discountRate)
      formData.append("notes", paymentNotes)
      formData.append("payment_date", new Date().toISOString().replace("T", " ").slice(0, 19))

      // Log form data for debugging
      const formDataObj = Object.fromEntries(formData.entries())
      console.log("Submitting payment:", formDataObj)

      const response = await ApiService.createData("payments", formData)
      if (!response || !response.data) {
        throw new Error("Failed to process payment")
      }

      console.log("Payment successful:", response.data)
      setPaymentSuccess(true)
      setShowConfirmation(true)

      toast({
        title: "Payment Successful",
        description: `Payment of Rs.${amountPaid.toFixed(2)} processed successfully`,
        variant: "default",
      })
    } catch (error) {
      console.error("Checkout error:", error)
      toast({
        title: "Payment Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Payment Processing</h1>
          <p className="text-muted-foreground">Manage services, items and process payments</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Bill Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Bill Summary - Room {selectedRoom}
            </CardTitle>
            <CardDescription>Review all charges before processing payment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Room Charges</span>
                <span className="font-semibold">Rs.{roomPrice.toFixed(2)}</span>
              </div>
              <p className="text-sm text-muted-foreground">Base accommodation charges</p>
            </div>

            {savedTotals.totalItems > 0 && (
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-100 text-blue-800">{savedTotals.totalItems}</Badge>
                    <span className="font-medium text-blue-800">Additional Services</span>
                  </div>
                  <span className="font-semibold text-blue-900">Rs.{savedTotals.itemPrice.toFixed(2)}</span>
                </div>
                <div className="space-y-2">
                  {savedItems.map((item) => (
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

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Subtotal</span>
                <span>Rs.{totalBeforeDiscount.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Advance Payment</span>
                <span>Rs.{advancePayment.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-red-600">
                  <span className="text-sm">Discount ({discountRate}%)</span>
                  <span>-Rs.{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <Separator />
              <div className="flex items-center justify-between font-bold text-lg">
                <span>Total Amount</span>
                <span className="text-green-600">Rs.{total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Method
            </CardTitle>
            <CardDescription>Select payment method and add notes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup
              value={paymentMethod}
              onValueChange={setPaymentMethod}
              className="space-y-3"
              defaultValue="card"
            >
              {/* Card Payment */}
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

              {/* Cash Payment */}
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

              {/* Room Charge */}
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

            <div className="flex gap-4 w-full">
              <div className="flex-1 space-y-2">
                <Label htmlFor="payment-amount">Payment Amount (Rs.)</Label>
                <Input
                  id="payment-amount"
                  type="number"
                  step="0.01"
                  min="0"
                  className="w-full"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder={total.toFixed(2)}
                />
                <p className="text-xs text-muted-foreground">Leave empty to pay full amount</p>
              </div>

              <div className="flex-1 space-y-2">
                <Label htmlFor="discount">Discount (%)</Label>
                <Input
                  id="discount"
                  type="number"
                  step="1"
                  min="0"
                  max="100"
                  value={discountRate}
                  className="w-full"
                  onChange={(e) => setDiscountRate(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payment-notes">Payment Notes</Label>
              <Textarea
                id="payment-notes"
                placeholder="Add any notes or special instructions..."
                rows={3}
                value={paymentNotes}
                onChange={(e) => setPaymentNotes(e.target.value)}
                maxLength={255}
              />
              <p className="text-xs text-muted-foreground">{paymentNotes.length}/255 characters</p>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-800 mb-2">Payment Summary</h4>
              <div className="space-y-1 text-sm text-blue-700">
                <div className="flex justify-between">
                  <span>Method:</span>
                  <span className="font-medium capitalize">{paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount Due:</span>
                  <span className="font-medium">Rs.{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount Paid:</span>
                  <span className="font-medium">Rs.{amountPaid.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span>Discount Applied:</span>
                    <span className="font-medium">
                      {discountRate}% (Rs.{discountAmount.toFixed(2)})
                    </span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-3">
            <div className="grid grid-cols-2 gap-3 w-full">
              <Button variant="outline" onClick={() => setShowReceipt(true)} disabled={isProcessing}>
                <Receipt className="mr-2 h-4 w-4" />
                Preview Receipt
              </Button>
              <Button
                onClick={() => setShowConfirmation(true)}
                className="bg-green-600 hover:bg-green-700"
                disabled={isProcessing}
              >
                <CreditCard className="mr-2 h-4 w-4" />
                {isProcessing ? "Processing..." : "Proceed to Checkout"}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Enhanced Receipt Preview Dialog */}
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Receipt Preview
            </DialogTitle>
            <DialogDescription>Review your receipt before processing payment</DialogDescription>
          </DialogHeader>

          <div
            ref={receiptRef}
            className="receipt bg-white p-6 font-mono text-sm border-2 border-dashed border-gray-300"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <h2 className="font-bold text-lg mb-1">GRAND HOTEL & SUITES</h2>
              <p className="text-xs text-gray-600">123 Main Street, City</p>
              <p className="text-xs text-gray-600">Phone: (555) 123-4567</p>
              <p className="text-xs text-gray-600">Email: info@grandhotel.com</p>
            </div>

            <div className="border-t border-b border-dashed border-gray-400 py-2 mb-4">
              <h3 className="text-center font-bold">RECEIPT</h3>
            </div>

            {/* Receipt Details */}
            <div className="space-y-1 mb-4 text-xs">
              <div className="flex justify-between">
                <span>Receipt #:</span>
                <span className="font-bold">{receiptNumber}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span>{currentDate}</span>
              </div>
              <div className="flex justify-between">
                <span>Room:</span>
                <span className="font-bold">{selectedRoom}</span>
              </div>
              {bookingDetails?.data?.customer_id && (
                <div className="flex justify-between">
                  <span>Customer ID:</span>
                  <span>{bookingDetails.data.customer_id}</span>
                </div>
              )}
            </div>

            <div className="border-t border-dashed border-gray-400 pt-2 mb-4">
              <h4 className="font-bold mb-2">CHARGES:</h4>

              {/* Room Charges */}
              <div className="flex justify-between mb-2">
                <span>Room Charges</span>
                <span>Rs.{roomPrice.toFixed(2)}</span>
              </div>

              {/* Additional Services */}
              {savedItems.length > 0 && (
                <div className="mb-2">
                  <div className="font-semibold mb-1">ADDITIONAL SERVICES:</div>
                  {savedItems.map((item, index) => (
                    <div key={item.id || index} className="flex justify-between text-xs ml-2 mb-1">
                      <span>
                        {item.item_name} x{item.quantity}
                      </span>
                      <span>Rs.{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between ml-2 border-t border-dotted pt-1">
                    <span className="font-medium">Services Subtotal</span>
                    <span>Rs.{subtotal.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {/* Totals */}
              <div className="border-t border-dashed border-gray-400 pt-2 space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs.{totalBeforeDiscount.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-red-600">
                    <span>Discount ({discountRate}%)</span>
                    <span>-Rs.{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-double border-gray-400 pt-1">
                  <div className="flex justify-between font-bold text-base">
                    <span>TOTAL</span>
                    <span>Rs.{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="border-t border-dashed border-gray-400 pt-2 mb-4 space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="uppercase font-medium">{paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <span className="font-bold">Rs.{amountPaid.toFixed(2)}</span>
              </div>
              {amountPaid < total && (
                <div className="flex justify-between text-red-600">
                  <span>Balance Due:</span>
                  <span className="font-bold">Rs.{(total - amountPaid).toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Notes */}
            {paymentNotes && (
              <div className="border-t border-dashed border-gray-400 pt-2 mb-4">
                <div className="text-xs">
                  <span className="font-bold">Notes:</span>
                  <p className="mt-1 text-gray-600 break-words">{paymentNotes}</p>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="border-t border-dashed border-gray-400 pt-2 text-center text-xs text-gray-600">
              <p className="mb-1">Thank you for your stay!</p>
              <p className="mb-2">Visit us again soon.</p>
              <div className="border-t border-dotted border-gray-300 pt-2">
                <p>Generated on {new Date().toLocaleString()}</p>
              </div>
            </div>
          </div>

          <DialogFooter className="flex-col space-y-3">
            <div className="flex gap-2 w-full">
              <Button variant="outline" onClick={handlePrint} className="flex-1 bg-transparent">
                <Printer className="mr-2 h-4 w-4" />
                Print
              </Button>
              <Button variant="outline" onClick={handleDownload} className="flex-1 bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Payment</DialogTitle>
            <DialogDescription>
              {paymentSuccess ? "Payment processed successfully!" : "Please confirm the payment details below"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="font-medium">Rs.{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="capitalize">{paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <span className="font-medium">Rs.{amountPaid.toFixed(2)}</span>
              </div>
              {paymentNotes && (
                <div className="pt-2">
                  <span className="font-medium">Notes:</span>
                  <p className="text-muted-foreground mt-1">{paymentNotes}</p>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            {paymentSuccess ? (
              <Button onClick={() => setShowConfirmation(false)}>Done</Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => setShowConfirmation(false)} disabled={isProcessing}>
                  Cancel
                </Button>
                <Button onClick={handleCheckout} disabled={isProcessing}>
                  {isProcessing ? "Processing..." : "Confirm Payment"}
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

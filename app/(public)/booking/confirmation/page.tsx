"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Check, Download, Printer } from "lucide-react"
import { format } from "date-fns"

// Sample room data
const rooms = [
  { id: "1", name: "Deluxe Room", price: 199 },
  { id: "2", name: "Executive Suite", price: 299 },
  { id: "3", name: "Family Room", price: 249 },
  { id: "4", name: "Standard Room", price: 149 },
  { id: "5", name: "Premium Suite", price: 349 },
  { id: "6", name: "Twin Room", price: 179 },
]

export default function ConfirmationPage() {
  const searchParams = useSearchParams()

  // Get booking details from URL params
  const roomId = searchParams.get("room") || ""
  const checkInStr = searchParams.get("checkIn") || ""
  const checkOutStr = searchParams.get("checkOut") || ""
  const guests = searchParams.get("guests") || "1"
  const fullName = searchParams.get("fullName") || ""
  const email = searchParams.get("email") || ""
  const phone = searchParams.get("phone") || ""

  // Parse dates
  const checkIn = checkInStr ? new Date(checkInStr) : null
  const checkOut = checkOutStr ? new Date(checkOutStr) : null

  // Get room details
  const room = rooms.find((r) => r.id === roomId)

  // Calculate booking details
  const nights = checkIn && checkOut ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) : 0
  const totalPrice = room && nights > 0 ? room.price * nights : 0

  // Generate booking reference
  const bookingRef = `BK${Math.floor(100000 + Math.random() * 900000)}`

  // Handle print
  const handlePrint = () => {
    window.print()
  }

  // Handle download (in a real app, this would generate a PDF)
  const handleDownload = () => {
    alert("In a real application, this would download a PDF of your booking confirmation.")
  }

  return (
    <>
      {/* Header */}
      <section className="bg-hotel-800 text-white py-12">
        <div className="container text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-hotel-100">Your reservation has been successfully processed</p>
        </div>
      </section>

      {/* Confirmation Details */}
      <section className="py-12 container max-w-3xl">
        <Card className="border-2 border-hotel-600">
          <CardHeader className="bg-hotel-50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Booking Confirmation</CardTitle>
                <CardDescription>Booking Reference: {bookingRef}</CardDescription>
              </div>
              <div className="flex items-center justify-center bg-green-100 text-green-700 rounded-full w-16 h-16">
                <Check className="h-8 w-8" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div>
              <h3 className="font-medium text-lg mb-2">Guest Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="font-medium">{fullName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Number of Guests</p>
                  <p className="font-medium">{guests}</p>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="font-medium text-lg mb-2">Booking Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Room Type</p>
                  <p className="font-medium">{room?.name || "Unknown Room"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Room Rate</p>
                  <p className="font-medium">${room?.price || 0} per night</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Check-in Date</p>
                  <p className="font-medium">{checkIn ? format(checkIn, "PPPP") : "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Check-out Date</p>
                  <p className="font-medium">{checkOut ? format(checkOut, "PPPP") : "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Number of Nights</p>
                  <p className="font-medium">{nights}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="font-medium">${totalPrice}</p>
                </div>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-medium mb-2">Important Information</h3>
              <ul className="space-y-1 text-sm">
                <li>• Check-in time starts at 3:00 PM</li>
                <li>• Check-out time is 12:00 PM</li>
                <li>• Please present a valid ID and credit card at check-in</li>
                <li>• Free cancellation up to 48 hours before check-in</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row gap-4 bg-hotel-50">
            <Button onClick={handlePrint} className="w-full sm:w-auto" variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Print Confirmation
            </Button>
            <Button onClick={handleDownload} className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </CardFooter>
        </Card>

        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">A confirmation email has been sent to {email}</p>
          <Button variant="outline" asChild>
            <a href="/">Return to Homepage</a>
          </Button>
        </div>
      </section>
    </>
  )
}

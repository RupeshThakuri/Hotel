"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Check, Download } from "lucide-react"
import { format } from "date-fns"
import { useEffect, useState, useRef } from "react"
import { ApiService } from "@/components/api/apiService"
import { Room } from "@/types/index"
import dynamic from "next/dynamic"

const DownloadButton = dynamic(() => import("./downloadBtnProps"), {
  ssr: false,
  loading: () => (
    <Button disabled className="w-full sm:w-auto">
      <Download className="mr-2 h-4 w-4" />
      Download PDF
    </Button>
  )
})

export default function ConfirmationPage() {
  const printRef = useRef(null)
  const searchParams = useSearchParams()

  // Get booking details from URL params
  const roomId = searchParams.get("room") || ""
  const checkInStr = searchParams.get("checkIn") || ""
  const checkOutStr = searchParams.get("checkOut") || ""
  const guests = searchParams.get("guests") || "1"
  const fullName = searchParams.get("fullName") || ""
  const email = searchParams.get("email") || ""
  const phone = searchParams.get("phone") || ""
  const totalPrice = searchParams.get("totalPrice") || "0"
  const room_id = searchParams.get("room_id") || ""

  // Parse dates
  const checkIn = checkInStr ? new Date(checkInStr) : null
  const checkOut = checkOutStr ? new Date(checkOutStr) : null
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await ApiService.getData("rooms")
        setRooms(response)
      } catch (err: any) {
        console.error("Failed to fetch rooms:", err)
        setError("Could not load rooms. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchRooms()
  }, [])

  // Get room details
  const room = rooms.find((r) => r.id === Number(room_id))

  // Calculate booking details
  const nights = checkIn && checkOut ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) : 0

  // Generate booking reference
  const bookingRef = `BK${Math.floor(100000 + Math.random() * 900000)}`

  // Handle print
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  if (loading) {
    return (
      <div className="container max-w-3xl py-10 flex justify-center">
        <div className="text-center">
          <p>Loading booking confirmation...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container max-w-3xl py-10 flex justify-center">
        <div className="text-center text-red-600">
          <p>{error}</p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Confirmation Details */}
      <section className="py-10 container max-w-3xl">
        <Card className="border-2 border-hotel-600">
          <div ref={printRef}>
            <CardHeader className="bg-hotel-50">
              <div className="container text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-hotel-100">Your reservation has been successfully processed</p>
              </div>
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
            <CardContent className="space-y-6">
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
                    <p className="font-medium">{room?.type || "Unknown Room"}-{room?.bed_type || "Unknown Bed"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Room Rate</p>
                    <p className="font-medium">Rs{room?.price || 0} per night</p>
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
          </div>
          <CardFooter className="flex flex-col sm:flex-row gap-4 bg-hotel-50">
            <DownloadButton printRef={printRef} />
            <Button onClick={handlePrint} variant="outline" className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Print Confirmation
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
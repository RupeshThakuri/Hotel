"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,

} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { MoreHorizontal, Trash, Users } from "lucide-react"

import { ApiService } from "@/components/api/apiService"
import { Reservation } from "@/types/index"
import { useEffect } from "react"

// Sample reservations data


export default function ReservationManagementPage() {
  const [reservations, setReservations] = useState<Reservation[] | undefined>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const [isEditReservationOpen, setIsEditReservationOpen] = useState(false)
  const [selectedReservation, setSelectedReservation] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)



  // Filter reservations based on search query and status
  const filteredReservations = reservations?.filter((reservation) => {
    const matchesSearch =
      reservation.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||

      reservation.customer_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.customer_phone.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || reservation.status === statusFilter
    return matchesSearch && matchesStatus
  })









  // Calculate nights and total amount



  // Handle deleting a reservation
  const handleDeleteReservation = (reservationId: number) => {
    const confirmDelete = window.confirm("Are you sure you want to cancel this reservation?")
    if (!confirmDelete) return

    ApiService.deleteData(`reservations/${reservationId}`)
      .then(() => {
        setReservations(reservations?.filter((reservation) => reservation.id !== reservationId))
      })
      .catch((error) => {
        console.error("Failed to delete reservation:", error)
        // Optional: Show an error message
      })

  }
  // Handle confirming a reservation
  const handleConfirmReservation = async (reservationId: number) => {
    try {
      const updated = await ApiService.updateData(`reservations/${reservationId}`, { status: "confirmed" })
      setReservations(reservations?.map((reservation) =>
        reservation.id === Number(reservationId)
          ? { ...reservation, status: updated.status } // Update with backend response
          : reservation
      ))
    } catch (error) {
      console.error("Failed to confirm reservation:", error)
      // Optional: Show an error message
    }
  }


  // Open edit dialog and populate with reservation data


  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      case "completed":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }





  }

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await ApiService.getData("reservations")
        setReservations(response.data) // assuming API returns { data: [...] }
      } catch (err: any) {
        console.error("Failed to fetch reservations:", err)
        setError("Could not load reservations")
      } finally {
        setLoading(false)
      }
    }

    fetchReservations()
  }, [])

  if (loading) return <p>Loading reservations...</p>
  if (error) return <p className="text-red-600">{error}</p>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reservation Management</h1>
          <p className="text-muted-foreground">
            Manage hotel reservations, track bookings, and handle customer requests.
          </p>
        </div>

      </div>
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Reservations</TabsTrigger>


        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Room</TableHead>
                    <TableHead>Check-in</TableHead>
                    <TableHead>Check-out</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReservations?.map((reservation) => (
                    <TableRow key={reservation.id}>
                      <TableCell className="font-medium">{reservation.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{reservation.customer_name}</div>
                          <div className="text-sm text-muted-foreground">{reservation.customer_email}</div>
                          <div className="text-sm text-muted-foreground">{reservation.customer_phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{reservation.room_type}</div>
                          <div className="text-sm text-muted-foreground">{reservation.room?.id}</div>

                        </div>
                      </TableCell>
                      <TableCell>{new Date(reservation.check_in).toLocaleDateString()}</TableCell>
                      <TableCell>{new Date(reservation.check_out).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {reservation.guests}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">${reservation.totalPrice}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(reservation.status)}>
                          {reservation.status?.[0]?.toUpperCase() + reservation.status?.slice(1) || ""}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-right">
                        <Dialog

                        >
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>

                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-red-600"
                                onClick={() => handleConfirmReservation(reservation.id)}
                              >
                                <Trash className="mr-2 h-4 w-4" />
                                Confirm Reservation
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-red-600"
                                onClick={() => handleDeleteReservation(reservation.id)}
                              >
                                <Trash className="mr-2 h-4 w-4" />
                                Cancel Reservation
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>

                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>




      </Tabs>
    </div>
  )
}

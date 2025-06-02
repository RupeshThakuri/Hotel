"use client"

import { useState } from "react"
import {
  ArrowUpDown,
  Bath,
  BedDouble,
  Calendar,
  Check,
  Clock,
  Coffee,
  Maximize,
  Search,
  User,
  Wifi,
  Wrench,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Room, RoomStatus, RoomType } from "@/types"
import { CustomerDetailsDialog } from "@/components/admin/customer-details-dialog"

export function RoomCards() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [priceSort, setPriceSort] = useState<"asc" | "desc" | null>(null)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [showCustomerDetails, setShowCustomerDetails] = useState(false)
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)

  // Mock room data - would be replaced with API calls
  const rooms: Room[] = [
    {
      id: 101,
      roomNumber: "101",
      type: "Standard",
      status: "available",
      floor: 1,
      price: 150,
      lastCleaned: "Today",
      images: ["/placeholder.svg?height=200&width=300"],
      features: ["Wi-Fi", "TV", "Air Conditioning", "Mini Bar"],
      description: "Comfortable standard room with all basic amenities. Perfect for business travelers or short stays.",
      capacity: 2,
      area: 28,
      bedType: "Queen",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 102,
      roomNumber: "102",
      type: "Standard",
      status: "occupied",
      floor: 1,
      price: 150,
      lastCleaned: "Yesterday",
      images: ["/placeholder.svg?height=200&width=300"],
      features: ["Wi-Fi", "TV", "Air Conditioning", "Mini Bar"],
      description: "Comfortable standard room with all basic amenities. Perfect for business travelers or short stays.",
      capacity: 2,
      area: 28,
      bedType: "Queen",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 201,
      roomNumber: "201",
      type: "Deluxe",
      status: "available",
      floor: 2,
      price: 250,
      lastCleaned: "Today",
      images: ["/placeholder.svg?height=200&width=300"],
      features: ["Wi-Fi", "TV", "Air Conditioning", "Mini Bar", "Desk", "Safe", "Bathtub"],
      description:
        "Spacious deluxe room with upgraded amenities and city views. Ideal for those wanting extra comfort.",
      capacity: 2,
      area: 35,
      bedType: "King",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 202,
      roomNumber: "202",
      type: "Deluxe",
      status: "maintenance",
      floor: 2,
      price: 250,
      lastCleaned: "3 days ago",
      images: ["/placeholder.svg?height=200&width=300"],
      features: ["Wi-Fi", "TV", "Air Conditioning", "Mini Bar", "Desk", "Safe", "Bathtub"],
      description:
        "Spacious deluxe room with upgraded amenities and city views. Ideal for those wanting extra comfort.",
      capacity: 2,
      area: 35,
      bedType: "King",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 301,
      roomNumber: "301",
      type: "Suite",
      status: "occupied",
      floor: 3,
      price: 450,
      lastCleaned: "Yesterday",
      images: ["/placeholder.svg?height=200&width=300"],
      features: [
        "Wi-Fi",
        "TV",
        "Air Conditioning",
        "Mini Bar",
        "Desk",
        "Safe",
        "Bathtub",
        "Separate Living Area",
        "Coffee Machine",
      ],
      description:
        "Luxurious suite with separate living area and premium amenities. Perfect for longer stays or special occasions.",
      capacity: 3,
      area: 55,
      bedType: "King",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 302,
      roomNumber: "302",
      type: "Suite",
      status: "reserved",
      floor: 3,
      price: 450,
      lastCleaned: "Today",
      images: ["/placeholder.svg?height=200&width=300"],
      features: [
        "Wi-Fi",
        "TV",
        "Air Conditioning",
        "Mini Bar",
        "Desk",
        "Safe",
        "Bathtub",
        "Separate Living Area",
        "Coffee Machine",
      ],
      description:
        "Luxurious suite with separate living area and premium amenities. Perfect for longer stays or special occasions.",
      capacity: 3,
      area: 55,
      bedType: "King",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 401,
      roomNumber: "401",
      type: "Presidential",
      status: "occupied",
      floor: 4,
      price: 1200,
      lastCleaned: "Yesterday",
      images: ["/placeholder.svg?height=200&width=300"],
      features: [
        "Wi-Fi",
        "TV",
        "Air Conditioning",
        "Mini Bar",
        "Desk",
        "Safe",
        "Bathtub",
        "Separate Living Area",
        "Coffee Machine",
        "Private Terrace",
        "Dining Table",
        "Premium Toiletries",
      ],
      description:
        "Our most prestigious accommodation featuring the finest amenities, stunning views, and unparalleled luxury.",
      capacity: 4,
      area: 90,
      bedType: "King",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: 501,
      roomNumber: "501",
      type: "Penthouse",
      status: "maintenance",
      floor: 5,
      price: 2000,
      lastCleaned: "5 days ago",
      images: ["/placeholder.svg?height=200&width=300"],
      features: [
        "Wi-Fi",
        "TV",
        "Air Conditioning",
        "Mini Bar",
        "Desk",
        "Safe",
        "Bathtub",
        "Separate Living Area",
        "Coffee Machine",
        "Private Terrace",
        "Dining Table",
        "Premium Toiletries",
        "Kitchen",
        "Private Elevator",
      ],
      description:
        "Exclusive penthouse suite with panoramic city views, multiple rooms, and the ultimate luxury experience.",
      capacity: 6,
      area: 120,
      bedType: "King",
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
  ]

  const roomTypes: RoomType[] = ["Standard", "Deluxe", "Suite", "Presidential", "Penthouse"]
  const statuses: RoomStatus[] = ["available", "occupied", "reserved", "maintenance"]

  // Filter rooms based on search, status, and type
  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.roomNumber.includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || room.status === statusFilter
    const matchesType = typeFilter === "all" || room.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  // Sort by price if price sort is active
  const sortedRooms = [...filteredRooms].sort((a, b) => {
    if (priceSort === "asc") {
      return a.price - b.price
    } else if (priceSort === "desc") {
      return b.price - a.price
    }
    return 0
  })

  const getStatusBadge = (status: RoomStatus) => {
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

  const getRoomFeatureIcon = (feature: string) => {
    switch (feature.toLowerCase()) {
      case "wi-fi":
        return <Wifi className="h-4 w-4" />
      case "coffee machine":
        return <Coffee className="h-4 w-4" />
      case "bathtub":
        return <Bath className="h-4 w-4" />
      default:
        return null
    }
  }

  const togglePriceSort = () => {
    if (priceSort === null) {
      setPriceSort("asc")
    } else if (priceSort === "asc") {
      setPriceSort("desc")
    } else {
      setPriceSort(null)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Room Management</h1>
          <p className="text-muted-foreground">Manage hotel rooms and their status</p>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all" onClick={() => setStatusFilter("all")}>
              All Rooms
            </TabsTrigger>
            <TabsTrigger value="available" onClick={() => setStatusFilter("available")}>
              Available
            </TabsTrigger>
            <TabsTrigger value="occupied" onClick={() => setStatusFilter("occupied")}>
              Occupied
            </TabsTrigger>
            <TabsTrigger value="reserved" onClick={() => setStatusFilter("reserved")}>
              Reserved
            </TabsTrigger>
            <TabsTrigger value="maintenance" onClick={() => setStatusFilter("maintenance")}>
              Maintenance
            </TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search rooms..."
                className="pl-8 w-[200px] md:w-[250px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Room Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {roomTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={togglePriceSort} className="min-w-[100px]">
              <span>Price</span>
              <ArrowUpDown className={`ml-2 h-4 w-4 ${priceSort === null ? "opacity-50" : ""}`} />
              {priceSort !== null && (
                <span className="ml-1 text-xs">{priceSort === "asc" ? "(Low-High)" : "(High-Low)"}</span>
              )}
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="m-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sortedRooms.map((room) => (
              <Card key={room.id} className="overflow-hidden">
                <div className="aspect-video relative">
                  <img
                    src={room.images[0] || "/placeholder.svg"}
                    alt={`Room ${room.roomNumber}`}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute top-2 right-2">{getStatusBadge(room.status)}</div>
                </div>
                <CardHeader className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">Room {room.roomNumber}</CardTitle>
                      <CardDescription>{room.type}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">Rs.{room.price}</div>
                      <CardDescription>per night</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.slice(0, 4).map((feature, index) => (
                      <Badge key={index} variant="outline" className="flex items-center gap-1">
                        {getRoomFeatureIcon(feature)}
                        <span className="text-xs">{feature}</span>
                      </Badge>
                    ))}
                    {room.features.length > 4 && <Badge variant="outline">+{room.features.length - 4} more</Badge>}
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{room.capacity} guests</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{room.area} m²</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{room.bedType}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between">
                  <Button variant="outline" size="sm" onClick={() => setSelectedRoom(room)}>
                    View Details
                  </Button>
                  {room.status === "occupied" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedCustomerId("c001") // This would come from the room's actual guest data
                        setShowCustomerDetails(true)
                      }}
                    >
                      View Guest
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        {statuses.map((status) => (
          <TabsContent key={status} value={status} className="m-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {sortedRooms
                .filter((room) => room.status === status)
                .map((room) => (
                  <Card key={room.id} className="overflow-hidden">
                    <div className="aspect-video relative">
                      <img
                        src={room.images[0] || "/placeholder.svg"}
                        alt={`Room ${room.roomNumber}`}
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute top-2 right-2">{getStatusBadge(room.status)}</div>
                    </div>
                    <CardHeader className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Room {room.roomNumber}</CardTitle>
                          <CardDescription>{room.type}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">${room.price}</div>
                          <CardDescription>per night</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {room.features.slice(0, 4).map((feature, index) => (
                          <Badge key={index} variant="outline" className="flex items-center gap-1">
                            {getRoomFeatureIcon(feature)}
                            <span className="text-xs">{feature}</span>
                          </Badge>
                        ))}
                        {room.features.length > 4 && <Badge variant="outline">+{room.features.length - 4} more</Badge>}
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{room.capacity} guests</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Maximize className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{room.area} m²</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BedDouble className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>{room.bedType}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between">
                      <Button variant="outline" size="sm" onClick={() => setSelectedRoom(room)}>
                        View Details
                      </Button>
                      {room.status === "occupied" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedCustomerId("c001") // This would come from the room's actual guest data
                            setShowCustomerDetails(true)
                          }}
                        >
                          View Guest
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Room Details Dialog */}
      <Dialog open={!!selectedRoom} onOpenChange={(open) => !open && setSelectedRoom(null)}>
        <DialogContent className="max-w-4xl">
          {selectedRoom && (
            <>
              <DialogHeader>
                <DialogTitle>Room {selectedRoom.roomNumber} Details</DialogTitle>
                <DialogDescription>
                  {selectedRoom.type} - Floor {selectedRoom.floor}
                </DialogDescription>
              </DialogHeader>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="relative rounded-md overflow-hidden">
                    <img
                      src={selectedRoom.images[0] || "/placeholder.svg"}
                      alt={`Room ${selectedRoom.roomNumber}`}
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute top-2 right-2">{getStatusBadge(selectedRoom.status)}</div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <h3 className="font-medium">Description</h3>
                      <p className="text-sm text-muted-foreground">{selectedRoom.description}</p>
                    </div>

                    <div>
                      <h3 className="font-medium">Features & Amenities</h3>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {selectedRoom.features.map((feature, index) => (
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
                      ${selectedRoom.price} <span className="text-sm font-normal text-muted-foreground">per night</span>
                    </div>

                    <div className="mt-2 space-y-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Room Type</h4>
                          <p className="text-sm">{selectedRoom.type}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Status</h4>
                          <p className="text-sm capitalize">{selectedRoom.status}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Capacity</h4>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{selectedRoom.capacity} guests</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Size</h4>
                          <div className="flex items-center gap-2">
                            <Maximize className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{selectedRoom.area} m²</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Bed</h4>
                          <div className="flex items-center gap-2">
                            <BedDouble className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{selectedRoom.bedType}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Last Cleaned</h4>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{selectedRoom.lastCleaned}</p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Floor</h4>
                          <p className="text-sm">{selectedRoom.floor}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedRoom.status === "available" && (
                    <div className="space-y-4">
                      <h3 className="font-medium">Make a Booking</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="check-in">Check In</Label>
                          <Input id="check-in" type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="check-out">Check Out</Label>
                          <Input id="check-out" type="date" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="guests">Guests</Label>
                          <Select defaultValue="2">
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
                        <div className="space-y-2">
                          <Label htmlFor="customer">Customer</Label>
                          <Select>
                            <SelectTrigger id="customer">
                              <SelectValue placeholder="Select customer" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New Customer</SelectItem>
                              <SelectItem value="c001">John Smith</SelectItem>
                              <SelectItem value="c002">Sarah Johnson</SelectItem>
                              <SelectItem value="c003">Michael Brown</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="notes">Special Requests</Label>
                        <Textarea id="notes" placeholder="Any special requests or requirements" />
                      </div>
                      <Button className="w-full">Book Room</Button>
                    </div>
                  )}

                  {selectedRoom.status === "occupied" && (
                    <div className="space-y-4 border rounded-md p-4">
                      <h3 className="font-medium">Current Guest</h3>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg?height=40&width=40" alt="John Smith" />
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
                          <p className="font-bold">${selectedRoom.price * 4}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => {
                            setSelectedCustomerId("c001") // This would be the actual guest ID
                            setShowCustomerDetails(true)
                            setSelectedRoom(null)
                          }}
                        >
                          View Guest Details
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Extend Stay
                        </Button>
                      </div>
                    </div>
                  )}

                  {selectedRoom.status === "maintenance" && (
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

                  {selectedRoom.status === "reserved" && (
                    <div className="space-y-4 border rounded-md p-4">
                      <h3 className="font-medium">Reservation Details</h3>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Sarah Johnson" />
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
                          <p className="font-bold">${selectedRoom.price * 5}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => {
                            setSelectedCustomerId("c002") // This would be the actual guest ID
                            setShowCustomerDetails(true)
                            setSelectedRoom(null)
                          }}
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

              <DialogFooter className="sm:justify-between">
                <div className="flex gap-2">
                  {selectedRoom.status !== "maintenance" && (
                    <Button variant="outline" size="sm">
                      <Wrench className="mr-2 h-4 w-4" />
                      Schedule Maintenance
                    </Button>
                  )}
                  {selectedRoom.status === "maintenance" && (
                    <Button variant="outline" size="sm">
                      <Check className="mr-2 h-4 w-4" />
                      Mark as Available
                    </Button>
                  )}
                </div>
                <Button variant="outline" onClick={() => setSelectedRoom(null)}>
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Customer Details Dialog */}
      <CustomerDetailsDialog
        open={showCustomerDetails}
        onOpenChange={setShowCustomerDetails}
        customerId={selectedCustomerId}
      />
    </div>
  )
}

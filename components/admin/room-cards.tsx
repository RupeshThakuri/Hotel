"use client"

import { useState, useEffect } from "react"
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
  Tv,
  Snowflake,
  CupSoda,
  Plus,
  Upload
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
  DialogTrigger,
} from "@/components/ui/dialog"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Room, RoomStatus, RoomType } from "@/types"
import { CustomerDetailsDialog } from "@/components/admin/customer-details-dialog"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"

export function RoomCards() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [priceSort, setPriceSort] = useState<"asc" | "desc" | null>(null)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [showCustomerDetails, setShowCustomerDetails] = useState(false)
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddRoomDialog, setShowAddRoomDialog] = useState(false)

  // Mock room data - would be replaced with API calls

  useEffect(() => {
    fetch("http://localhost:8000/api/rooms")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched rooms:", data);
        if (Array.isArray(data)) {
          setRooms(data);
        } else {
          console.error("Unexpected API response format", data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching rooms:", err);
        setLoading(false);
      });
  }, []);


  const handleAddRoom = async () => {
    const formData = new FormData();

    // Append all fields (including JSON features)
    formData.append("room_number", newRoom.room_number);
    formData.append("floor", newRoom.floor);
    formData.append("type", newRoom.type);
    formData.append("status", newRoom.status);
    formData.append("bed_type", newRoom.bed_type);
    formData.append("price", newRoom.price);
    formData.append("capacity", newRoom.capacity);
    formData.append("area", newRoom.area);
    formData.append("description", newRoom.description || "");
    formData.append("status", newRoom.status);
    formData.append("features", JSON.stringify(newRoom.features || [])); // Ensure valid JSON

    // Append single image (if exists)
    if (newRoom.image) {
      formData.append("image", newRoom.image); // Key must match backend ('image')
    }

    try {
      const response = await fetch("http://localhost:8000/api/rooms", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          // Do NOT set Content-Type for FormData (browser auto-sets it)
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create room");
      }

      const result = await response.json();
      alert("Room created successfully!");
      setShowAddRoomDialog(false);
    } catch (error) {
      console.error("Error:", error);
      alert(error.message || "Something went wrong");
    }
  };

  const handleFeatureToggle = (feature: string) => {
    setNewRoom((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }))
  }

  const [newRoom, setNewRoom] = useState({
      room_number: "",
      type: "",
      price: "",
      capacity: "",
      area: "",
      bed_type: "",
      floor: "",
      features: [] as string[],
      description: "",
      image: null as File | null,
      status: "" ,
      last_cleaned: new Date().toISOString().split("T")[0], // Default to today
    })


  const roomTypes: RoomType[] = ["Standard", "Deluxe", "Suite", "Presidential", "Penthouse"]
  const statuses: RoomStatus[] = ["available", "occupied", "reserved", "maintenance"]

  const bedTypes = ["Single", "Double", "Queen", "King", "Twin"]
  const availableFeatures = [
    "WiFi",
    "Air Conditioning",
    "Mini Bar",
    "TV",
    "Balcony",
    "Ocean View",
    "Room Service",
    "Safe",
    "Jacuzzi",
    "Kitchenette",
    "Workspace",
    "Gym Access",
  ]

  // Filter rooms based on search, status, and type
  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.room_number.includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase())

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

  const getRoomFeatureIcon = (feature: string) => {
    switch (feature.toLowerCase()) {
      case "wifi":
        return <Wifi className="w-4 h-4" />;
      case "tv":
        return <Tv className="w-4 h-4" />;
      case "ac":
        return <Snowflake className="w-4 h-4" />;
      case "mini bar":
        return <CupSoda className="w-4 h-4" />;
      default:
        return null; // or a generic icon
    }
  };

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

        <Dialog open={showAddRoomDialog} onOpenChange={setShowAddRoomDialog}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              Add Room
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Room</DialogTitle>
              <DialogDescription>Create a new room by filling in the details below.</DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="room_number">Room Number *</Label>
                    <Input
                      id="room_number"
                      placeholder="e.g., 101"
                      value={newRoom.room_number}
                      onChange={(e) => setNewRoom((prev) => ({ ...prev, room_number: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="floor">Floor *</Label>
                    <Input
                      id="floor"
                      type="number"
                      placeholder="e.g., 1"
                      value={newRoom.floor}
                      onChange={(e) => setNewRoom((prev) => ({ ...prev, floor: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Room Type *</Label>
                    <Select
                      value={newRoom.type}
                      onValueChange={(value) => setNewRoom((prev) => ({ ...prev, type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select room type" />
                      </SelectTrigger>
                      <SelectContent>
                        {roomTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="status">Status*</Label>
                    <Select
                      value={newRoom.status}
                      onValueChange={(value) => setNewRoom((prev) => ({ ...prev, status: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select room type" />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bed_type">Bed Type *</Label>
                    <Select
                      value={newRoom.bed_type}
                      onValueChange={(value) => setNewRoom((prev) => ({ ...prev, bed_type: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select bed type" />
                      </SelectTrigger>
                      <SelectContent>
                        {bedTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Room Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Room Details</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price per Night *</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="120"
                      value={newRoom.price}
                      onChange={(e) => setNewRoom((prev) => ({ ...prev, price: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Guest Capacity *</Label>
                    <Input
                      id="capacity"
                      type="number"
                      placeholder="2"
                      value={newRoom.capacity}
                      onChange={(e) => setNewRoom((prev) => ({ ...prev, capacity: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="area">Area (m²) *</Label>
                    <Input
                      id="area"
                      type="number"
                      placeholder="25"
                      value={newRoom.area}
                      onChange={(e) => setNewRoom((prev) => ({ ...prev, area: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the room's features and ambiance..."
                    value={newRoom.description}
                    onChange={(e) => setNewRoom((prev) => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>
              
              </div>

              <Separator />

              {/* Features & Amenities */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Features & Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {availableFeatures.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Checkbox
                        id={feature}
                        checked={newRoom.features.includes(feature)}
                        onCheckedChange={() => handleFeatureToggle(feature)}
                      />
                      <Label htmlFor={feature} className="text-sm font-normal">
                        {feature}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Image Upload */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Room Images</h3>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <div className="mt-4">
                   
                 
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files && files.length > 0) {
                          setNewRoom((prev) => ({ ...prev, image: files[0] }));
                        }
                      }}
                    />
                    <p className="text-sm text-muted-foreground mt-2">Upload room photos (JPG, PNG up to 10MB each)</p>
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddRoomDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddRoom}>
                <Plus className="mr-2 h-4 w-4" />
                Add Room
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
                    src={room.image || "/placeholder.svg"}
                    alt={`Room ${room.room_number}`}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute top-2 right-2">{getStatusBadge(room.status)}</div>
                </div>
                <CardHeader className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">Room {room.room_number}</CardTitle>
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
                      <span>{room.bed_type}</span>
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
                        src={room.image ? `/storage/${room.image}` : "/placeholder.svg"}
                        alt={`Room ${room.room_number}`}
                        className="object-cover w-full h-full"
                      />

                      <div className="absolute top-2 right-2">{room.status} </div>
                    </div>
                    <CardHeader className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Room {room.room_number}</CardTitle>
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
                          <span>{room.bed_type}</span>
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
                <DialogTitle>Room {selectedRoom.room_number} Details</DialogTitle>
                <DialogDescription>
                  {selectedRoom.type} - Floor {selectedRoom.floor}
                </DialogDescription>
              </DialogHeader>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="relative rounded-md overflow-hidden">
                    <img
                      src={selectedRoom.image || "/placeholder.svg"}
                      alt={`Room ${selectedRoom.room_number}`}
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute top-2 right-2">{selectedRoom.status}</div>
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
                            <p className="text-sm">{selectedRoom.bed_type}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Last Cleaned</h4>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm">{selectedRoom.last_cleaned}</p>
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

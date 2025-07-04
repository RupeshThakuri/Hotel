"use client"

import { useState } from "react"
import { BedDouble, Check, ChevronDown, Plus, Search, SlidersHorizontal, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function RoomManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [roomTypeFilter, setRoomTypeFilter] = useState("all")

  const rooms = [
    { id: 101, type: "Standard", status: "available", floor: 1, price: "$150", lastCleaned: "Today" },
    { id: 102, type: "Standard", status: "occupied", floor: 1, price: "$150", lastCleaned: "Yesterday" },
    { id: 103, type: "Standard", status: "reserved", floor: 1, price: "$150", lastCleaned: "Today" },
    { id: 201, type: "Deluxe", status: "available", floor: 2, price: "$250", lastCleaned: "Today" },
    { id: 202, type: "Deluxe", status: "maintenance", floor: 2, price: "$250", lastCleaned: "3 days ago" },
    { id: 203, type: "Deluxe", status: "occupied", floor: 2, price: "$250", lastCleaned: "Yesterday" },
    { id: 301, type: "Suite", status: "occupied", floor: 3, price: "$450", lastCleaned: "Yesterday" },
    { id: 302, type: "Suite", status: "reserved", floor: 3, price: "$450", lastCleaned: "Today" },
    { id: 303, type: "Suite", status: "available", floor: 3, price: "$450", lastCleaned: "Today" },
    { id: 401, type: "Presidential", status: "occupied", floor: 4, price: "$1200", lastCleaned: "Yesterday" },
    { id: 402, type: "Presidential", status: "available", floor: 4, price: "$1200", lastCleaned: "Today" },
    { id: 501, type: "Penthouse", status: "maintenance", floor: 5, price: "$2000", lastCleaned: "5 days ago" },
  ]

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.id.toString().includes(searchQuery) || room.type.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || room.status === statusFilter
    const matchesType = roomTypeFilter === "all" || room.type === roomTypeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusBadge = (status) => {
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

  const roomTypes = ["Standard", "Deluxe", "Suite", "Presidential", "Penthouse"]
  const statuses = ["available", "occupied", "reserved", "maintenance"]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Room Management</h1>
          <p className="text-muted-foreground">Manage hotel rooms and their status</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Room
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Room</DialogTitle>
              <DialogDescription>Enter the details for the new room. Click save when you're done.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="room-number" className="text-right">
                  Room #
                </Label>
                <Input id="room-number" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="room-type" className="text-right">
                  Type
                </Label>
                <Select>
                  <SelectTrigger id="room-type" className="col-span-3">
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                  <SelectContent>
                    {roomTypes.map((type) => (
                      <SelectItem key={type} value={type.toLowerCase()}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="room-floor" className="text-right">
                  Floor
                </Label>
                <Input id="room-floor" className="col-span-3" type="number" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="room-price" className="text-right">
                  Price
                </Label>
                <Input id="room-price" className="col-span-3" placeholder="$0.00" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="room-status" className="text-right">
                  Status
                </Label>
                <Select>
                  <SelectTrigger id="room-status" className="col-span-3">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Save Room</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all">All Rooms</TabsTrigger>
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="occupied">Occupied</TabsTrigger>
            <TabsTrigger value="reserved">Reserved</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search rooms..."
                className="pl-8 w-[200px] md:w-[300px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="p-2">
                  <Label htmlFor="status-filter" className="text-xs">
                    Room Status
                  </Label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger id="status-filter">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-2">
                  <Label htmlFor="type-filter" className="text-xs">
                    Room Type
                  </Label>
                  <Select value={roomTypeFilter} onValueChange={setRoomTypeFilter}>
                    <SelectTrigger id="type-filter">
                      <SelectValue placeholder="Filter by type" />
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
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <TabsContent value="all">
          <Card>
            <CardHeader className="p-4">
              <CardTitle>All Rooms</CardTitle>
              <CardDescription>
                Showing {filteredRooms.length} of {rooms.length} rooms
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room #</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Floor</TableHead>
                    <TableHead className="hidden md:table-cell">Price</TableHead>
                    <TableHead className="hidden md:table-cell">Last Cleaned</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="font-medium">{room.id}</TableCell>
                      <TableCell>{room.type}</TableCell>
                      <TableCell>{getStatusBadge(room.status)}</TableCell>
                      <TableCell className="hidden md:table-cell">{room.floor}</TableCell>
                      <TableCell className="hidden md:table-cell">{room.price}</TableCell>
                      <TableCell className="hidden md:table-cell">{room.lastCleaned}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <ChevronDown className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Check className="mr-2 h-4 w-4" />
                              <span>Mark as Available</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <BedDouble className="mr-2 h-4 w-4" />
                              <span>Mark as Occupied</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Wrench className="mr-2 h-4 w-4" />
                              <span>Schedule Maintenance</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>Edit Room</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {["available", "occupied", "reserved", "maintenance"].map((status) => (
          <TabsContent key={status} value={status}>
            <Card>
              <CardHeader className="p-4">
                <CardTitle>{status.charAt(0).toUpperCase() + status.slice(1)} Rooms</CardTitle>
                <CardDescription>Showing {rooms.filter((room) => room.status === status).length} rooms</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Room #</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="hidden md:table-cell">Floor</TableHead>
                      <TableHead className="hidden md:table-cell">Price</TableHead>
                      <TableHead className="hidden md:table-cell">Last Cleaned</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rooms
                      .filter((room) => room.status === status)
                      .map((room) => (
                        <TableRow key={room.id}>
                          <TableCell className="font-medium">{room.id}</TableCell>
                          <TableCell>{room.type}</TableCell>
                          <TableCell className="hidden md:table-cell">{room.floor}</TableCell>
                          <TableCell className="hidden md:table-cell">{room.price}</TableCell>
                          <TableCell className="hidden md:table-cell">{room.lastCleaned}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <ChevronDown className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Check className="mr-2 h-4 w-4" />
                                  <span>Mark as Available</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <BedDouble className="mr-2 h-4 w-4" />
                                  <span>Mark as Occupied</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Wrench className="mr-2 h-4 w-4" />
                                  <span>Schedule Maintenance</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Edit Room</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

"use client"

import { useState } from "react"
import { BarChart3, Clock, Coffee, Download, Edit, MoreHorizontal, Plus, Search, Trash, Utensils } from "lucide-react"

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
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

export function RestaurantManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const menuItems = [
    {
      id: 1,
      name: "Continental Breakfast",
      category: "Breakfast",
      price: 25.0,
      description: "Assorted pastries, fresh fruit, yogurt, and coffee or tea",
      status: "available",
      popular: true,
    },
    {
      id: 2,
      name: "Eggs Benedict",
      category: "Breakfast",
      price: 18.0,
      description: "Poached eggs, Canadian bacon, English muffin, hollandaise sauce",
      status: "available",
      popular: false,
    },
    {
      id: 3,
      name: "Caesar Salad",
      category: "Lunch",
      price: 14.0,
      description: "Romaine lettuce, croutons, parmesan cheese, Caesar dressing",
      status: "available",
      popular: true,
    },
    {
      id: 4,
      name: "Club Sandwich",
      category: "Lunch",
      price: 16.0,
      description: "Turkey, bacon, lettuce, tomato, mayo on toasted bread",
      status: "available",
      popular: true,
    },
    {
      id: 5,
      name: "Filet Mignon",
      category: "Dinner",
      price: 42.0,
      description: "8oz filet, garlic mashed potatoes, seasonal vegetables",
      status: "available",
      popular: true,
    },
    {
      id: 6,
      name: "Grilled Salmon",
      category: "Dinner",
      price: 32.0,
      description: "Atlantic salmon, wild rice pilaf, asparagus",
      status: "available",
      popular: false,
    },
    {
      id: 7,
      name: "Chocolate Lava Cake",
      category: "Dessert",
      price: 12.0,
      description: "Warm chocolate cake with molten center, vanilla ice cream",
      status: "available",
      popular: true,
    },
    {
      id: 8,
      name: "Cheesecake",
      category: "Dessert",
      price: 10.0,
      description: "New York style cheesecake with berry compote",
      status: "out of stock",
      popular: false,
    },
    {
      id: 9,
      name: "House Red Wine",
      category: "Beverages",
      price: 12.0,
      description: "Glass of house Cabernet Sauvignon",
      status: "available",
      popular: false,
    },
    {
      id: 10,
      name: "Signature Cocktail",
      category: "Beverages",
      price: 15.0,
      description: "Vodka, elderflower liqueur, fresh lime, mint",
      status: "available",
      popular: true,
    },
  ]

  const orders = [
    {
      id: "ORD-001",
      room: "301",
      guest: "John Smith",
      items: "Continental Breakfast, Coffee",
      total: "$32.00",
      status: "delivered",
      time: "08:15 AM",
    },
    {
      id: "ORD-002",
      room: "205",
      guest: "Sarah Johnson",
      items: "Club Sandwich, Iced Tea",
      total: "$22.00",
      status: "preparing",
      time: "12:30 PM",
    },
    {
      id: "ORD-003",
      room: "512",
      guest: "Michael Brown",
      items: "Filet Mignon, House Red Wine",
      total: "$54.00",
      status: "pending",
      time: "07:45 PM",
    },
    {
      id: "ORD-004",
      room: "418",
      guest: "Emma Wilson",
      items: "Caesar Salad, Grilled Salmon, Sparkling Water",
      total: "$52.00",
      status: "delivered",
      time: "01:15 PM",
    },
    {
      id: "ORD-005",
      room: "107",
      guest: "David Lee",
      items: "Chocolate Lava Cake, Coffee",
      total: "$18.00",
      status: "delivered",
      time: "09:30 PM",
    },
  ]

  const filteredMenuItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    const matchesStatus = statusFilter === "all" || item.status === statusFilter

    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500">Available</Badge>
      case "out of stock":
        return <Badge variant="secondary">Out of Stock</Badge>
      case "delivered":
        return <Badge className="bg-green-500">Delivered</Badge>
      case "preparing":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            Preparing
          </Badge>
        )
      case "pending":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-500">
            Pending
          </Badge>
        )
      default:
        return <Badge>{status}</Badge>
    }
  }

  const categories = ["Breakfast", "Lunch", "Dinner", "Dessert", "Beverages"]
  const statuses = ["available", "out of stock"]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Restaurant Management</h1>
          <p className="text-muted-foreground">Manage menu items and room service orders</p>
        </div>
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Menu Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Menu Item</DialogTitle>
                <DialogDescription>
                  Enter the details for the new menu item. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="item-name">Item Name</Label>
                    <Input id="item-name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="item-price">Price</Label>
                    <Input id="item-price" placeholder="0.00" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="item-category">Category</Label>
                    <Select>
                      <SelectTrigger id="item-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="item-status">Status</Label>
                    <Select>
                      <SelectTrigger id="item-status">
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
                <div className="space-y-2">
                  <Label htmlFor="item-description">Description</Label>
                  <Textarea id="item-description" placeholder="Enter a description of the menu item" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Save Menu Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <BarChart3 className="mr-2 h-4 w-4" />
            View Analytics
          </Button>
        </div>
      </div>

      <Tabs defaultValue="menu" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <TabsList>
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="orders">Room Service Orders</TabsTrigger>
            <TabsTrigger value="reservations">Reservations</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search menu..."
                className="pl-8 w-[200px] md:w-[300px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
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
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        <TabsContent value="menu">
          <Card>
            <CardHeader className="p-4">
              <CardTitle>Menu Items</CardTitle>
              <CardDescription>
                Showing {filteredMenuItems.length} of {menuItems.length} menu items
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMenuItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.name}
                        {item.popular && (
                          <Badge variant="outline" className="ml-2 border-amber-500 text-amber-500">
                            Popular
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell className="hidden md:table-cell max-w-[300px] truncate">{item.description}</TableCell>
                      <TableCell>${item.price.toFixed(2)}</TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              <span>Edit Item</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              {item.status === "available" ? (
                                <>
                                  <span>Mark as Out of Stock</span>
                                </>
                              ) : (
                                <>
                                  <span>Mark as Available</span>
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash className="mr-2 h-4 w-4" />
                              <span>Delete Item</span>
                            </DropdownMenuItem>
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

        <TabsContent value="orders">
          <Card>
            <CardHeader className="p-4">
              <CardTitle>Room Service Orders</CardTitle>
              <CardDescription>Manage and track room service orders</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Room</TableHead>
                    <TableHead>Guest</TableHead>
                    <TableHead className="hidden md:table-cell">Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.room}</TableCell>
                      <TableCell>{order.guest}</TableCell>
                      <TableCell className="hidden md:table-cell max-w-[300px] truncate">{order.items}</TableCell>
                      <TableCell>{order.total}</TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                      <TableCell>{order.time}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>View Order Details</DropdownMenuItem>
                            <DropdownMenuItem>Update Status</DropdownMenuItem>
                            <DropdownMenuItem>Print Receipt</DropdownMenuItem>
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

        <TabsContent value="reservations">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Restaurant Reservations</CardTitle>
                <CardDescription>Manage dining reservations</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] flex items-center justify-center">
                <p className="text-muted-foreground">Reservation management content will appear here</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Restaurant Hours</CardTitle>
                <CardDescription>Configure restaurant operating hours</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Coffee className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Breakfast</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>6:30 AM - 10:30 AM</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Utensils className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Lunch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>12:00 PM - 2:30 PM</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Utensils className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Dinner</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>6:00 PM - 10:00 PM</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Coffee className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Room Service</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>24 Hours</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

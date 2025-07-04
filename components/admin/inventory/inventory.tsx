"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Edit, MoreHorizontal, Plus, Search, Trash } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// Sample inventory data
const initialInventory = [
  {
    id: "INV001",
    name: "Bath Towels",
    category: "Linens",
    quantity: 250,
    unit: "Piece",
    minStock: 50,
    supplier: "Luxury Linens Co.",
    location: "Main Storage",
    lastUpdated: "2023-05-10",
  },
  {
    id: "INV002",
    name: "Hand Soap",
    category: "Toiletries",
    quantity: 180,
    unit: "Bottle",
    minStock: 30,
    supplier: "Clean Supplies Inc.",
    location: "Main Storage",
    lastUpdated: "2023-05-12",
  },
  {
    id: "INV003",
    name: "Toilet Paper",
    category: "Toiletries",
    quantity: 320,
    unit: "Roll",
    minStock: 100,
    supplier: "Clean Supplies Inc.",
    location: "Main Storage",
    lastUpdated: "2023-05-08",
  },
  {
    id: "INV004",
    name: "Bed Sheets (Queen)",
    category: "Linens",
    quantity: 120,
    unit: "Set",
    minStock: 30,
    supplier: "Luxury Linens Co.",
    location: "Linen Room",
    lastUpdated: "2023-05-15",
  },
  {
    id: "INV005",
    name: "Shampoo",
    category: "Toiletries",
    quantity: 210,
    unit: "Bottle",
    minStock: 50,
    supplier: "Clean Supplies Inc.",
    location: "Main Storage",
    lastUpdated: "2023-05-11",
  },
  {
    id: "INV006",
    name: "Pillows",
    category: "Bedding",
    quantity: 85,
    unit: "Piece",
    minStock: 20,
    supplier: "Comfort Bedding Ltd.",
    location: "Linen Room",
    lastUpdated: "2023-05-09",
  },
  {
    id: "INV007",
    name: "Coffee Pods",
    category: "Food & Beverage",
    quantity: 450,
    unit: "Pod",
    minStock: 100,
    supplier: "Gourmet Supplies Co.",
    location: "Kitchen Storage",
    lastUpdated: "2023-05-14",
  },
  {
    id: "INV008",
    name: "Cleaning Solution",
    category: "Cleaning",
    quantity: 45,
    unit: "Bottle",
    minStock: 15,
    supplier: "Clean Supplies Inc.",
    location: "Maintenance Room",
    lastUpdated: "2023-05-13",
  },
]

export  function InventoryManagementPage() {
  const [inventory, setInventory] = useState(initialInventory)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isAddItemOpen, setIsAddItemOpen] = useState(false)
  const [isEditItemOpen, setIsEditItemOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "",
    minStock: "",
    supplier: "",
    location: "",
  })
  const [editItem, setEditItem] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "",
    minStock: "",
    supplier: "",
    location: "",
  })

  // Filter inventory based on search query and category
  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  // Get low stock items
  const lowStockItems = inventory.filter((item) => item.quantity <= item.minStock)

  // Get item by ID
  const getItemById = (id: string) => {
    return inventory.find((item) => item.id === id)
  }

  // Handle adding a new item
  const handleAddItem = () => {
    const itemToAdd = {
      id: `INV${Math.floor(1000 + Math.random() * 9000)}`,
      name: newItem.name,
      category: newItem.category,
      quantity: Number.parseInt(newItem.quantity),
      unit: newItem.unit,
      minStock: Number.parseInt(newItem.minStock),
      supplier: newItem.supplier,
      location: newItem.location,
      lastUpdated: new Date().toISOString().split("T")[0],
    }

    setInventory([...inventory, itemToAdd])
    setIsAddItemOpen(false)
    setNewItem({
      name: "",
      category: "",
      quantity: "",
      unit: "",
      minStock: "",
      supplier: "",
      location: "",
    })
  }

  // Handle editing an item
  const handleEditItem = () => {
    if (!selectedItem) return

    setInventory(
      inventory.map((item) =>
        item.id === selectedItem
          ? {
              ...item,
              name: editItem.name,
              category: editItem.category,
              quantity: Number.parseInt(editItem.quantity),
              unit: editItem.unit,
              minStock: Number.parseInt(editItem.minStock),
              supplier: editItem.supplier,
              location: editItem.location,
              lastUpdated: new Date().toISOString().split("T")[0],
            }
          : item,
      ),
    )
    setIsEditItemOpen(false)
    setSelectedItem(null)
  }

  // Handle deleting an item
  const handleDeleteItem = (itemId: string) => {
    setInventory(inventory.filter((item) => item.id !== itemId))
  }

  // Open edit dialog and populate with item data
  const openEditDialog = (itemId: string) => {
    const item = getItemById(itemId)
    if (!item) return

    setEditItem({
      name: item.name,
      category: item.category,
      quantity: item.quantity.toString(),
      unit: item.unit,
      minStock: item.minStock.toString(),
      supplier: item.supplier,
      location: item.location,
    })
    setSelectedItem(itemId)
    setIsEditItemOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">Manage hotel supplies, track stock levels, and order new items.</p>
        </div>
        <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Inventory Item</DialogTitle>
              <DialogDescription>Enter the details for the new inventory item.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="item-name">Item Name</Label>
                  <Input
                    id="item-name"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-category">Category</Label>
                  <Select
                    value={newItem.category}
                    onValueChange={(value) => setNewItem({ ...newItem, category: value })}
                  >
                    <SelectTrigger id="item-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Linens">Linens</SelectItem>
                      <SelectItem value="Toiletries">Toiletries</SelectItem>
                      <SelectItem value="Bedding">Bedding</SelectItem>
                      <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                      <SelectItem value="Cleaning">Cleaning</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                      <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="item-quantity">Quantity</Label>
                  <Input
                    id="item-quantity"
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-unit">Unit</Label>
                  <Input
                    id="item-unit"
                    value={newItem.unit}
                    onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-min-stock">Minimum Stock</Label>
                  <Input
                    id="item-min-stock"
                    type="number"
                    value={newItem.minStock}
                    onChange={(e) => setNewItem({ ...newItem, minStock: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="item-supplier">Supplier</Label>
                  <Input
                    id="item-supplier"
                    value={newItem.supplier}
                    onChange={(e) => setNewItem({ ...newItem, supplier: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item-location">Storage Location</Label>
                  <Input
                    id="item-location"
                    value={newItem.location}
                    onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddItemOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddItem}>Save Item</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {lowStockItems.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Low Stock Alert</AlertTitle>
          <AlertDescription>
            {lowStockItems.length} items are below minimum stock levels. Please reorder soon.
          </AlertDescription>
        </Alert>
      )}

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search inventory..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Linens">Linens</SelectItem>
            <SelectItem value="Toiletries">Toiletries</SelectItem>
            <SelectItem value="Bedding">Bedding</SelectItem>
            <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
            <SelectItem value="Cleaning">Cleaning</SelectItem>
            <SelectItem value="Maintenance">Maintenance</SelectItem>
            <SelectItem value="Office Supplies">Office Supplies</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Items</TabsTrigger>
          <TabsTrigger value="low-stock">Low Stock</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Min. Stock</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        {item.quantity} {item.unit}
                        {item.quantity <= item.minStock && (
                          <Badge variant="destructive" className="ml-2">
                            Low
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{item.minStock}</TableCell>
                      <TableCell>{item.supplier}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>{item.lastUpdated}</TableCell>
                      <TableCell className="text-right">
                        <Dialog open={isEditItemOpen && selectedItem === item.id} onOpenChange={setIsEditItemOpen}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => openEditDialog(item.id)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Item
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteItem(item.id)}>
                                <Trash className="mr-2 h-4 w-4" />
                                Delete Item
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                          <DialogContent className="sm:max-w-[600px]">
                            <DialogHeader>
                              <DialogTitle>Edit Inventory Item</DialogTitle>
                              <DialogDescription>Update the details for this inventory item.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-name">Item Name</Label>
                                  <Input
                                    id="edit-item-name"
                                    value={editItem.name}
                                    onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-category">Category</Label>
                                  <Select
                                    value={editItem.category}
                                    onValueChange={(value) => setEditItem({ ...editItem, category: value })}
                                  >
                                    <SelectTrigger id="edit-item-category">
                                      <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Linens">Linens</SelectItem>
                                      <SelectItem value="Toiletries">Toiletries</SelectItem>
                                      <SelectItem value="Bedding">Bedding</SelectItem>
                                      <SelectItem value="Food & Beverage">Food & Beverage</SelectItem>
                                      <SelectItem value="Cleaning">Cleaning</SelectItem>
                                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                                      <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-quantity">Quantity</Label>
                                  <Input
                                    id="edit-item-quantity"
                                    type="number"
                                    value={editItem.quantity}
                                    onChange={(e) => setEditItem({ ...editItem, quantity: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-unit">Unit</Label>
                                  <Input
                                    id="edit-item-unit"
                                    value={editItem.unit}
                                    onChange={(e) => setEditItem({ ...editItem, unit: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-min-stock">Minimum Stock</Label>
                                  <Input
                                    id="edit-item-min-stock"
                                    type="number"
                                    value={editItem.minStock}
                                    onChange={(e) => setEditItem({ ...editItem, minStock: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-supplier">Supplier</Label>
                                  <Input
                                    id="edit-item-supplier"
                                    value={editItem.supplier}
                                    onChange={(e) => setEditItem({ ...editItem, supplier: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-location">Storage Location</Label>
                                  <Input
                                    id="edit-item-location"
                                    value={editItem.location}
                                    onChange={(e) => setEditItem({ ...editItem, location: e.target.value })}
                                  />
                                </div>
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsEditItemOpen(false)}>
                                Cancel
                              </Button>
                              <Button onClick={handleEditItem}>Save Changes</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="low-stock">
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Items</CardTitle>
              <CardDescription>Items that need to be reordered soon</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Min. Stock</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        {item.quantity} {item.unit}
                        <Badge variant="destructive" className="ml-2">
                          Low
                        </Badge>
                      </TableCell>
                      <TableCell>{item.minStock}</TableCell>
                      <TableCell>{item.supplier}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" onClick={() => openEditDialog(item.id)}>
                          Update Stock
                        </Button>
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

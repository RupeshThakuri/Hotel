"use client"

import { useState, useEffect } from "react"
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
import { AlertCircle, Edit, MoreHorizontal, Plus, Search, Trash, Tag } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ApiService } from "@/components/api/apiService"
import type { Inventory, Category } from "@/types/index"
import { useToast } from "@/hooks/use-toast"

const initialInventory: Inventory[] = [
  {
    id: 1,
    inventory_code: "INV001",
    name: "Bath Towels",
    category_id: 1,
    category: { id: 1, name: "Linens" }, 
    quantity: 250,
    price: 15.99,
    unit: "Piece",
    min_stock: 50,
    supplier: "Luxury Linens Co.",
    location: "Main Storage",
  },
  {
    id: 2,
    inventory_code: "INV002",
    name: "Hand Soap",
    category_id: 2,
    category: { id: 2, name: "Linens" }, 
    quantity: 180,
    price: 3.5,
    unit: "Bottle",
    min_stock: 30,
    supplier: "Clean Supplies Inc.",
    location: "Main Storage",
  },
  {
    id: 3,
    inventory_code: "INV003",
    name: "Toilet Paper",
    category_id: 2,
    category: { id: 3, name: "Linens" }, 
    quantity: 320,
    price: 1.25,
    unit: "Roll",
    min_stock: 100,
    supplier: "Clean Supplies Inc.",
    location: "Main Storage",
  },
]

const categoryMap: Record<number, string> = {
  1: "Linens",
  2: "Toiletries",
  3: "Bedding",
  4: "Food & Beverage",
  5: "Cleaning",
  6: "Maintenance",
  7: "Office Supplies",
}

export function InventoryManagementPage() {
  const [inventory, setInventory] = useState<Inventory[]>(initialInventory)
  const [categories, setCategories] = useState<Category[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [isAddItemOpen, setIsAddItemOpen] = useState(false)
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false)
  const [isEditItemOpen, setIsEditItemOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const [newItem, setNewItem] = useState({
    inventory_code: "",
    name: "",
    category_id: "",
    quantity: "",
    price: "",
    unit: "",
    min_stock: "",
    supplier: "",
    location: "",
  })

  const [editItem, setEditItem] = useState({
    inventory_code: "",
    name: "",
    category_id: "",
    quantity: "",
    price: "",
    unit: "",
    min_stock: "",
    supplier: "",
    location: "",
  })

  const [newCategory, setNewCategory] = useState({
    name: "",
  })

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        console.log("[v0] Fetching inventory and categories data...")

        const [inventoryResponse, categoriesResponse] = await Promise.all([
          ApiService.getData("inventory"),
          ApiService.getData("category"),
        ])

        console.log("[v0] API Responses:", { inventoryResponse, categoriesResponse })

        let inventoryData: Inventory[]
        if (Array.isArray(inventoryResponse)) {
          inventoryData = inventoryResponse
        } else if (inventoryResponse && Array.isArray(inventoryResponse.data)) {
          inventoryData = inventoryResponse.data
        } else if (inventoryResponse && inventoryResponse.results && Array.isArray(inventoryResponse.results)) {
          inventoryData = inventoryResponse.results
        } else {
          console.warn("[v0] Unexpected inventory response structure, using fallback data")
          inventoryData = initialInventory
        }

        let categoriesData: Category[]
        if (Array.isArray(categoriesResponse)) {
          categoriesData = categoriesResponse
        } else if (categoriesResponse && Array.isArray(categoriesResponse.data)) {
          categoriesData = categoriesResponse.data
        } else if (categoriesResponse && categoriesResponse.results && Array.isArray(categoriesResponse.results)) {
          categoriesData = categoriesResponse.results
        } else {
          console.warn("[v0] Unexpected categories response structure, using fallback data")
          categoriesData = Object.entries(categoryMap).map(([id, name]) => ({ id: Number(id), name }))
        }

        setInventory(inventoryData)
        setCategories(categoriesData)
        console.log("[v0] Data loaded:", inventoryData.length, "items,", categoriesData.length, "categories")

        toast({
          title: "Success",
          description: `Loaded ${inventoryData.length} inventory items and ${categoriesData.length} categories`,
        })
      } catch (error) {
        console.error("[v0] Error fetching data:", error)
        setInventory(initialInventory)
        setCategories(Object.entries(categoryMap).map(([id, name]) => ({ id: Number(id), name })))
        toast({
          title: "Error",
          description: "Failed to load data. Using offline data.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [toast])

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.inventory_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.supplier && item.supplier.toLowerCase().includes(searchQuery.toLowerCase()))

    const itemCategory =
      categories.find((cat) => cat.id === item.category_id)?.name || categoryMap[item.category_id] || "Unknown"
    const matchesCategory = categoryFilter === "all" || itemCategory === categoryFilter

    return matchesSearch && matchesCategory
  })

  const lowStockItems = inventory.filter((item) => item.quantity <= item.min_stock)

  const getItemById = (id: number) => {
    return inventory.find((item) => item.id === id)
  }

  const handleAddItem = async () => {
    if (!newItem.name || !newItem.category_id || !newItem.quantity) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      console.log("[v0] Adding new inventory item:", newItem)

      const itemToAdd = {
        inventory_code: newItem.inventory_code || `INV${Date.now()}`,
        name: newItem.name,
        category_id: Number.parseInt(newItem.category_id),
        quantity: Number.parseInt(newItem.quantity),
        price: Number.parseFloat(newItem.price) || 0,
        unit: newItem.unit,
        min_stock: Number.parseInt(newItem.min_stock) || 0,
        supplier: newItem.supplier,
        location: newItem.location,
      }

      const response = await ApiService.createData("inventory", itemToAdd)
      console.log("[v0] Item added successfully:", response)

      const newInventoryItem: Inventory = {
        id: response.id || Date.now(),
        ...itemToAdd,
      }

      setInventory([...inventory, newInventoryItem])
      setIsAddItemOpen(false)

      setNewItem({
        inventory_code: "",
        name: "",
        category_id: "",
        quantity: "",
        price: "",
        unit: "",
        min_stock: "",
        supplier: "",
        location: "",
      })

      toast({
        title: "Success",
        description: "Inventory item added successfully",
      })
    } catch (error) {
      console.error("[v0] Error adding item:", error)
      toast({
        title: "Error",
        description: "Failed to add inventory item",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEditItem = async () => {
    if (!selectedItem) return

    setLoading(true)
    try {
      console.log("[v0] Updating inventory item:", selectedItem, editItem)

      const itemToUpdate = {
        inventory_code: editItem.inventory_code,
        name: editItem.name,
        category_id: Number.parseInt(editItem.category_id),
        quantity: Number.parseInt(editItem.quantity),
        price: Number.parseFloat(editItem.price) || 0,
        unit: editItem.unit,
        min_stock: Number.parseInt(editItem.min_stock) || 0,
        supplier: editItem.supplier,
        location: editItem.location,
      }

      await ApiService.updateData(`inventory/${selectedItem}`, itemToUpdate)
      console.log("[v0] Item updated successfully")

      setInventory(inventory.map((item) => (item.id === selectedItem ? { ...item, ...itemToUpdate } : item)))

      setIsEditItemOpen(false)
      setSelectedItem(null)

      toast({
        title: "Success",
        description: "Inventory item updated successfully",
      })
    } catch (error) {
      console.error("[v0] Error updating item:", error)
      toast({
        title: "Error",
        description: "Failed to update inventory item",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteItem = async (itemId: number) => {
    setLoading(true)
    try {
      console.log("[v0] Deleting inventory item:", itemId)

      await ApiService.deleteData(`inventory/${itemId}`)
      console.log("[v0] Item deleted successfully")

      setInventory(inventory.filter((item) => item.id !== itemId))

      toast({
        title: "Success",
        description: "Inventory item deleted successfully",
      })
    } catch (error) {
      console.error("[v0] Error deleting item:", error)
      toast({
        title: "Error",
        description: "Failed to delete inventory item",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddCategory = async () => {
    if (!newCategory.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a category name",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      console.log("[v0] Adding new category:", newCategory)

      const response = await ApiService.createData("category", { name: newCategory.name.trim() })
      console.log("[v0] Category added successfully:", response)

      const newCategoryItem: Category = {
        id: response.id || Date.now(),
        name: newCategory.name.trim(),
      }

      setCategories([...categories, newCategoryItem])
      setIsAddCategoryOpen(false)

      setNewCategory({ name: "" })

      toast({
        title: "Success",
        description: "Category added successfully",
      })
    } catch (error) {
      console.error("[v0] Error adding category:", error)
      toast({
        title: "Error",
        description: "Failed to add category",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const openEditDialog = (itemId: number) => {
    const item = getItemById(itemId)
    if (!item) return

    setEditItem({
      inventory_code: item.inventory_code,
      name: item.name,
      category_id: item.category_id.toString(),
      quantity: item.quantity.toString(),
      price: item.price.toString(),
      unit: item.unit,
      min_stock: item.min_stock.toString(),
      supplier: item.supplier,
      location: item.location,
    })
    setSelectedItem(itemId)
    setIsEditItemOpen(true)
  }

  if (loading && inventory.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading inventory...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">Manage hotel supplies, track stock levels, and order new items.</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" disabled={loading}>
                <Tag className="mr-2 h-4 w-4" />
                Add Categories
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Add New Category</DialogTitle>
                <DialogDescription>Enter the name for the new inventory category.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="category-name">Category Name *</Label>
                  <Input
                    id="category-name"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ name: e.target.value })}
                    placeholder="e.g., Electronics, Furniture"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddCategoryOpen(false)} disabled={loading}>
                  Cancel
                </Button>
                <Button onClick={handleAddCategory} disabled={loading}>
                  {loading ? "Saving..." : "Save Category"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
            <DialogTrigger asChild>
              <Button disabled={loading}>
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
                    <Label htmlFor="item-code">Inventory Code</Label>
                    <Input
                      id="item-code"
                      value={newItem.inventory_code}
                      onChange={(e) => setNewItem({ ...newItem, inventory_code: e.target.value })}
                      placeholder="Auto-generated if empty"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="item-name">Item Name *</Label>
                    <Input
                      id="item-name"
                      value={newItem.name}
                      onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="item-category">Category *</Label>
                    <Select
                      value={newItem.category_id}
                      onValueChange={(value) => setNewItem({ ...newItem, category_id: value })}
                    >
                      <SelectTrigger id="item-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id.toString()}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="item-price">Price</Label>
                    <Input
                      id="item-price"
                      type="number"
                      step="0.01"
                      value={newItem.price}
                      onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="item-quantity">Quantity *</Label>
                    <Input
                      id="item-quantity"
                      type="number"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                      required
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
                      value={newItem.min_stock}
                      onChange={(e) => setNewItem({ ...newItem, min_stock: e.target.value })}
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
                <Button variant="outline" onClick={() => setIsAddItemOpen(false)} disabled={loading}>
                  Cancel
                </Button>
                <Button onClick={handleAddItem} disabled={loading}>
                  {loading ? "Saving..." : "Save Item"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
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
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.name}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Items ({filteredInventory.length})</TabsTrigger>
          <TabsTrigger value="low-stock">Low Stock ({lowStockItems.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Min. Stock</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.inventory_code}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        {categories.find((cat) => cat.id === item.category_id)?.name ||
                          categoryMap[item.category_id] ||
                          "Unknown"}
                      </TableCell>
                      <TableCell>
                        {item.quantity} {item.unit}
                        {item.quantity <= item.min_stock && (
                          <Badge variant="destructive" className="ml-2">
                            Low
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>Rs. {item.price.toFixed(2)}</TableCell>
                      <TableCell>{item.min_stock}</TableCell>
                      <TableCell>{item.supplier}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right">
                        <Dialog open={isEditItemOpen && selectedItem === item.id} onOpenChange={setIsEditItemOpen}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0" disabled={loading}>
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
                                  <Label htmlFor="edit-item-code">Inventory Code</Label>
                                  <Input
                                    id="edit-item-code"
                                    value={editItem.inventory_code}
                                    onChange={(e) => setEditItem({ ...editItem, inventory_code: e.target.value })}
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-name">Item Name</Label>
                                  <Input
                                    id="edit-item-name"
                                    value={editItem.name}
                                    onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-category">Category</Label>
                                  <Select
                                    value={editItem.category_id}
                                    onValueChange={(value) => setEditItem({ ...editItem, category_id: value })}
                                  >
                                    <SelectTrigger id="edit-item-category">
                                      <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {categories.map((category) => (
                                        <SelectItem key={category.id} value={category.id.toString()}>
                                          {category.name}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="edit-item-price">Price</Label>
                                  <Input
                                    id="edit-item-price"
                                    type="number"
                                    step="0.01"
                                    value={editItem.price}
                                    onChange={(e) => setEditItem({ ...editItem, price: e.target.value })}
                                  />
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
                                    value={editItem.min_stock}
                                    onChange={(e) => setEditItem({ ...editItem, min_stock: e.target.value })}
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
                              <Button variant="outline" onClick={() => setIsEditItemOpen(false)} disabled={loading}>
                                Cancel
                              </Button>
                              <Button onClick={handleEditItem} disabled={loading}>
                                {loading ? "Saving..." : "Save Changes"}
                              </Button>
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
                    <TableHead>Code</TableHead>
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
                      <TableCell className="font-medium">{item.inventory_code}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        {categories.find((cat) => cat.id === item.category_id)?.name ||
                          categoryMap[item.category_id] ||
                          "Unknown"}
                      </TableCell>
                      <TableCell>
                        {item.quantity} {item.unit}
                        <Badge variant="destructive" className="ml-2">
                          Low
                        </Badge>
                      </TableCell>
                      <TableCell>{item.min_stock}</TableCell>
                      <TableCell>{item.supplier}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" onClick={() => openEditDialog(item.id)} disabled={loading}>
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

"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash, ShoppingCart, Save, Search } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Item, Inventory } from "@/types"
import { ApiService } from "@/components/api/apiService"

interface ItemsManagerProps {
  roomID?: number
  menuItems?: Inventory[]
  setRoomItems?: React.Dispatch<React.SetStateAction<Item[]>>
  setTotalPrice?: React.Dispatch<React.SetStateAction<number>>
  onItemsChange?: (items: Item[], totals: { totalItems: number; totalPrice: number }) => void
}

const ItemsManager: React.FC<ItemsManagerProps> = ({ 
  roomID, 
  menuItems = [], 
  onItemsChange, 
  setTotalPrice, 
  setRoomItems 
}) => {
  const [items, setItems] = useState<Item[]>([])
  const [newItemCollection, setNewItemCollection] = useState<Item[]>([])
  const [newItem, setNewItem] = useState<{ item_name: string; price: string; quantity: string }>({
    item_name: "",
    price: "",
    quantity: "1",
  })
  const [showDropdown, setShowDropdown] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  const dropdownRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load items from api
  useEffect(() => {
    const fetchItems = async () => {
      if (!roomID) return

      try {
        const savedItems = await ApiService.showData("items", roomID)
        if (Array.isArray(savedItems)) {
          setItems(savedItems)
          if (setRoomItems) {
            setRoomItems(savedItems)
          }
        } else {
          setItems([])
        }
      } catch (error) {
        console.error("Error loading items from API:", error)
        setItems([])
      }
    }

    fetchItems()
  }, [roomID, setRoomItems])

  // Calculate totals
  const totalItems =
    items.reduce((sum, item) => sum + item.quantity, 0) +
    newItemCollection.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice =
    items.reduce((sum, item) => sum + item.price * item.quantity, 0) +
    newItemCollection.reduce((sum, item) => sum + item.price * item.quantity, 0)
  
  useEffect(() => {
    if (setTotalPrice) {
      setTotalPrice(totalPrice)
    }
  }, [totalPrice, setTotalPrice])

  // Notify parent component of changes
  useEffect(() => {
    if (onItemsChange) {
      onItemsChange([...items, ...newItemCollection], { totalItems, totalPrice })
    }
  }, [items, newItemCollection, totalItems, totalPrice, onItemsChange])

  // Handle search/filter
  const [filteredItems, setFilteredItems] = useState<Inventory[]>([])

  const handleItemNameChange = (value: string) => {
    setNewItem((prev) => ({ ...prev, item_name: value }))

    if (value.trim() && menuItems && menuItems.length > 0) {
      const filtered = menuItems.filter(
        (item) =>
          item.name?.toLowerCase().includes(value.toLowerCase())
      )
      setFilteredItems(filtered)
      setShowDropdown(true)
    } else {
      setFilteredItems([])
      setShowDropdown(false)
    }
  }

  // Handle dropdown item selection
  const handleSelectMenuItem = (selectedItem: Inventory) => {
    setNewItem({
      item_name: selectedItem.name || "",
      price: selectedItem.price.toString(), 
      quantity: "1",
    })
    setShowDropdown(false)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const addItem = () => {
    if (!newItem.item_name.trim() || !newItem.price.trim() || !newItem.quantity.trim()) {
      alert("Please fill all item fields to add an item.")
      return
    }
    const parsedPrice = Number.parseFloat(newItem.price)
    const parsedQty = Number.parseInt(newItem.quantity)
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      alert("Invalid price")
      return
    }
    if (isNaN(parsedQty) || parsedQty <= 0) {
      alert("Invalid quantity")
      return
    }

    const newItemToAdd: Item = {
      id: Date.now(), 
      item_name: newItem.item_name.trim(),
      price: parsedPrice,
      quantity: parsedQty,
      total_amount: parsedPrice * parsedQty,
      room_id: roomID,
      inventory_id: menuItems.find((item) => item.name === newItem.item_name)?.id,
    }

    setNewItemCollection((prev) => [
      ...prev, newItemToAdd,
    ])

    setNewItem({ item_name: "", price: "", quantity: "1" })
    setIsSaved(false)
  }

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
    setNewItemCollection((prev) => prev.filter((item) => item.id !== id))
    setIsSaved(false)
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return

    // Check if item is in existing items
    const existingItem = items.find((item) => item.id === id)
    if (existingItem) {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity, total_amount: item.price * quantity } : item)),
      )
    } else {
      // Check if item is in new collection
      setNewItemCollection((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity, total_amount: item.price * quantity } : item)),
      )
    }
    setIsSaved(false)
  }

  const saveChanges = async () => {
    if (newItemCollection.length === 0) {
      alert("No new items to save.")
      return
    }

    try {
      const response = await ApiService.createData("items", JSON.stringify(newItemCollection))
      if (response) {
        // Refresh items from API
        if (roomID) {
          const updatedItems = await ApiService.showData("items", roomID)
          setItems(Array.isArray(updatedItems) ? updatedItems : [])
        }
        setNewItemCollection([])
        setIsSaved(true)

        // Dispatch custom event to notify other components
        window.dispatchEvent(
          new CustomEvent("roomItemsUpdated", {
            detail: { roomID, items: [...items, ...newItemCollection], totals: { totalItems, totalPrice } },
          }),
        )

        setTimeout(() => setIsSaved(false), 2000)
      }
    } catch (error) {
      console.error("Error saving items:", error)
      alert("Error saving items. Please try again.")
    }
  }

  const allItems = [...items, ...newItemCollection]

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label className="text-base font-semibold">
          Add Items & Services {roomID !== null && roomID !== undefined && `- Room ${roomID}`}
        </Label>

        <div className="relative" ref={dropdownRef}>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-6 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  ref={inputRef}
                  placeholder="Search or type item name..."
                  value={newItem.item_name}
                  onChange={(e) => handleItemNameChange(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Dropdown */}
              {showDropdown && filteredItems.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      onClick={() => handleSelectMenuItem(item)}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-sm">{item.name}</div>
                          <div className="text-xs text-muted-foreground">Category: {item.category_id}</div>
                        </div>
                        <div className="text-sm font-semibold">Rs.{item.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="col-span-3">
              <Input
                placeholder="Price"
                type="number"
                step="0.01"
                value={newItem.price}
                onChange={(e) => setNewItem((prev) => ({ ...prev, price: e.target.value }))}
              />
            </div>

            <div className="col-span-2">
              <Input
                placeholder="Qty"
                type="number"
                min="1"
                value={newItem.quantity}
                onChange={(e) => setNewItem((prev) => ({ ...prev, quantity: e.target.value }))}
              />
            </div>

            <div className="col-span-1">
              <Button onClick={addItem} size="icon" className="w-full h-10">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {allItems.length > 0 && (
        <div className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center">Qty</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.item_name}</TableCell>
                  <TableCell className="text-right">Rs.{item.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    Rs.{(item.price * item.quantity).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Elegant Total Summary */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2 text-blue-800">
                <ShoppingCart className="h-5 w-5" />
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-blue-200">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {totalItems}
                  </Badge>
                  <span className="font-medium text-blue-800">Total Items</span>
                </div>
                <span className="text-lg font-bold text-blue-900">Rs.{totalPrice.toFixed(2)}</span>
              </div>

              {newItemCollection.length > 0 && (
                <Button
                  onClick={saveChanges}
                  className={`w-full ${isSaved ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}`}
                  disabled={isSaved}
                >
                  <Save className="mr-2 h-4 w-4" />
                  {isSaved ? "Changes Saved!" : "Save Changes"}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default ItemsManager

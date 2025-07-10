// components/items-manager.tsx
"use client"

import React, { useState } from "react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash, ShoppingCart } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export interface Item {
  id: number
  name: string
  price: number
  quantity: number
}

interface ItemsManagerProps {
  // Optional initial items or handlers could be added here to lift state up if needed
}

const menuItems = [
  { id: "food-1", name: "Continental Breakfast", price: 25.0, category: "Food" },
  { id: "food-2", name: "Lunch Special", price: 35.0, category: "Food" },
  { id: "food-3", name: "Dinner - Chef's Special", price: 55.0, category: "Food" },
  { id: "food-4", name: "Gourmet Dessert", price: 18.0, category: "Food" },
  { id: "drink-1", name: "House Wine (Bottle)", price: 45.0, category: "Beverage" },
  { id: "drink-2", name: "Premium Cocktail", price: 15.0, category: "Beverage" },
  { id: "service-1", name: "Laundry Service", price: 30.0, category: "Service" },
  { id: "service-2", name: "Premium Wi-Fi", price: 15.0, category: "Service" },
  { id: "service-3", name: "Spa Treatment", price: 120.0, category: "Service" },
]

const ItemsManager: React.FC<ItemsManagerProps> = () => {
  const [items, setItems] = useState<Item[]>([
    { id: 1, name: "Room Service - Dinner", price: 85.0, quantity: 1 },
    { id: 2, name: "Premium Wi-Fi", price: 15.0, quantity: 1 },
  ])

  const [newItem, setNewItem] = useState<{ name: string; price: string; quantity: string }>({
    name: "",
    price: "",
    quantity: "1",
  })

  const addItem = () => {
    if (!newItem.name.trim() || !newItem.price.trim() || !newItem.quantity.trim()) {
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

    setItems((prev) => [
      ...prev,
      {
        id: prev.length ? prev[prev.length - 1].id + 1 : 1,
        name: newItem.name.trim(),
        price: parsedPrice,
        quantity: parsedQty,
      },
    ])
    setNewItem({ name: "", price: "", quantity: "1" })
  }

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }

  return (
    <div>
      <div className="space-y-2">
        <Label>Add Items</Label>
        <div className="flex items-center space-x-2">
          <Select
            onValueChange={(value) => {
              if (value === "custom") {
                setNewItem({ name: "", price: "", quantity: "1" })
                return
              }
              const selected = menuItems.find((i) => i.id === value)
              if (selected) {
                setNewItem({
                  name: selected.name,
                  price: selected.price.toString(),
                  quantity: "1",
                })
              }
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select menu item" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="custom">Custom Item</SelectItem>
              {menuItems.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name} - {item.price.toFixed(2)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-12 gap-2 mt-2">
          <div className="col-span-6">
            <Label htmlFor="item-name" className="sr-only">
              Item Name
            </Label>
            <Input
              id="item-name"
              placeholder="Item name"
              value={newItem.name}
              onChange={(e) => setNewItem((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="col-span-3">
            <Label htmlFor="item-price" className="sr-only">
              Price
            </Label>
            <Input
              id="item-price"
              placeholder="Price"
              value={newItem.price}
              onChange={(e) => setNewItem((prev) => ({ ...prev, price: e.target.value }))}
            />
          </div>
          <div className="col-span-2">
            <Label htmlFor="item-quantity" className="sr-only">
              Quantity
            </Label>
            <Input
              id="item-quantity"
              placeholder="Qty"
              value={newItem.quantity}
              onChange={(e) => setNewItem((prev) => ({ ...prev, quantity: e.target.value }))}
            />
          </div>
          <div className="col-span-1 flex items-center">
            <Button onClick={addItem} size="icon" className="w-full">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-center">Qty</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.name}</TableCell>
              <TableCell className="text-right">{item.price.toFixed(2)}</TableCell>
              <TableCell>
                <div className="flex items-center justify-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-6 w-6 p-0"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-6 w-6 p-0"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </TableCell>
              <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                  <Trash className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default ItemsManager
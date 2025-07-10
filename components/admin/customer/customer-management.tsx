"use client"

import { useState, useEffect } from "react"

import { Download, MoreHorizontal, Search, SlidersHorizontal, Trash, UserPlus, Undo, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
import { Switch } from "@/components/ui/switch"
import type { Customer } from "@/types"
import { useRouter } from "next/navigation"
import { CustomerDetailsDialog } from "@/components/admin/customer/customer-details-dialog"; // adjust path if needed




export function CustomerManagement({ customerId }: { customerId: number }) {
  const [searchQuery, setSearchQuery] = useState("")

  const [viewMode, setViewMode] = useState<"active" | "deleted">("active")
  const router = useRouter()


  const [customers, setCustomers] = useState<Customer[]>([]);
  // Mock customer data - would be replaced with API calls



  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    isVip: false,
    address: "",
    city: "",
    country: "",
    postalCode: "",
    notes: "",

  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);

  const handleViewDetails = (customerId: number) => {
    setSelectedCustomerId(customerId);
    setDialogOpen(true);

  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id.replace("customer-", "")]: value }));
  };

  const handleVipToggle = () => {
    setFormData((prev) => ({ ...prev, isVip: !prev.isVip }));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        status: formData.isVip ? 'VIP' : 'Regular',
        address: formData.address,
        city: formData.city,
        country: formData.country,
        postal_code: formData.postalCode,
        notes: formData.notes,
      };

      const response = await fetch("http://localhost:8000/api/customers", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert("Customer saved successfully!");
      } else {
        const error = await response.json();
        console.error(error);
        alert("Failed to save customer: " + JSON.stringify(error.errors));
      }
    } catch (err) {
      alert("An error occurred: " + (err as Error).message);
    }
  };


  useEffect(() => {
    fetch("http://localhost:8000/api/customers")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched customers:", data);
        if (Array.isArray(data)) {
          setCustomers(data);
        } else {
          console.error("Unexpected API response format", data);
        }

      })
      .catch((err) => {
        console.error("Error fetching customers:", err);

      }); 
  }, []);

  const handleDelete = async (customerId: number) => {
    try {
      await fetch(`http://localhost:8000/api/customers/${customerId}`, {
        method: "DELETE",
      });
      setCustomers(customers.filter((customer) => customer.id !== customerId));
    } catch (err) {
      console.error("Error deleting customer:", err);
    }
  };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Management</h1>
          <p className="text-muted-foreground">Manage hotel guests and their information</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>
                Enter the details for the new customer. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-full_name">Full Name</Label>
                  <Input id="customer-full_name" placeholder="John Smith" value={formData.full_name} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-email">Email</Label>
                  <Input id="customer-email" type="email" placeholder="john.smith@example.com" value={formData.email} onChange={handleChange} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-phone">Phone</Label>
                  <Input id="customer-phone" placeholder="(123) 456-7890" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-vip">Status</Label>
                  <div className="flex items-center space-x-2">
                    <Switch id="customer-vip" checked={formData.isVip} onCheckedChange={handleVipToggle} />
                    <Label htmlFor="customer-vip">VIP Customer</Label>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-address">Address</Label>
                <Input id="customer-address" placeholder="123 Main St" value={formData.address} onChange={handleChange} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer-city">City</Label>
                  <Input id="customer-city" placeholder="New York" value={formData.city} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-country">Country</Label>
                  <Input id="customer-country" placeholder="USA" value={formData.country} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customer-postalCode">Postal Code</Label>
                  <Input id="customer-postalCode" placeholder="10001" value={formData.postalCode} onChange={handleChange} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-notes">Notes</Label>
                <Textarea
                  id="customer-notes"
                  placeholder="Any special preferences or information about this customer"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSubmit}>Save Customer</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <Tabs defaultValue="customers" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <TabsList>
              <TabsTrigger value="customers" onClick={() => setViewMode("active")}>
                Customers
              </TabsTrigger>

            </TabsList>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 md:flex-none">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search customers..."
                  className="pl-8 w-full md:w-[300px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>





            </div>
          </div>

          <TabsContent value="customers" className="mt-4">
            <Card>
              <CardHeader className="p-4">
                <CardTitle>All Customers</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead className="hidden md:table-cell">Location</TableHead>


                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customers.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={`/placeholder.svg?height=40&width=40`} alt={customer.full_name} />
                              <AvatarFallback>
                                {customer.full_name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{customer.full_name}</p>
                              {customer.vip && <Badge className="bg-amber-500">VIP</Badge>}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col text-sm">
                            <span>{customer.email}</span>
                            <span className="text-muted-foreground">{customer.phone}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {customer.city}, {customer.country}
                        </TableCell>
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
                              <DropdownMenuItem onClick={() => handleViewDetails(customer.id)}>
                                View Details
                              </DropdownMenuItem>
                              <CustomerDetailsDialog
                                open={dialogOpen}
                                onOpenChange={setDialogOpen}
                                customerId={selectedCustomerId}
                              />
                              <DropdownMenuItem>Edit Customer</DropdownMenuItem>
                              <DropdownMenuItem>Make Reservation</DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDelete(customer.id)}>
                                <Trash className="mr-2 h-4 w-4" />
                                <span>Delete Customer</span>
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

        </Tabs>
      </div>
    </div>
  )
}

function addMonths(date: Date, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

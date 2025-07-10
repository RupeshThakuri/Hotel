"use client"

import { useState } from "react"
import { Check, ChevronDown, Shield, Users } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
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
import type { User, UserRole, Permission } from "@/types"

export function RoleManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: "u1",
      name: "Admin User",
      email: "admin@grandluxury.com",
      role: "admin",
      permissions: [
        "view:dashboard",
        "view:rooms",
        "manage:rooms",
        "view:customers",
        "manage:customers",
        "view:transactions",
        "manage:transactions",
        "view:employees",
        "manage:employees",
        "view:restaurant",
        "manage:restaurant",
      ],
      createdAt: "2022-01-01",
      updatedAt: "2023-01-01",
    },
    {
      id: "u2",
      name: "Receptionist",
      email: "reception@grandluxury.com",
      role: "receptionist",
      permissions: ["view:dashboard", "view:rooms", "view:customers", "view:transactions"],
      createdAt: "2022-06-15",
      updatedAt: "2023-02-10",
    },
    {
      id: "u3",
      name: "Manager User",
      email: "manager@grandluxury.com",
      role: "manager",
      permissions: [
        "view:dashboard",
        "view:rooms",
        "manage:rooms",
        "view:customers",
        "view:transactions",
        "view:employees",
        "view:restaurant",
      ],
      createdAt: "2022-03-22",
      updatedAt: "2023-01-15",
    },
    {
      id: "u4",
      name: "Restaurant Staff",
      email: "restaurant@grandluxury.com",
      role: "staff",
      permissions: ["view:dashboard", "view:restaurant", "manage:restaurant"],
      createdAt: "2022-08-05",
      updatedAt: "2022-12-20",
    },
  ])

  const [roles, setRoles] = useState<
    {
      name: UserRole
      description: string
      permissions: Permission[]
    }[]
  >([
    {
      name: "admin",
      description: "Full access to all system features",
      permissions: [
        "view:dashboard",
        "view:rooms",
        "manage:rooms",
        "view:customers",
        "manage:customers",
        "view:transactions",
        "manage:transactions",
        "view:employees",
        "manage:employees",
        "view:restaurant",
        "manage:restaurant",
      ],
    },
    {
      name: "manager",
      description: "Access to most features except sensitive employee data",
      permissions: [
        "view:dashboard",
        "view:rooms",
        "manage:rooms",
        "view:customers",
        "view:transactions",
        "view:employees",
        "view:restaurant",
      ],
    },
    {
      name: "receptionist",
      description: "Access to guest and room information",
      permissions: ["view:dashboard", "view:rooms", "view:customers", "view:transactions"],
    },
    {
      name: "staff",
      description: "Limited access based on department",
      permissions: ["view:dashboard"],
    },
  ])

  const allPermissions: { id: Permission; name: string; description: string; category: string }[] = [
    {
      id: "view:dashboard",
      name: "View Dashboard",
      description: "Can view the main dashboard",
      category: "Dashboard",
    },
    {
      id: "view:rooms",
      name: "View Rooms",
      description: "Can view room information",
      category: "Rooms",
    },
    {
      id: "manage:rooms",
      name: "Manage Rooms",
      description: "Can create, edit, and delete rooms",
      category: "Rooms",
    },
    {
      id: "view:customers",
      name: "View Customers",
      description: "Can view customer information",
      category: "Customers",
    },
    {
      id: "manage:customers",
      name: "Manage Customers",
      description: "Can create, edit, and delete customers",
      category: "Customers",
    },
    {
      id: "view:transactions",
      name: "View Transactions",
      description: "Can view transaction information",
      category: "Transactions",
    },
    {
      id: "manage:transactions",
      name: "Manage Transactions",
      description: "Can create, edit, and delete transactions",
      category: "Transactions",
    },
    {
      id: "view:employees",
      name: "View Employees",
      description: "Can view employee information",
      category: "Employees",
    },
    {
      id: "manage:employees",
      name: "Manage Employees",
      description: "Can create, edit, and delete employees",
      category: "Employees",
    },
    {
      id: "view:restaurant",
      name: "View Restaurant",
      description: "Can view restaurant information",
      category: "Restaurant",
    },
    {
      id: "manage:restaurant",
      name: "Manage Restaurant",
      description: "Can create, edit, and delete restaurant items",
      category: "Restaurant",
    },
  ]

  // Get unique permission categories
  const permissionCategories = [...new Set(allPermissions.map((p) => p.category))]

  const getUsersByRole = (role: UserRole) => {
    return users.filter((user) => user.role === role)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Role Management</h1>
        <p className="text-muted-foreground">Manage user roles and permissions</p>
      </div>

      <Tabs defaultValue="roles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="roles">
            <Shield className="mr-2 h-4 w-4" />
            Roles
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="mr-2 h-4 w-4" />
            Users
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {roles.map((role) => (
              <Card key={role.name}>
                <CardHeader className="pb-2">
                  <CardTitle className="capitalize">{role.name}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Permissions: {role.permissions.length}</div>
                    <div className="text-sm text-muted-foreground">Users: {getUsersByRole(role.name).length}</div>
                    <div className="mt-4 flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="w-full">
                            Edit Role
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-[600px]">
                          <DialogHeader>
                            <DialogTitle className="capitalize">Edit {role.name} Role</DialogTitle>
                            <DialogDescription>
                              Modify permissions for this role. Changes will affect all users with this role.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="py-4 space-y-4">
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="role-name">Role Name</Label>
                                <Input id="role-name" defaultValue={role.name} className="capitalize" disabled />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="role-description">Description</Label>
                                <Input id="role-description" defaultValue={role.description} />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label>Permissions</Label>
                              <div className="border rounded-md">
                                {permissionCategories.map((category) => (
                                  <div key={category} className="border-b last:border-b-0">
                                    <div className="p-3 bg-muted/50 font-medium text-sm">{category}</div>
                                    <div className="p-3 space-y-3">
                                      {allPermissions
                                        .filter((p) => p.category === category)
                                        .map((permission) => (
                                          <div key={permission.id} className="flex items-start space-x-3">
                                            <Checkbox
                                              id={`permission-${permission.id}`}
                                              defaultChecked={role.permissions.includes(permission.id)}
                                            />
                                            <div className="grid gap-0.5">
                                              <Label
                                                htmlFor={`permission-${permission.id}`}
                                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                              >
                                                {permission.name}
                                              </Label>
                                              <p className="text-xs text-muted-foreground">{permission.description}</p>
                                            </div>
                                          </div>
                                        ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button type="submit">Save Changes</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Permissions</CardTitle>
              <CardDescription>Manage individual user permissions and roles</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell className="capitalize">{user.role}</TableCell>
                      <TableCell>{user.permissions.length} permissions</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-[600px]">
                            <DialogHeader>
                              <DialogTitle>Edit User Permissions</DialogTitle>
                              <DialogDescription>Modify role and permissions for {user.name}</DialogDescription>
                            </DialogHeader>
                            <div className="py-4 space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="user-name">Name</Label>
                                  <Input id="user-name" defaultValue={user.name} />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="user-email">Email</Label>
                                  <Input id="user-email" defaultValue={user.email} />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="user-role">Role</Label>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="w-full justify-between capitalize">
                                      {user.role}
                                      <ChevronDown className="h-4 w-4 ml-2 opacity-50" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent className="w-[200px]">
                                    <DropdownMenuLabel>Select Role</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {roles.map((role) => (
                                      <DropdownMenuItem key={role.name} className="capitalize">
                                        {role.name === user.role && <Check className="mr-2 h-4 w-4" />}
                                        <span className={role.name === user.role ? "ml-0" : "ml-6"}>{role.name}</span>
                                      </DropdownMenuItem>
                                    ))}
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <Label>Custom Permissions</Label>
                                  <div className="text-sm text-muted-foreground">Override role permissions</div>
                                </div>
                                <div className="border rounded-md">
                                  {permissionCategories.map((category) => (
                                    <div key={category} className="border-b last:border-b-0">
                                      <div className="p-3 bg-muted/50 font-medium text-sm">{category}</div>
                                      <div className="p-3 space-y-3">
                                        {allPermissions
                                          .filter((p) => p.category === category)
                                          .map((permission) => (
                                            <div key={permission.id} className="flex items-start space-x-3">
                                              <Checkbox
                                                id={`user-permission-${permission.id}`}
                                                defaultChecked={user.permissions.includes(permission.id)}
                                              />
                                              <div className="grid gap-0.5">
                                                <Label
                                                  htmlFor={`user-permission-${permission.id}`}
                                                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                >
                                                  {permission.name}
                                                </Label>
                                                <p className="text-xs text-muted-foreground">
                                                  {permission.description}
                                                </p>
                                              </div>
                                            </div>
                                          ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <DialogFooter>
                              <Button type="submit">Save Changes</Button>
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
      </Tabs>
    </div>
  )
}

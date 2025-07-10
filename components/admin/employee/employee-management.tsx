"use client"

import { useState, useEffect } from "react"
import { Calendar, Download, MoreHorizontal, Search, Trash, UserPlus } from "lucide-react"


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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Employee } from "@/types"
import { EmployeeDetailsDialog } from "@/components/admin/employee/employee-details-dialog"

export function EmployeeManagement({ employeeId }: { employeeId: number }) {


  type Department = {
    id: number;
    name: string;
  };
  type Role = {
    id: number;
    name: string;
  };

  type Position = {
    id: number;
    title: string;
    department_id: number;
    role_id: number;
  };






  const [searchQuery, setSearchQuery] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [departmentName, setDepartmentName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [positionTitle, setPositionTitle] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const [roles, setRoles] = useState<Role[]>([]);
  const [employeeData, setEmployeeData] = useState({
    name: "",
    email: "",
    phone: "",
    position_id: "",
    hire_date: "",
    schedule: "",
    document: "",
    status: "",  // add this
  });



  const [positions, setPositions] = useState<Position[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);





  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDepartment = departmentFilter === "all" || employee.department === departmentFilter
    const matchesStatus = statusFilter === "all" || employee.status === statusFilter

    return matchesSearch && matchesDepartment && matchesStatus
  })



  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Active</Badge>
      case "on leave":
        return (
          <Badge variant="outline" className="border-amber-500 text-amber-500">
            On Leave
          </Badge>
        )
      case "inactive":
        return <Badge variant="secondary">Inactive</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }


  const statuses = ["active", "on leave", "inactive"]




  useEffect(() => {
    // Fetch departments
    fetch("http://localhost:8000/api/departments")
      .then((res) => res.json())
      .then((data) => setDepartments(data))
      .catch((err) => console.error("Error fetching departments:", err));

    // Fetch roles
    fetch("http://localhost:8000/api/roles")
      .then((res) => res.json())
      .then((data) => setRoles(data))
      .catch((err) => console.error("Error fetching roles:", err));


    fetch("http://localhost:8000/api/positions")
      .then((res) => res.json())
      .then((data) => setPositions(data));

    fetch("http://localhost:8000/api/employees")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setEmployees(data); // raw array
        } else if (Array.isArray(data.employees)) {
          setEmployees(data.employees); // wrapped in employees
        } else if (Array.isArray(data.data)) {
          setEmployees(data.data); // wrapped in data
        } else {
          console.error("Invalid employee data format:", data);
          setEmployees([]); // fallback
        }
      })
      .catch((err) => console.error("Error fetching employees:", err));

  }, []);

  const handleAddDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccessMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/departments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: departmentName }),
      });

      if (response.ok) {
        setSuccessMessage("Department added successfully!");
        setDepartmentName(""); // clear input
      } else {
        const errorData = await response.json();
        alert("Failed: " + (errorData.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };
  const handleAddPosition = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/positions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          title: positionTitle,
          department_id: selectedDepartment,
          role_id: selectedRole,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error("Failed: " + errorText);
      }

      const data = await response.json();
      setSuccessMessage("Position added successfully.");
      setPositionTitle("");
      setSelectedDepartment("");
      setSelectedRole("");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", employeeData.name);               // Single name field
      formData.append("email", employeeData.email);
      formData.append("phone", employeeData.phone);
      formData.append("position_id", employeeData.position_id.toString());
      formData.append("hire_date", employeeData.hire_date);
      formData.append("schedule", employeeData.schedule);
      if (employeeData.document) {
        formData.append("document", employeeData.document);
      }

      const response = await fetch("http://localhost:8000/api/employees", {
        method: "POST",
        headers: {
          Accept: "application/json",
          // Don't set Content-Type when sending FormData
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error("Failed to add employee: " + errorData);
      }

      const data = await response.json();
      alert("Employee added successfully!");
      // Optionally reset form state here:
      setEmployeeData({
        name: "",
        email: "",
        phone: "",
        position_id: "",
        hire_date: "",
        schedule: "",
        document: "",
        status: "",  // Reset status as well
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleViewProfile = (employeeId: number) => {
    setSelectedEmployeeId(employeeId);
    setDialogOpen(true);

  }



  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Management</h1>
          <p className="text-muted-foreground">Manage hotel staff and schedules</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Position
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <form onSubmit={handleAddPosition}>
              <DialogHeader>
                <DialogTitle>Add New Position</DialogTitle>
                <DialogDescription>
                  Enter the details for the new position. Click save when you're done.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">

                  {/* Position Name */}
                  <div className="space-y-2">
                    <Label htmlFor="position_name">Position Name</Label>
                    <Input
                      id="position_name"
                      value={positionTitle}
                      onChange={(e) => setPositionTitle(e.target.value)}
                      required
                    />
                  </div>

                  {/* Department Dropdown */}
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <select
                      id="department"
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="border border-gray-300 rounded-md p-2 w-full"
                      required
                    >
                      <option value="">Select a department</option>
                      {departments.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Role Dropdown */}
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="role">Role</Label>
                    <select
                      id="role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="border border-gray-300 rounded-md p-2 w-full"
                      required
                    >
                      <option value="">Select a role</option>
                      {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>
              </div>

              {successMessage && (
                <p className="text-green-600 text-sm">{successMessage}</p>
              )}

              <DialogFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Department
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <form onSubmit={handleAddDepartment}>
              <DialogHeader>
                <DialogTitle>Add New Department</DialogTitle>
                <DialogDescription>
                  Enter the details for the new department. Click save when you're done.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="department_name">Department Name</Label>
                    <Input
                      id="department_name"
                      value={departmentName}
                      onChange={(e) => setDepartmentName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
              {successMessage && (
                <p className="text-green-600 text-sm">{successMessage}</p>
              )}
              <DialogFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Department"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Employee
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-[600px]">
            <form onSubmit={handleAddEmployee}>
              <DialogHeader>
                <DialogTitle>Add New Employee</DialogTitle>
                <DialogDescription>
                  Fill in employee details and click save.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={employeeData.name}
                      onChange={(e) =>
                        setEmployeeData({ ...employeeData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={employeeData.email}
                      onChange={(e) =>
                        setEmployeeData({ ...employeeData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={employeeData.phone}
                      onChange={(e) =>
                        setEmployeeData({ ...employeeData, phone: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="position_id">Position</Label>
                    <select
                      id="position_id"
                      value={employeeData.position_id}
                      onChange={(e) =>
                        setEmployeeData({
                          ...employeeData,
                          position_id: parseInt(e.target.value),
                        })
                      }
                      required
                      className="w-full border px-3 py-2 rounded"
                    >
                      <option value="">Select Position</option>
                      {positions.map((position) => (
                        <option key={position.id} value={position.id}>
                          {position.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hire_date">Hire Date</Label>
                    <Input
                      id="hire_date"
                      type="date"
                      value={employeeData.hire_date}
                      onChange={(e) =>
                        setEmployeeData({
                          ...employeeData,
                          hire_date: e.target.value,
                        })
                      }
                      required
                    />
                  </div>


                  <div className="space-y-2 ">
                    <Label htmlFor="status">Status</Label>
                    <select
                      id="status"
                      value={employeeData.status}
                      onChange={(e) =>
                        setEmployeeData({
                          ...employeeData,
                          status: e.target.value,
                        })
                      }
                      required
                      className="w-full border px-3 py-2 rounded"
                    >
                      <option value="">Select status</option>
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                      <option value="terminated">Terminated</option>
                      <option value="leave">Leave</option>
                    </select>
                  </div>


                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="schedule">Schedule</Label>
                    <select
                      id="schedule"
                      value={employeeData.schedule}
                      onChange={(e) =>
                        setEmployeeData({
                          ...employeeData,
                          schedule: e.target.value,
                        })
                      }
                      required
                      className="w-full border px-3 py-2 rounded"
                    >
                      <option value="">Select schedule</option>
                      <option value="morning">Morning Shift (6AM-2PM)</option>
                      <option value="afternoon">Afternoon Shift (10AM-6PM)</option>
                      <option value="evening">Evening Shift (2PM-10PM)</option>
                      <option value="night">Night Shift (10PM-6AM)</option>
                      <option value="regular">Regular (9AM-5PM)</option>
                    </select>
                  </div>

                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="document">Document (Optional)</Label>
                    <textarea
                      id="document"
                      value={employeeData.document}
                      onChange={(e) =>
                        setEmployeeData({
                          ...employeeData,
                          document: e.target.value,
                        })
                      }
                      className="w-full border px-3 py-2 rounded"
                      rows={4}
                    />
                  </div>

                </div>
              </div>

              {successMessage && (
                <p className="text-green-600 text-sm">{successMessage}</p>
              )}

              <DialogFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Employee"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>



      </div>

      <Tabs defaultValue="employees" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <TabsList>
            <TabsTrigger value="employees">Employees</TabsTrigger>
            <TabsTrigger value="schedules">Schedules</TabsTrigger>

          </TabsList>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search employees..."
                className="pl-8 w-[200px] md:w-[300px]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>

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

        <TabsContent value="employees">
          <Card>
            <CardHeader className="p-4">
              <CardTitle>All Employees</CardTitle>
              <CardDescription>
                Showing {filteredEmployees.length} of {employees.length} employees
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead className="hidden md:table-cell">Department</TableHead>
                    <TableHead className="hidden md:table-cell">Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={`/placeholder.svg?height=40&width=40`} alt={employee.name} />
                            <AvatarFallback>
                              {employee.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{employee.name}</p>
                            <p className="text-xs text-muted-foreground md:hidden">
                              {employee.position?.department?.name || "No Department"}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>{employee.position?.title || "No Position"}</TableCell>

                      <TableCell className="hidden md:table-cell">
                        {employee.position?.department?.name || "No Department"}
                      </TableCell>

                      <TableCell className="hidden md:table-cell">
                        <div className="flex flex-col">
                          <span className="text-xs">{employee.email}</span>
                          <span className="text-xs text-muted-foreground">{employee.phone}</span>
                        </div>
                      </TableCell>

                      <TableCell>{getStatusBadge(employee.status)}</TableCell>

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

                            <DropdownMenuItem onClick={() => handleViewProfile(employee.id)}>
                              View Profile
                            </DropdownMenuItem>
                           
                            <DropdownMenuItem>Edit Employee</DropdownMenuItem>
                            <DropdownMenuItem>Manage Schedule</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash className="mr-2 h-4 w-4" />
                              <span>Delete Employee</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>

                        </DropdownMenu>
                         <EmployeeDetailsDialog
                              open={dialogOpen}
                              employeeData = {employee}
                              onOpenChange={setDialogOpen}
                              employeeId={selectedEmployeeId}
                            />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedules">
          <Card>
            <CardHeader>
              <CardTitle>Employee Schedules</CardTitle>
              <CardDescription>Manage employee shifts and schedules</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center">
              <p className="text-muted-foreground">Schedule management content will appear here</p>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  )
}

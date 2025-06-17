"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Mail,
  Phone,
  Calendar,
  Clock,
  Building2,
  Briefcase,
  User,
  FileText,
  Edit,
  Settings,
  Save,
  AlertTriangle,
  Trash2,
  Upload,
  Eye,
  History,
  Shield,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Employee {
  id: number
  user_id: number
  name: string
  email: string
  phone: string
  position_id: number
  hire_date: string
  schedule: string
  created_at: string
  updated_at: string
  document?: string
  status: string
  position?: {
    id: number
    title: string
    department_id: number
    created_at: string
    updated_at: string
    role_id: number
    department?: {
      id: number
      name: string
      created_at: string
      updated_at: string
    }
  }
  roles?: any[]
}

interface EmployeeDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  employeeId: number | null
}

export function EmployeeDetailsDialog({ open, onOpenChange, employeeId }: EmployeeDetailsDialogProps) {
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentSchedule, setCurrentSchedule] = useState("")
  const [currentStatus, setCurrentStatus] = useState("")
  const [hasChanges, setHasChanges] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position_title: "",
    department_name: "",
  })

useEffect(() => {
  if (open && employeeId !== null) {
    setIsLoading(true);
    setError(null);

    fetch(`http://127.0.0.1:8000/api/employees/${employeeId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch employee: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Fetched employee data:", data);

        setEmployee(data);
        setCurrentSchedule(data.schedule);
        setCurrentStatus(data.status);
        setEditFormData({
          name: data.name,
          email: data.email,
          phone: data.phone,
          position_title: data.position?.title || "",
          department_name: data.position?.department?.name || "",
        });
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching employee:", err);
        setError("Failed to load employee data. Please try again.");
        setIsLoading(false);
      });
  } else {
 
    setError(null);
  }
}, [open, employeeId]);


  const formatDate = (dateString: string) => {
    if (!dateString) return "—"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "leave":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "suspended":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "inactive":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const handleScheduleChange = (newSchedule: string) => {
    setCurrentSchedule(newSchedule)
    setHasChanges(true)
  }

  const handleStatusChange = (newStatus: string) => {
    setCurrentStatus(newStatus)
    setHasChanges(true)
  }
const saveChanges = async () => {
  if (!employee) return;
  
  setIsLoading(true);
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/employees/${employeeId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        schedule: currentSchedule,
        status: currentStatus
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update employee');
    }
    
    // Refresh employee data after successful update
    
    setHasChanges(false);
  } catch (err) {
    console.error("Error updating employee:", err);
    setError(err.message || "Failed to save changes. Please try again.");
  } finally {
    setIsLoading(false);
  }
};

  const getScheduleOptions = () => [
    { value: "morning", label: "Morning (6:00 AM - 2:00 PM)" },
    { value: "afternoon", label: "Afternoon (2:00 PM - 10:00 PM)" },
    { value: "evening", label: "Evening (10:00 PM - 6:00 AM)" },
    { value: "flexible", label: "Flexible Hours" },
    { value: "part-time", label: "Part Time" },
  ]

  const getStatusOptions = () => [
    { value: "active", label: "Active", description: "Employee is currently working" },
    { value: "leave", label: "On Leave", description: "Employee is temporarily away" },
    { value: "suspended", label: "Suspended", description: "Employee access is temporarily restricted" },
    { value: "inactive", label: "Inactive", description: "Employee is no longer active" },
  ]

  const handleEditFormChange = (field: string, value: string) => {
    setEditFormData((prev) => ({ ...prev, [field]: value }))
  }

  const saveEmployeeDetails = async () => {
    if (!employee) return
    
    setIsLoading(true)
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/employees/${employeeId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editFormData.name,
          email: editFormData.email,
          phone: editFormData.phone,
          // Note: You might need separate endpoints to update position/department
        })
      })
      
      if (!response.ok) {
        throw new Error(`Failed to update employee: ${response.status}`)
      }
      
      // Refresh employee data after successful update
     
      setIsEditDialogOpen(false)
    } catch (err) {
      console.error("Error updating employee:", err)
      setError("Failed to save changes. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const deleteEmployee = async () => {
    if (!employee) return
    
    setIsLoading(true)
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/employees/${employeeId}`, {
        method: 'DELETE'
      })
      
      if (!response.ok) {
        throw new Error(`Failed to delete employee: ${response.status}`)
      }
      
      onOpenChange(false)
    } catch (err) {
      console.error("Error deleting employee:", err)
      setError("Failed to delete employee. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  // Mock activity data
  const activities = [
    {
      id: 1,
      action: "Status changed to Active",
      date: "2025-06-17T10:30:00.000000Z",
      user: "HR Manager",
    },
    {
      id: 2,
      action: "Schedule updated to Afternoon",
      date: "2025-06-15T14:20:00.000000Z",
      user: "Department Head",
    },
    {
      id: 3,
      action: "Employee profile created",
      date: employee?.created_at || "2025-06-17T07:34:06.000000Z",
      user: "System",
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Employee Details {employee?.name || ''}</DialogTitle>
          <DialogDescription>View and manage employee information</DialogDescription>
        </DialogHeader>
         {isLoading && !employee ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <p className="text-muted-foreground">Loading employee information...</p>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center min-h-[300px]">
            <p className="text-destructive">{error}</p>
          </div>
        ) : employee ? (

     
          <div className="py-4">
            {/* Employee Header */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/placeholder-user.jpg" alt={employee.name} />
                <AvatarFallback className="text-lg">
               
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold truncate">{employee.name}</h3>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(currentStatus)}>
                   {currentStatus
  ? currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)
  : ""}
                    </Badge>
                    <Badge variant="outline">ID: {employee.id}</Badge>
                  </div>
                </div>
                {employee.position?.title && (
                  <p className="text-muted-foreground mb-2">{employee.position.title}</p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="truncate">{employee.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span>{employee.phone }</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span>{employee.position?.department?.name || "—"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span>{formatDate(employee.hire_date)}</span>
                  </div>
                </div>
              </div>
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="gap-2 w-full sm:w-auto">
                    <Edit className="h-4 w-4" />
                    Edit
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Edit Employee Details</DialogTitle>
                    <DialogDescription>Make changes to the employee information here.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={editFormData.name}
                        onChange={(e) => handleEditFormChange("name", e.target.value)}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="email" className="text-right">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={editFormData.email}
                        onChange={(e) => handleEditFormChange("email", e.target.value)}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="phone" className="text-right">
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        value={editFormData.phone}
                        onChange={(e) => handleEditFormChange("phone", e.target.value)}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="position" className="text-right">
                        Position
                      </Label>
                      <Input
                        id="position"
                        value={editFormData.position_title}
                        onChange={(e) => handleEditFormChange("position_title", e.target.value)}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="department" className="text-right">
                        Department
                      </Label>
                      <Input
                        id="department"
                        value={editFormData.department_name}
                        onChange={(e) => handleEditFormChange("department_name", e.target.value)}
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" onClick={saveEmployeeDetails} disabled={isLoading}>
                      {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details" className="text-xs sm:text-sm">
                  <User className="mr-1 h-4 w-4" />
                  <span className="hidden sm:inline">Details</span>
                </TabsTrigger>
                <TabsTrigger value="schedule" className="text-xs sm:text-sm">
                  <Clock className="mr-1 h-4 w-4" />
                  <span className="hidden sm:inline">Schedule</span>
                </TabsTrigger>
                <TabsTrigger value="documents" className="text-xs sm:text-sm">
                  <FileText className="mr-1 h-4 w-4" />
                  <span className="hidden sm:inline">Documents</span>
                </TabsTrigger>
                <TabsTrigger value="activity" className="text-xs sm:text-sm">
                  <History className="mr-1 h-4 w-4" />
                  <span className="hidden sm:inline">Activity</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <div className="grid gap-4">
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-3 flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Full Name</p>
                        <p className="font-medium">{employee.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">User ID</p>
                        <p className="font-medium">{employee.user_id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium break-all">{employee.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium">{employee.phone || "—"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-3 flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      Employment Information
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Position</p>
                        <p className="font-medium">{employee.position?.title || "—"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Department</p>
                        <p className="font-medium">{employee.position?.department?.name || "—"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Hire Date</p>
                        <p className="font-medium">{formatDate(employee.hire_date)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Role ID</p>
                        <p className="font-medium">{employee.position?.role_id || "—"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="schedule" className="space-y-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Schedule & Status Management
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Work Schedule</Label>
                      <Select value={currentSchedule} onValueChange={handleScheduleChange}>
                        <SelectTrigger className="w-full mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {getScheduleOptions().map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm text-muted-foreground">Employment Status</Label>
                      <Select value={currentStatus} onValueChange={handleStatusChange}>
                        <SelectTrigger className="w-full mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {getStatusOptions().map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              <div className="flex flex-col">
                                <span>{option.label}</span>
                                <span className="text-xs text-muted-foreground">{option.description}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {currentStatus === "leave" && (
                      <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                        <p className="text-sm text-blue-800 font-medium">Employee is currently on leave</p>
                        <p className="text-xs text-blue-600 mt-1">
                          Access to systems may be limited during this period
                        </p>
                      </div>
                    )}

                    {currentStatus === "suspended" && (
                      <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                        <p className="text-sm text-red-800 font-medium">Employee is currently suspended</p>
                        <p className="text-xs text-red-600 mt-1">All system access has been temporarily revoked</p>
                      </div>
                    )}

                    {hasChanges && (
                      <div className="flex flex-col sm:flex-row gap-2 pt-2">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" className="gap-2" disabled={isLoading}>
                              <Save className="h-4 w-4" />
                              {isLoading ? "Saving..." : "Save Changes"}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle className="flex items-center gap-2">
                                <AlertTriangle className="h-5 w-5 text-amber-500" />
                                Confirm Changes
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to update this employee's status and schedule? This action will be
                                logged and may affect their system access.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={saveChanges} disabled={isLoading}>
                                {isLoading ? "Saving..." : "Confirm Changes"}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setCurrentSchedule(employee.schedule)
                            setCurrentStatus(employee.status)
                            setHasChanges(false)
                          }}
                          disabled={isLoading}
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="documents" className="space-y-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Employee Documents
                  </h3>
                  {employee.document ? (
                    <div className="space-y-4">
                      <div className="w-full">
                        <img
                          src={employee.document || "/placeholder.svg?height=400&width=600"}
                          alt="Employee document"
                          className="w-full max-w-2xl mx-auto rounded-lg border border-gray-200 shadow-sm"
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 justify-center">
                        <Button variant="outline" size="sm" className="gap-2">
                          <Eye className="h-4 w-4" />
                          View Full Size
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                          <FileText className="h-4 w-4" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Upload className="h-4 w-4" />
                          Replace
                        </Button>
                      </div>
                      <div className="text-center text-sm text-muted-foreground">
                        <p>Document uploaded on {formatDate(employee.created_at)}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No document available for this employee</p>
                      <Button size="sm" variant="outline" className="gap-2">
                        <Upload className="h-4 w-4" />
                        Upload Document
                      </Button>
                    </div>
                  )}
                </div>

                {/* Additional Documents Section */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Additional Documents
                  </h3>
                  <div className="space-y-3">
                    {/* Mock additional documents */}
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-sm">Employment Contract</p>
                          <p className="text-xs text-muted-foreground">PDF • 2.4 MB</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-sm">ID Copy</p>
                          <p className="text-xs text-muted-foreground">JPG • 1.2 MB</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4">
                <div className="border rounded-lg p-4">
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <History className="h-4 w-4" />
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    {activities.map((activity) => (
                      <div key={activity.id} className="flex gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium">{activity.action}</div>
                          <div className="text-xs text-muted-foreground">
                            {formatDate(activity.date)} - by {activity.user}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
             ) : (
          <div className="flex justify-center items-center min-h-[300px]">
            <p className="text-muted-foreground">No employee data available</p>
          </div>
        )}
     

        <DialogFooter className="flex-col sm:flex-row gap-2">
          {employee && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="gap-2 w-full sm:w-auto" disabled={isLoading}>
                  <Trash2 className="h-4 w-4" />
                  Delete Employee
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Delete Employee
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete {employee.name}? This action cannot be undone and will permanently
                    remove all employee data, including their employment history and documents.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={isLoading}>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={deleteEmployee} className="bg-red-600 hover:bg-red-700" disabled={isLoading}>
                    {isLoading ? "Deleting..." : "Delete Employee"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)} className="w-full sm:w-auto" disabled={isLoading}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
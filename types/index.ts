// API Types for integration readiness

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}

export type UserRole = "admin" | "manager" | "receptionist" | "staff"

export type Permission =
  | "view:dashboard"
  | "view:rooms"
  | "manage:rooms"
  | "view:customers"
  | "manage:customers"
  | "view:transactions"
  | "manage:transactions"
  | "view:employees"
  | "manage:employees"
  | "view:restaurant"
  | "manage:restaurant"

export interface Room {
  id: number;
  room_number: string;
  type: string;
  status: string;
  floor: number;
  price: number;
  last_cleaned: string;
  image: string;
  features: string[];
  description: string;
  capacity: number;
  area: number;
  bed_type: string;
}

export type RoomType = "Standard" | "Deluxe" | "Suite" | "Presidential" | "Penthouse"

export type RoomStatus = "available" | "occupied" | "reserved" | "maintenance"

export interface Customer {
  id: number
  full_name: string
  email: string
  phone: string
  status: string
  address: string
  city: string
  country: string
  postal_code: string
  notes: string
  document: File
}

export interface Transaction {
  id: string
  date: string
  customer: Customer
  room: Room
  amount: number
  type: TransactionType
  status: TransactionStatus
  items: string
  createdAt: string
  updatedAt: string
}

export type TransactionType = "Room Service" | "Restaurant" | "Room Charge" | "Spa Services"

export type TransactionStatus = "completed" | "processing" | "failed" | "refunded"

export interface Booking {
  id: string
  customer: Customer
  room: Room
  checkIn: string
  checkOut: string
  adults: number
  children: number
  totalAmount: number
  paymentStatus: PaymentStatus
  confirmationCode: string
  specialRequests: string
  createdAt: string
  updatedAt: string
}

export type PaymentStatus = "pending" | "partial" | "paid" | "refunded"


export type Employee = {
  id: number
  name: string
  position: string
  department: string
  email: string
  phone: string
  status: "active" | "inactive" | "terminated" // You can expand this based on possible values
  hireDate: string // ISO date format; consider using `Date` if parsed
  schedule: string
}


export type Item = {
  id: number
  item_name: string
  inventory_id: number
  price: number
  quantity: number
  total_amount: number
  room_id: number
}

export type Inventory ={
  id: number
  inventory_code : string
  name: string
  category_id: number
  quantity: number
  unit: string
  min_stock: number
  supplier: string
  location: string
}

export type Payment ={
  room_id: number
  booking_id: number
  customer_id: number
  item_id: number
  tax: number
  total_price: number
  payment_method: string
  notes: string
}
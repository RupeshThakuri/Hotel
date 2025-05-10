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
  id: number
  roomNumber: string
  type: RoomType
  status: RoomStatus
  floor: number
  price: number
  lastCleaned: string
  images: string[]
  features: string[]
  description: string
  capacity: number
  area: number
  bedType: string
  createdAt: string
  updatedAt: string
}

export type RoomType = "Standard" | "Deluxe" | "Suite" | "Presidential" | "Penthouse"

export type RoomStatus = "available" | "occupied" | "reserved" | "maintenance"

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  country: string
  postalCode: string
  vip: boolean
  totalStays: number
  totalSpent: number
  lastVisit: string
  notes: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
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

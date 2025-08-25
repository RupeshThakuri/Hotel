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
  check_in: string
  address: string
  city: string
  country: string
  postal_code: string
  notes: string
  document: File
}

export type TransactionType = "Room Service" | "Restaurant" | "Room Charge" | "Spa Services"

export type TransactionStatus = "completed" | "processing" | "failed" | "refunded"

export interface Booking {
  id: string
  room_id: number
  customer_id: Customer
  checkIn: string
  checkOut: string
  adults: number
  children: number
  totalAmount: number
  advance: number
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
  inventory_id: number | undefined
  price: number
  quantity: number
  total_amount: number
  room_id: number | undefined
}

export type Category = {
  id: number
  name: string
}

export type Inventory = {
  id: number
  inventory_code: string
  name: string
  category_id: number
  category: Category
  quantity: number
  price: number
  unit: string
  min_stock: number
  supplier: string
  location: string
}

export type Payment = {
  room_id: number
  booking_id: number
  customer_id: number


  total_amount: number
  amount_paid: number
  payment_status: string
  discounts: number
  payment_date: string
  payment_method: string
  notes: string
}

// Payment Processing Types
export interface PaymentRecord {
  id: number
  bookingId?: string
  customerId: string
  customerName: string
  roomId: number
  roomNumber: string
  roomType: string
  totalAmount: number
  paidAmount: number
  paymentType: PaymentType
  paymentMethod: PaymentMethod
  paymentStatus: PaymentRecordStatus
  transactionId?: string
  notes?: string
  items: PaymentItem[]
  createdAt: string
  updatedAt: string
  processedBy: string
}

export type PaymentType = "advance" | "normal" | "due"

export type PaymentMethod = "cash" | "card" | "room_charge" | "bank_transfer"

export type PaymentRecordStatus = "pending" | "completed" | "failed" | "refunded"

export type Reservation = {
  id?: number; // optional if not yet created
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  guests: number;
  room_type: string;
  check_in: string;  // ISO format date string e.g., "2025-08-05"
  check_out: string; // ISO format date string
  status: string;
  created_at?: string;
  updated_at?: string;
  room_id?: number; // optional if not yet assigned
  room ?: Room
  totalPrice?: number; // optional if not yet calculated
};


export type Transaction = {
  id: string;
  payment_date: string;
  full_name: string;
  room_number: string;
  total_amount: number;
  amount_paid: number;
  due_left: number;
  payment_status: string;
}
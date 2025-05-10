import type { Metadata } from "next"
import RegisterClientPage from "./RegisterClientPage"

export const metadata: Metadata = {
  title: "Register | Hotel Management System",
  description: "Create a new account for the hotel management system",
}

export default function RegisterPage() {
  return <RegisterClientPage />
}

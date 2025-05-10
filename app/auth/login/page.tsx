import type { Metadata } from "next"
import LoginPageClient from "./LoginPageClient"

export const metadata: Metadata = {
  title: "Login | Hotel Management System",
  description: "Login to access the hotel management system",
}

export default function LoginPage() {
  return <LoginPageClient />
}

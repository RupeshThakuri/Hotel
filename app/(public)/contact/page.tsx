"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // In a real app, you would submit this data to your backend
    console.log("Form submitted:", formData)

    // Show success message
    toast({
      title: "Message Sent",
      description: "We've received your message and will get back to you soon.",
    })

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })
  }

  return (
    <>
      {/* Header */}
      <section className="bg-hotel-800 text-white py-12">
        <div className="container text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-hotel-100">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 container">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardContent className="flex flex-col items-center text-center pt-6">
              <div className="bg-hotel-100 p-3 rounded-full mb-4">
                <MapPin className="h-6 w-6 text-hotel-700" />
              </div>
              <h3 className="font-bold mb-2">Our Location</h3>
              <p className="text-muted-foreground">
                123 Luxury Avenue
                <br />
                City Center, Country
                <br />
                Postal Code: 12345
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center text-center pt-6">
              <div className="bg-hotel-100 p-3 rounded-full mb-4">
                <Phone className="h-6 w-6 text-hotel-700" />
              </div>
              <h3 className="font-bold mb-2">Phone Numbers</h3>
              <p className="text-muted-foreground">
                Reservations: +1 (555) 123-4567
                <br />
                Front Desk: +1 (555) 123-4568
                <br />
                Customer Service: +1 (555) 123-4569
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center text-center pt-6">
              <div className="bg-hotel-100 p-3 rounded-full mb-4">
                <Mail className="h-6 w-6 text-hotel-700" />
              </div>
              <h3 className="font-bold mb-2">Email Addresses</h3>
              <p className="text-muted-foreground">
                Reservations: bookings@luxuryhotel.com
                <br />
                Customer Service: info@luxuryhotel.com
                <br />
                Corporate: business@luxuryhotel.com
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className="h-[400px] bg-muted rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30596552044!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sca!4v1620796614411!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              aria-hidden="false"
              title="Hotel Location"
            ></iframe>
          </div>

          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you as soon as possible</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-12 bg-muted">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-6">Business Hours</h2>
          <div className="max-w-md mx-auto">
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div className="text-left font-medium">Front Desk:</div>
              <div className="text-right">24 hours, 7 days a week</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div className="text-left font-medium">Restaurant:</div>
              <div className="text-right">6:30 AM - 10:30 PM</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div className="text-left font-medium">Spa & Wellness:</div>
              <div className="text-right">9:00 AM - 8:00 PM</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="text-left font-medium">Business Center:</div>
              <div className="text-right">7:00 AM - 9:00 PM</div>
            </div>
          </div>
        </div>
      </section>

      <Toaster />
    </>
  )
}

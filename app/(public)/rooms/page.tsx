import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

// Sample room data
const rooms = [
  {
    id: 1,
    name: "Deluxe Room",
    price: 199,
    image: "/placeholder.svg?height=600&width=800",
    description: "Spacious room with city view and premium amenities.",
    amenities: ["Free WiFi", "Breakfast Included", "Smart TV", "Air Conditioning", "Mini Bar", "Safe"],
  },
  {
    id: 2,
    name: "Executive Suite",
    price: 299,
    image: "/placeholder.svg?height=600&width=800",
    description: "Luxurious suite with separate living area and panoramic views.",
    amenities: [
      "Free WiFi",
      "Breakfast Included",
      "Smart TV",
      "Air Conditioning",
      "Mini Bar",
      "Safe",
      "Separate Living Area",
      "Work Desk",
    ],
  },
  {
    id: 3,
    name: "Family Room",
    price: 249,
    image: "/placeholder.svg?height=600&width=800",
    description: "Perfect for families with extra space and connecting rooms.",
    amenities: [
      "Free WiFi",
      "Breakfast Included",
      "Smart TV",
      "Air Conditioning",
      "Mini Bar",
      "Safe",
      "Extra Beds",
      "Child-Friendly",
    ],
  },
  {
    id: 4,
    name: "Standard Room",
    price: 149,
    image: "/placeholder.svg?height=600&width=800",
    description: "Comfortable room with all essential amenities for a pleasant stay.",
    amenities: ["Free WiFi", "Smart TV", "Air Conditioning", "Safe"],
  },
  {
    id: 5,
    name: "Premium Suite",
    price: 349,
    image: "/placeholder.svg?height=600&width=800",
    description: "Our most luxurious accommodation with stunning views and premium services.",
    amenities: [
      "Free WiFi",
      "Breakfast Included",
      "Smart TV",
      "Air Conditioning",
      "Mini Bar",
      "Safe",
      "Separate Living Area",
      "Work Desk",
      "Jacuzzi",
      "Butler Service",
    ],
  },
  {
    id: 6,
    name: "Twin Room",
    price: 179,
    image: "/placeholder.svg?height=600&width=800",
    description: "Comfortable room with two single beds, perfect for friends or colleagues.",
    amenities: ["Free WiFi", "Breakfast Included", "Smart TV", "Air Conditioning", "Mini Bar", "Safe"],
  },
]

export default function RoomsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-hotel-800 text-black py-16  md:py-24">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Rooms & Suites</h1>
          <p className="text-hotel-100 max-w-2xl mx-auto">
            Discover our range of thoughtfully designed rooms and suites, each offering comfort, style, and all the
            amenities you need for a perfect stay.
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-8 container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden">
              <div className="relative h-56">
                <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle>{room.name}</CardTitle>
                <CardDescription>{room.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {room.amenities.slice(0, 6).map((amenity) => (
                    <div key={amenity} className="flex items-center text-sm text-muted-foreground">
                      <Check className="h-4 w-4 mr-1 text-hotel-600 flex-shrink-0" />
                      <span className="truncate">{amenity}</span>
                    </div>
                  ))}
                </div>
                <p className="text-2xl font-bold">
                  ${room.price} <span className="text-sm font-normal text-muted-foreground">per night</span>
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/booking?room=${room.id}`}>Book Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Amenities Section */}
      <section className="bg-muted py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Room Amenities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Free WiFi", description: "High-speed internet in all rooms" },
              { name: "Smart TV", description: "With streaming services" },
              { name: "Mini Bar", description: "Stocked with premium beverages" },
              { name: "Room Service", description: "Available 24/7" },
              { name: "Air Conditioning", description: "Individual climate control" },
              { name: "Safe", description: "In-room electronic safe" },
              { name: "Luxury Toiletries", description: "Premium bath products" },
              { name: "Daily Housekeeping", description: "Keeping your room pristine" },
            ].map((amenity, index) => (
              <div key={index} className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="font-bold mb-2">{amenity.name}</h3>
                <p className="text-muted-foreground text-sm">{amenity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 container text-center">
        <h2 className="text-3xl font-bold mb-6">Find Your Perfect Room</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
          Ready to experience luxury and comfort? Book your stay with us today and enjoy our premium amenities and
          exceptional service.
        </p>
        <Button size="lg" asChild>
          <Link href="/booking">Book Your Stay Now</Link>
        </Button>
      </section>
    </>
  )
}

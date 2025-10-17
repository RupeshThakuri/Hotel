// app/(public)/page.tsx
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Coffee, Utensils, Wifi } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full">
        <Image
          src="/placeholder.svg?height=1080&width=1920"
          alt="Luxury Hotel"
          fill
          className="object-cover brightness-75"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to Global Hotel</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Experience unparalleled comfort and luxury during your stay
          </p>
          <Button size="lg" asChild>
            <Link href="/booking">Book Your Stay</Link>
          </Button>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 md:py-24 container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience Luxury Like Never Before</h2>
            <p className="text-muted-foreground mb-6">
              Nestled in the heart of the city, our hotel offers a perfect blend of elegance, comfort, and world-class
              service. Whether you're traveling for business or leisure, we ensure your stay is nothing short of
              extraordinary.
            </p>
            <p className="text-muted-foreground mb-8">
              Our dedicated staff is committed to providing personalized service to make your stay memorable. From
              exquisite dining options to state-of-the-art facilities, we have everything you need for a perfect
              getaway.
            </p>
            <Button variant="outline" asChild>
              <Link href="/rooms">Explore Our Rooms</Link>
            </Button>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden">
            <Image src="/placeholder.svg?height=800&width=600" alt="Hotel Interior" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Wifi className="h-10 w-10 text-hotel-600 mb-2" />
                <CardTitle>Modern Amenities</CardTitle>
                <CardDescription>
                  Enjoy high-speed WiFi, smart TVs, and modern conveniences in all our rooms.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Utensils className="h-10 w-10 text-hotel-600 mb-2" />
                <CardTitle>Fine Dining</CardTitle>
                <CardDescription>
                  Experience culinary excellence at our in-house restaurant with world-class chefs.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Coffee className="h-10 w-10 text-hotel-600 mb-2" />
                <CardTitle>Premium Service</CardTitle>
                <CardDescription>
                  Our attentive staff ensures your every need is met with prompt and friendly service.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-16 md:py-24 container">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Rooms</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Deluxe Room",
              price: 199,
              image: "/placeholder.svg?height=600&width=800",
              description: "Spacious room with city view and premium amenities.",
            },
            {
              name: "Executive Suite",
              price: 299,
              image: "/placeholder.svg?height=600&width=800",
              description: "Luxurious suite with separate living area and panoramic views.",
            },
            {
              name: "Family Room",
              price: 249,
              image: "/placeholder.svg?height=600&width=800",
              description: "Perfect for families with extra space and connecting rooms.",
            },
          ].map((room, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="relative h-48">
                <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle>{room.name}</CardTitle>
                <CardDescription>{room.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["WiFi", "Breakfast", "TV", "AC"].map((amenity) => (
                    <div key={amenity} className="flex items-center text-sm text-muted-foreground">
                      <Check className="h-4 w-4 mr-1 text-hotel-600" />
                      {amenity}
                    </div>
                  ))}
                </div>
                <p className="text-2xl font-bold">
                  ${room.price} <span className="text-sm font-normal text-muted-foreground">per night</span>
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="/booking">Book Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <Link href="/rooms">View All Rooms</Link>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-hotel-800 text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for an Unforgettable Stay?</h2>
          <p className="text-hotel-100 mb-8 max-w-2xl mx-auto">
            Book your room today and experience the perfect blend of luxury, comfort, and exceptional service.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/booking">Book Your Stay Now</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
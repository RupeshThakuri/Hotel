import { notFound } from "next/navigation";

export default async function CustomerDetailsPage({ params }: { params: { id: string } }) {
  const res = await fetch(`http://your-api-domain.com/api/customers/${params.id}`, {
    cache: "no-store", // avoid caching stale data
  });

  if (!res.ok) return notFound();

  const customer = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Customer Details</h1>
      <p><strong>Name:</strong> {customer.full_name}</p>
      <p><strong>Email:</strong> {customer.email}</p>
      <p><strong>Phone:</strong> {customer.phone}</p>
      <p><strong>Address:</strong> {customer.address}, {customer.city}, {customer.country} {customer.postal_code}</p>
      <p><strong>Status:</strong> {customer.status}</p>
      <p><strong>Notes:</strong> {customer.notes}</p>
    </div>
  );
}

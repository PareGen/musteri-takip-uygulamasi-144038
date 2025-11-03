'use client';

import { useCustomers } from '@/features/customers/hooks/use-customers';

export default function DashboardPage() {
  const { data: customers, isLoading } = useCustomers();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <p className="text-muted-foreground mb-6">Main interface for logged-in users to manage customer profiles and interactions.</p>
      
      <div className="grid gap-4">
        {customers?.map((customer: any) => (
          <div key={customer.id} className="border rounded p-4">
            <pre>{JSON.stringify(customer, null, 2)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}

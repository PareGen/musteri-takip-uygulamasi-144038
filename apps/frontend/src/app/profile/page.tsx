'use client';

import { useCustomers } from '@/features/customers/hooks/use-customers';

export default function CustomerProfileManagementPage() {
  const { data: customers, isLoading } = useCustomers();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Customer Profile Management</h1>
      <p className="text-muted-foreground mb-6">Manage customer profiles, including details and interaction history.</p>
      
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

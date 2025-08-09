'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import OrderList from '@/components/OrderList';
import { useAuth } from '@/hooks/useAuth';
import { orders as seedOrders } from '@/lib/data';
import { Order } from '@/types/order';

export default function OrdersPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/signin');
      return;
    }

    // Filter orders by current user
    const filteredOrders = seedOrders.filter(order => order.userId === user?.id);
    setUserOrders(filteredOrders);
    setIsLoading(false);
  }, [isAuthenticated, user, router]);

  const handleViewOrder = (orderId: string) => {
    router.push(`/orders/${orderId}`);
  };

  if (!isAuthenticated || isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order History</h1>
          <p className="text-gray-600">View and track your past orders</p>
        </div>

        <OrderList 
          orders={userOrders} 
          onViewOrder={handleViewOrder}
        />
      </div>
    </div>
  );
}
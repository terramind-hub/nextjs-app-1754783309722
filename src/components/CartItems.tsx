'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '@/types/cart';
import { cn } from '@/lib/utils';

interface CartItemsProps {
  items?: CartItem[];
  onUpdate?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
}

export default function CartItems({ 
  items = [], 
  onUpdate = () => {}, 
  onRemove = () => {} 
}: CartItemsProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleQuantityChange = (id: string, newQuantity: number) => {
    // Validate quantity (minimum 1, maximum 99)
    const validQuantity = Math.max(1, Math.min(99, newQuantity));
    setQuantities(prev => ({ ...prev, [id]: validQuantity }));
    
    if (typeof onUpdate === 'function') {
      onUpdate(id, validQuantity);
    }
  };

  const handleInputChange = (id: string, value: string) => {
    const numValue = parseInt(value) || 1;
    handleQuantityChange(id, numValue);
  };

  const handleRemove = (id: string) => {
    if (typeof onRemove === 'function') {
      onRemove(id);
    }
  };

  const getItemQuantity = (item: CartItem) => {
    return quantities[item.id] ?? item.quantity ?? 1;
  };

  const calculateItemTotal = (item: CartItem) => {
    const quantity = getItemQuantity(item);
    return (item.price * quantity).toFixed(2);
  };

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg
            className="mx-auto h-12 w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          Your cart is empty
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Add some products to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800"
        >
          {/* Product Image */}
          <div className="flex-shrink-0">
            <img
              src={item.image || '/placeholder-product.jpg'}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-md"
            />
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
              {item.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              ${item.price.toFixed(2)} each
            </p>
            {item.variant && (
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {item.variant}
              </p>
            )}
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(item.id, getItemQuantity(item) - 1)}
              disabled={getItemQuantity(item) <= 1}
              className="h-8 w-8 p-0"
            >
              <Minus className="h-3 w-3" />
            </Button>
            
            <Input
              type="number"
              min="1"
              max="99"
              value={getItemQuantity(item)}
              onChange={(e) => handleInputChange(item.id, e.target.value)}
              className="w-16 h-8 text-center text-sm"
            />
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(item.id, getItemQuantity(item) + 1)}
              disabled={getItemQuantity(item) >= 99}
              className="h-8 w-8 p-0"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          {/* Item Total */}
          <div className="text-right min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              ${calculateItemTotal(item)}
            </p>
          </div>

          {/* Remove Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleRemove(item.id)}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}
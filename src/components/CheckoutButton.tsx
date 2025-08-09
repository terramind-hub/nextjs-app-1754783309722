'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CheckoutButtonProps {
  total: number;
  disabled?: boolean;
  onClick?: () => void;
}

export default function CheckoutButton({ 
  total, 
  disabled = false, 
  onClick = () => {} 
}: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleClick = async () => {
    if (disabled || isLoading) return;
    
    setIsLoading(true);
    try {
      await onClick();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-lg font-semibold">
        <span>Total:</span>
        <span>{formatCurrency(total)}</span>
      </div>
      
      <Button
        onClick={handleClick}
        disabled={disabled || isLoading || total <= 0}
        className={cn(
          "w-full py-3 text-lg font-medium",
          isLoading && "opacity-50 cursor-not-allowed"
        )}
        size="lg"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Processing...
          </div>
        ) : (
          `Proceed to Checkout • ${formatCurrency(total)}`
        )}
      </Button>
      
      {total <= 0 && (
        <p className="text-sm text-muted-foreground text-center">
          Your cart is empty
        </p>
      )}
    </div>
  );
}
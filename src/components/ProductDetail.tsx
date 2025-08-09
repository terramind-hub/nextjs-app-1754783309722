'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { cn } from '@/lib/utils';

interface ProductDetailProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductDetail({ product, onAddToCart = () => {} }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
  };

  const images = product.images || [product.image];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="aspect-square relative overflow-hidden rounded-lg border">
          <Image
            src={images[selectedImage] || product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  "aspect-square relative overflow-hidden rounded-md border-2 transition-colors",
                  selectedImage === index ? "border-primary" : "border-muted"
                )}
              >
                <Image
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 25vw, 12.5vw"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-semibold text-primary mt-2">
            ${product.price.toFixed(2)}
          </p>
        </div>

        {product.description && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>
        )}

        {product.category && (
          <div>
            <span className="inline-block px-3 py-1 bg-muted rounded-full text-sm">
              {product.category}
            </span>
          </div>
        )}

        {/* Quantity Selector */}
        <div className="space-y-2">
          <label htmlFor="quantity" className="text-sm font-medium">
            Quantity
          </label>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              -
            </Button>
            <span className="w-12 text-center font-medium">{quantity}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </Button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          size="lg"
          className="w-full"
        >
          Add to Cart
        </Button>

        {/* Product Details */}
        {(product.brand || product.sku) && (
          <div className="border-t pt-6 space-y-2">
            <h3 className="text-lg font-semibold">Product Details</h3>
            {product.brand && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Brand:</span>
                <span>{product.brand}</span>
              </div>
            )}
            {product.sku && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">SKU:</span>
                <span>{product.sku}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Availability:</span>
              <span className={cn(
                "font-medium",
                product.inStock ? "text-green-600" : "text-red-600"
              )}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
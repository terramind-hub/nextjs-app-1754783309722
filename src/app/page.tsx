import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import { products } from '@/lib/data';

export default function HomePage() {
  // Filter featured products from seed data
  const featuredProducts = products.filter(product => product.featured || false).slice(0, 8);

  return (
    <main className="min-h-screen">
      <Hero />
      
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover our handpicked selection of premium products
            </p>
          </div>
          
          {featuredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                No featured products available at the moment.
              </p>
            </div>
          ) : (
            <ProductGrid 
              products={featuredProducts} 
              showAddToCart={true}
            />
          )}
        </div>
      </section>
    </main>
  );
}
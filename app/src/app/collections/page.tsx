
import ProductCard from '@/components/main/ProductCard';
import { products } from '@/lib/placeholder-data';
import type { Product } from '@/lib/types';

export default function CollectionsPage() {
  const productsByCategory: { [key: string]: Product[] } = products.reduce((acc, product) => {
    const { category } = product;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as { [key: string]: Product[] });

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Nos Collections
      </h1>
      <div className="space-y-12">
        {Object.entries(productsByCategory).map(([category, categoryProducts]) => (
          <section key={category} id={category.toLowerCase()}>
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
              Collection {category}
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
              {categoryProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

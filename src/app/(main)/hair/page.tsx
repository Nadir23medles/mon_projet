import ProductCard from '@/components/main/ProductCard';
import { products } from '@/lib/placeholder-data';
import type { Product } from '@/lib/types';

export default function HairPage() {
  // NOTE: This is placeholder data. In a real application, you would fetch products categorized under "hair".
  const hairProducts = products.slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Collection Cheveux
      </h1>
      <p className="mb-8 text-lg text-muted-foreground">
        Découvrez notre sélection de produits pour des cheveux sains et éclatants.
      </p>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {hairProducts.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

import ProductCard from '@/components/main/ProductCard';
import { products } from '@/lib/placeholder-data';
import type { Product } from '@/lib/types';

const hairCategories: Product['subCategory'][] = [
  'Meilleures Ventes',
  'Alimentation et Compléments',
  'Shampoings',
  'Produits de Coiffage',
  'Produits de Coloration et Traitement Chimique',
];

export default function HairPage() {
  const hairProducts = products.filter(p => p.category === 'Cheveux');

  const productsByCategory = hairCategories.map(category => ({
    name: category,
    products: hairProducts.filter(p => p.subCategory === category),
  })).filter(group => group.products.length > 0);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Collection Cheveux
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Découvrez notre sélection de produits pour des cheveux sains et éclatants, des soins quotidiens aux traitements spécialisés.
        </p>
      </div>
      
      <div className="mt-12 space-y-16">
        {productsByCategory.map(({ name, products }) => (
          <section key={name}>
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              {name}
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
              {products.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
        {productsByCategory.length === 0 && (
          <p className="text-center text-muted-foreground">Aucun produit trouvé dans cette collection pour le moment.</p>
        )}
      </div>
    </div>
  );
}

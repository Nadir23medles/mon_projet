
import ProductCard from '@/components/main/ProductCard';
import { products } from '@/lib/placeholder-data';
import type { Product } from '@/lib/types';

const faceCategories: (Product['subCategory'] | 'Nettoyants' | 'Toniques & Essences' | 'Sérums & Traitements Ciblés' | 'Crèmes Hydratantes' | 'Protection Solaire')[] = [
  'Nettoyants',
  'Toniques & Essences',
  'Sérums & Traitements Ciblés',
  'Crèmes Hydratantes',
  'Protection Solaire',
];

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD') // separate accent from letter
    .replace(/[\u0300-\u036f]/g, '') // remove all separated accents
    .replace(/\s+/g, '-') // replace spaces with -
    .replace(/[^\w-]+/g, '') // remove all non-word chars
    .replace(/--+/g, '-'); // replace multiple - with single -
};

export default function FacePage() {
  const faceProducts = products.filter(p => p.category === 'Visage');

  const productsByCategory = faceCategories.map(category => ({
    name: category,
    id: slugify(category!),
    products: faceProducts.filter(p => p.subCategory === category),
  }));

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Collection Visage
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Explorez nos soins du visage conçus pour révéler la beauté naturelle de votre peau.
        </p>
      </div>
      
      <div className="mt-12 space-y-16">
        {productsByCategory.map(({ name, id, products }) => (
          <section key={name} id={id} className="scroll-mt-20">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              {name}
            </h2>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                {products.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Aucun produit trouvé dans cette catégorie pour le moment.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

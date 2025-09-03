'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Ajouté au panier",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  return (
    <div className="group relative">
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-200">
        <Link href={`/products/${product.id}`}>
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={600}
              height={600}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.dataAiHint}
            />
        </Link>
      </div>
      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-foreground">
            <Link href={`/products/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.brand}</p>
        </div>
        <p className="text-sm font-medium text-foreground">{product.price.toFixed(2)} €</p>
      </div>
       <div className="absolute bottom-24 left-1/2 w-11/12 -translate-x-1/2">
        <Button 
          onClick={handleAddToCart}
          className="w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-label={`Ajouter ${product.name} au panier`}
        >
          Ajouter au Panier
        </Button>
       </div>
    </div>
  );
}

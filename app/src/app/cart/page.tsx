
'use client';

import { useCart } from '@/hooks/use-cart';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, cartCount } = useCart();

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center sm:px-6 lg:px-8">
        <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">Votre panier est vide</h1>
        <p className="mt-2 text-muted-foreground">Il semble que vous n'ayez encore rien ajouté à votre panier.</p>
        <Button asChild className="mt-6">
          <Link href="/">Continuer mes achats</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Votre Panier</h1>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul role="list" className="divide-y divide-border">
            {cartItems.map(({ product, quantity }) => (
              <li key={product.id} className="flex py-6">
                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={100}
                    height={100}
                    className="h-full w-full object-cover object-center"
                    data-ai-hint={product.dataAiHint}
                  />
                </div>
                <div className="ml-4 flex flex-1 flex-col">
                  <div>
                    <div className="flex justify-between text-base font-medium text-foreground">
                      <h3>
                        <Link href={`/products/${product.id}`}>{product.name}</Link>
                      </h3>
                      <p className="ml-4">{(product.price * quantity).toFixed(2)} €</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{product.brand}</p>
                  </div>
                  <div className="flex flex-1 items-end justify-between text-sm">
                    <div className="flex items-center">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity - 1)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input type="number" value={quantity} readOnly className="mx-2 h-8 w-14 text-center" />
                       <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex">
                      <Button variant="ghost" type="button" className="font-medium text-destructive hover:text-destructive" onClick={() => removeFromCart(product.id)}>
                        <Trash2 className="mr-1 h-4 w-4" /> Supprimer
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Résumé de la Commande</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between">
                <span>Livraison</span>
                <span>0.00 €</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{totalPrice.toFixed(2)} €</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg">Passer à la caisse</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

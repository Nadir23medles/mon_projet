'use client';

import Link from 'next/link';
import { ShoppingBag, User, Menu, Dna } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import CountrySelector from './CountrySelector';
import SearchBar from './SearchBar';
import { useCart } from '@/hooks/use-cart';

const navLinks = [
  { href: '/#featured', label: 'Featured' },
  { href: '/products', label: 'All Products' },
  { href: '/brands', label: 'Brands' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground transition-opacity hover:opacity-80">
              <Dna className="h-6 w-6" />
              <span>DermoChic</span>
            </Link>
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
            <SearchBar />
          </div>

          <div className="flex items-center justify-end space-x-4">
             <div className="hidden lg:block">
               <CountrySelector />
             </div>
            <nav className="hidden items-center space-x-4 lg:flex">
              <Link href="/account">
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">My Account</span>
                </Button>
              </Link>
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {cartCount}
                    </span>
                  )}
                  <span className="sr-only">Shopping Cart</span>
                </Button>
              </Link>
            </nav>
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-xs">
                  <div className="flex h-full flex-col p-4">
                    <div className="mb-6">
                      <SearchBar />
                    </div>
                    <nav className="flex flex-col space-y-4">
                      {navLinks.map(({ href, label }) => (
                        <Link key={href} href={href} className="text-lg font-medium text-foreground transition-colors hover:text-foreground/70">
                            {label}
                        </Link>
                      ))}
                    </nav>
                    <div className="mt-auto space-y-4">
                      <CountrySelector />
                      <div className="flex items-center justify-between border-t pt-4">
                         <Link href="/account" className="flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-foreground/70">
                            <User className="h-5 w-5" />
                            <span>Account</span>
                         </Link>
                         <Link href="/cart" className="flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-foreground/70">
                           <ShoppingBag className="h-5 w-5" />
                            <span>Cart ({cartCount})</span>
                         </Link>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
         <div className="flex w-full items-center justify-center border-t py-2 lg:hidden">
            <SearchBar />
          </div>
      </div>
    </header>
  );
}

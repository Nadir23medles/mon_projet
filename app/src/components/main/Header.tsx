
'use client';

import Link from 'next/link';
import { ShoppingBag, User, Menu, Dna } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import SearchBar from './SearchBar';
import { useCart } from '@/hooks/use-cart';
import NavigationMenu from './NavigationMenu';
import CurrencySelector from './CurrencySelector';
import { AuthDialog } from './AuthDialog';

const navLinks = [
  { 
    label: 'Cheveux',
    dropdown: [
      { label: 'Voir tout', href: '/hair' },
      { label: 'Marques', href: '/hair#marques' },
      { label: 'Meilleures Ventes', href: '/hair#meilleures-ventes' },
      { label: 'Alimentation et Compléments', href: '/hair#alimentation-et-complements' },
      { label: 'Shampoings', href: '/hair#shampoings' },
      { label: 'Produits de Coiffage', href: '/hair#produits-de-coiffage' },
      { label: 'Produits de Coloration et Traitement Chimique', href: '/hair#produits-de-coloration-et-traitement-chimique' },
    ]
  },
  { 
    label: 'Visage',
    dropdown: [
      { label: 'Voir tout', href: '/face' },
      { label: 'Nettoyants', href: '/face#nettoyants' },
      { label: 'Toniques & Essences', href: '/face#toniques-essences' },
      { label: 'Sérums & Traitements Ciblés', href: '/face#serums-traitements-cibles' },
      { label: 'Crèmes Hydratantes', href: '/face#cremes-hydratantes' },
      { label: 'Protection Solaire', href: '/face#protection-solaire' },
    ]
  },
  { 
    label: 'Corps',
    dropdown: [
      { label: 'Produits d\'Hygiène', href: '/body/hygiene' },
      { label: 'Produits de Beauté & Bien-être', href: '/body/beauty-wellness' },
    ]
  },
  { 
    label: 'Soins',
    dropdown: [
      { label: 'Soins du Visage', href: '/care/face' },
      { label: 'Soins du Corps', href: '/care/body' },
      { label: 'Soins des Cheveux', href: '/care/hair' },
      { label: 'Soins des Mains et des Pieds', href: '/care/hands-feet' },
    ]
  },
  { href: '/collections', label: 'Collections' },
  { href: '/promotions', label: 'Promotions' },
  { href: '/exclusif', label: 'Exclusif' },
];


export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground transition-opacity hover:opacity-80">
              <Dna className="h-6 w-6" />
              <span className="hidden sm:inline">DermoChic</span>
            </Link>
          </div>

          <div className="flex-1 justify-center px-4 hidden lg:flex">
            <SearchBar />
          </div>

          <div className="flex items-center justify-end space-x-2 md:space-x-4">
            <div className="hidden items-center space-x-2 lg:flex">
               <CurrencySelector />
               <AuthDialog>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Compte</span>
                </Button>
              </AuthDialog>
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {cartCount}
                    </span>
                  )}
                  <span className="sr-only">Panier</span>
                </Button>
              </Link>
            </div>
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
                      {navLinks.map((link) => (
                        <div key={link.label || link.href}>
                        {link.dropdown ? (
                           <div className="space-y-2">
                             <p className="text-lg font-medium text-foreground">{link.label}</p>
                             <div className="flex flex-col space-y-2 pl-4">
                              {link.dropdown.map(subLink => (
                                 <Link key={subLink.href} href={subLink.href} className="text-base text-foreground/80 transition-colors hover:text-foreground/70">
                                  {subLink.label}
                                </Link>
                              ))}
                             </div>
                           </div>
                         ) : (
                          <Link href={link.href!} className="text-lg font-medium text-foreground transition-colors hover:text-foreground/70">
                              {link.label}
                          </Link>
                         )}
                        </div>
                      ))}
                    </nav>
                    <div className="mt-auto space-y-4">
                       <div className="border-t pt-4">
                        <CurrencySelector />
                       </div>
                      <div className="flex items-center justify-between border-t pt-4">
                         <AuthDialog>
                           <button className="flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-foreground/70">
                              <User className="h-5 w-5" />
                              <span>Compte</span>
                           </button>
                         </AuthDialog>
                         <Link href="/cart" className="flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-foreground/70">
                           <ShoppingBag className="h-5 w-5" />
                            <span>Panier ({cartCount})</span>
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
         <div className="hidden h-12 items-center justify-center lg:flex">
            <NavigationMenu links={navLinks} />
         </div>
      </div>
    </header>
  );
}

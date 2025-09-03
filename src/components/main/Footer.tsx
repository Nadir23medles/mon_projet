import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dna, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card text-foreground">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <Dna className="h-6 w-6" />
              <span>DermoChic</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Dermo-cosmétiques haut de gamme pour une peau radieuse.
            </p>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80"><Facebook size={20} /></Link>
              <Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80"><Instagram size={20} /></Link>
              <Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80"><Twitter size={20} /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold">Boutique</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Nouveautés</Link></li>
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Meilleures Ventes</Link></li>
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Soins de la Peau</Link></li>
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Coffrets</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Service Client</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Contactez-nous</Link></li>
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">FAQ</Link></li>
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Livraison & Retours</Link></li>
              <li><Link href="#" className="text-muted-foreground transition-opacity hover:opacity-80">Suivre ma Commande</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Newsletter</h3>
            <p className="mt-4 text-sm text-muted-foreground">Abonnez-vous pour recevoir les dernières informations sur les soldes, les nouveautés et plus encore.</p>
            <form className="mt-4 flex items-center gap-2">
              <Input type="email" placeholder="Entrez votre email" className="bg-background" />
              <Button type="submit" variant="default" size="sm">S'abonner</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DermoChic. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

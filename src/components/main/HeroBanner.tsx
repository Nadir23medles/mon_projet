import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroBanner() {
  return (
    <section className="relative h-[60vh] w-full bg-background">
      <Image
        src="https://picsum.photos/1600/900"
        alt="Promotion DermoChic"
        layout="fill"
        objectFit="cover"
        className="opacity-20"
        data-ai-hint="skincare products"
      />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-foreground">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Pur. Puissant. Personnel.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Découvrez notre collection exclusive de dermo-cosmétiques, élaborée avec les meilleurs ingrédients pour les besoins uniques de votre peau.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="transition-transform duration-300 hover:scale-105">
            <Link href="/collections">Découvrir la Collection</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

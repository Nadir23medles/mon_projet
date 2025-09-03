export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  brand: string;
  skinType: string[];
  ingredients: string[];
  dataAiHint: string;
  category: 'Visage' | 'Cheveux' | 'Corps' | 'Soins';
  subCategory?: 
    // Cheveux
    'Marques' | 
    'Meilleures Ventes' | 
    'Alimentation et Compléments' | 
    'Shampoings' | 
    'Produits de Coiffage' | 
    'Produits de Coloration et Traitement Chimique' |
    // Visage
    'Nettoyants' |
    'Toniques & Essences' |
    'Sérums & Traitements Ciblés' |
    'Crèmes Hydratantes' |
    'Protection Solaire';
}

export interface Country {
  code: string;
  name: string;
  flag: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
    id: string;
    customerName: string;
    customerEmail: string;
    total: number;
    status: 'Pending' | 'Fulfilled' | 'Cancelled';
    date: Date;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    totalSpent: number;
    joinDate: Date;
}

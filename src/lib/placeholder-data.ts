import type { Product, Country, Order, Customer } from '@/lib/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Hydra-Intense Serum',
    description: 'A deeply hydrating serum with hyaluronic acid for plump, youthful skin.',
    price: 75.00,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'La Roche-Posay',
    skinType: ['Dehydrated', 'Sensitive'],
    ingredients: ['Hyaluronic Acid', 'Vitamin B5'],
    dataAiHint: 'skincare serum'
  },
  {
    id: '2',
    name: 'Glow-Up Vitamin C Cream',
    description: 'Brightening cream packed with antioxidants to fight free radicals.',
    price: 89.99,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'Vichy',
    skinType: ['Dull', 'Normal'],
    ingredients: ['Vitamin C', 'Peptides'],
    dataAiHint: 'face cream'
  },
  {
    id: '3',
    name: 'Clear Skin Foaming Cleanser',
    description: 'Gentle foaming cleanser that removes impurities without stripping the skin.',
    price: 32.50,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'CeraVe',
    skinType: ['Oily', 'Acne-Prone'],
    ingredients: ['Salicylic Acid', 'Niacinamide'],
    dataAiHint: 'face wash'
  },
  {
    id: '4',
    name: 'Age-Defy Retinol Night Cream',
    description: 'Powerful night cream to reduce the appearance of fine lines and wrinkles.',
    price: 120.00,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'Avène',
    skinType: ['Mature', 'All'],
    ingredients: ['Retinol', 'Ceramides'],
    dataAiHint: 'night cream'
  },
  {
    id: '5',
    name: 'Sun-Shield Mineral SPF 50',
    description: 'Broad-spectrum mineral sunscreen for sensitive skin protection.',
    price: 45.00,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'La Roche-Posay',
    skinType: ['Sensitive', 'All'],
    ingredients: ['Zinc Oxide', 'Titanium Dioxide'],
    dataAiHint: 'sunscreen bottle'
  },
  {
    id: '6',
    name: 'Soothing Oat Kernel Mask',
    description: 'A calming face mask to soothe irritation and redness.',
    price: 55.00,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'Avène',
    skinType: ['Sensitive', 'Dry'],
    ingredients: ['Oat Kernel Extract', 'Glycerin'],
    dataAiHint: 'face mask'
  },
  {
    id: '7',
    name: 'Purifying Clay Mask',
    description: 'A detoxifying clay mask to unclog pores and refine skin texture.',
    price: 48.00,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'Vichy',
    skinType: ['Oily', 'Combination'],
    ingredients: ['Kaolin Clay', 'Bentonite Clay'],
    dataAiHint: 'cosmetic clay'
  },
  {
    id: '8',
    name: 'Barrier Repair Moisturizer',
    description: 'A rich moisturizer to restore and protect the skin\'s natural barrier.',
    price: 65.00,
    imageUrl: 'https://picsum.photos/600/600',
    brand: 'CeraVe',
    skinType: ['Dry', 'Damaged'],
    ingredients: ['Ceramides', 'Shea Butter'],
    dataAiHint: 'moisturizer jar'
  }
];

export const countries: Country[] = [
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
];

export const adminStats = [
    { title: "Total Revenue", value: "$45,231.89", change: "+20.1% from last month", icon: "DollarSign" },
    { title: "Subscriptions", value: "+2350", change: "+180.1% from last month", icon: "Users" },
    { title: "Sales", value: "+12,234", change: "+19% from last month", icon: "CreditCard" },
    { title: "Active Now", value: "+573", change: "+201 since last hour", icon: "Activity" },
];

export const recentOrders: Order[] = [
    { id: 'ORD001', customerName: 'Liam Johnson', customerEmail: 'liam@example.com', total: 250.00, status: 'Fulfilled', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
    { id: 'ORD002', customerName: 'Olivia Smith', customerEmail: 'olivia@example.com', total: 150.00, status: 'Fulfilled', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
    { id: 'ORD003', customerName: 'Noah Williams', customerEmail: 'noah@example.com', total: 350.00, status: 'Pending', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
    { id: 'ORD004', customerName: 'Emma Brown', customerEmail: 'emma@example.com', total: 450.00, status: 'Fulfilled', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
    { id: 'ORD005', customerName: 'Ava Jones', customerEmail: 'ava@example.com', total: 550.00, status: 'Cancelled', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
];

export const customers: Customer[] = [
    { id: 'CUST001', name: 'Liam Johnson', email: 'liam@example.com', totalSpent: 2500.00, joinDate: new Date('2023-01-15') },
    { id: 'CUST002', name: 'Olivia Smith', email: 'olivia@example.com', totalSpent: 1500.00, joinDate: new Date('2023-02-20') },
    { id: 'CUST003', name: 'Noah Williams', email: 'noah@example.com', totalSpent: 3500.00, joinDate: new Date('2023-03-10') },
    { id: 'CUST004', name: 'Emma Brown', email: 'emma@example.com', totalSpent: 4500.00, joinDate: new Date('2023-04-05') },
    { id: 'CUST005', name: 'Ava Jones', email: 'ava@example.com', totalSpent: 5500.00, joinDate: new Date('2023-05-21') },
];

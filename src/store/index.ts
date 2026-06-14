import { create } from 'zustand';

export interface CartItem {
  id: string;
  product: string;
  variant: string; // Nuevo: Para saber si compró Hombre o Mujer
  color: string;
  decal: string;
  size: string;
  price: number;
}

interface DesignState {
  color: string;
  logoDecal: string;
  activeProduct: string;
  variant: 'man' | 'woman'; // Nuevo Estado
  decalScale: number;
  logoPos: [number, number];
  cart: CartItem[];
  isCartOpen: boolean;

  setColor: (color: string) => void;
  setLogoDecal: (logo: string) => void;
  setActiveProduct: (product: string) => void;
  setVariant: (variant: 'man' | 'woman') => void; // Nuevo Setter
  setDecalScale: (scale: number) => void;
  setLogoPos: (pos: [number, number]) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  toggleCart: () => void;
}

export const useStore = create<DesignState>((set) => ({
  color: '#80fa63',
  logoDecal: '/icono.svg',
  activeProduct: 'shirt',
  variant: 'man', // Por defecto Hombre
  decalScale: 0.15,
  logoPos: [0, 0.04],
  cart: [],
  isCartOpen: false,

  setColor: (color) => set({ color }),
  setLogoDecal: (logo) => set({ logoDecal: logo }),
  setActiveProduct: (product) => set({ activeProduct: product }),
  setVariant: (variant) => set({ variant }),
  setDecalScale: (scale) => set({ decalScale: scale }),
  setLogoPos: (pos) => set({ logoPos: pos }),
  
  addToCart: (item) => set((state) => ({ cart: [...state.cart, item], isCartOpen: true })),
  removeFromCart: (id) => set((state) => ({ cart: state.cart.filter((i) => i.id !== id) })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
}));
// Studio Ocotillo: a fictional desert painter. Every painting is drawn in code (Painting.astro); nothing is copied or stock.
export type Palette = { skyTop: string; skyBottom: string; sun: string; far: string; mid: string; near: string; plant: string };
export type Artwork = {
  id: string;
  title: string;
  year: number;
  size: string;         // canvas size, inches
  medium: string;
  status: 'available' | 'sold';
  price?: number;       // original, USD
  seed: number;
  sun: { x: number; y: number; r: number };
  mesa?: boolean;
  plants?: number;      // how many ocotillo stalks
  stars?: boolean;
  palette: Palette;
  ratio: 'landscape' | 'portrait' | 'square';
};

export const artworks: Artwork[] = [
  {
    id: 'long-light', title: 'Long Light, Marfa', year: 2026, size: '36 × 48 in', medium: 'Oil on canvas',
    status: 'available', price: 2400, seed: 7, sun: { x: 0.7, y: 0.36, r: 0.11 }, mesa: true, plants: 3, ratio: 'landscape',
    palette: { skyTop: '#F1D9B5', skyBottom: '#EDC497', sun: '#B4472A', far: '#D9A77A', mid: '#9C5B3B', near: '#3A2A20', plant: '#2A1E17' },
  },
  {
    id: 'chisos-blue', title: 'Chisos Blue', year: 2026, size: '24 × 30 in', medium: 'Oil on linen',
    status: 'sold', seed: 21, sun: { x: 0.28, y: 0.3, r: 0.08 }, mesa: true, plants: 0, ratio: 'portrait',
    palette: { skyTop: '#C9D4D6', skyBottom: '#E9DCC6', sun: '#F3E9DA', far: '#8FA3AD', mid: '#5D7380', near: '#2F3A40', plant: '#1E2529' },
  },
  {
    id: 'ocotillo-bloom', title: 'Ocotillo Bloom', year: 2025, size: '30 × 30 in', medium: 'Oil on canvas',
    status: 'available', price: 1800, seed: 3, sun: { x: 0.5, y: 0.32, r: 0.14 }, plants: 6, ratio: 'square',
    palette: { skyTop: '#F6E4C8', skyBottom: '#F2CFA8', sun: '#E0A25A', far: '#E7BF95', mid: '#C78D5E', near: '#7A4A2E', plant: '#A3401F' },
  },
  {
    id: 'night-road', title: 'Night Road West', year: 2025, size: '40 × 30 in', medium: 'Oil on canvas',
    status: 'available', price: 2100, seed: 44, sun: { x: 0.78, y: 0.24, r: 0.05 }, stars: true, mesa: true, plants: 2, ratio: 'landscape',
    palette: { skyTop: '#1C2233', skyBottom: '#3D3550', sun: '#F3E9DA', far: '#4B4560', mid: '#2E2A3C', near: '#15131C', plant: '#0D0C12' },
  },
  {
    id: 'agua-fria', title: 'Agua Fria at Dusk', year: 2025, size: '24 × 36 in', medium: 'Oil on panel',
    status: 'sold', seed: 12, sun: { x: 0.4, y: 0.5, r: 0.12 }, plants: 1, ratio: 'portrait',
    palette: { skyTop: '#E9B7A0', skyBottom: '#F4D7B9', sun: '#C2512F', far: '#C99A86', mid: '#8E5D52', near: '#3F2A28', plant: '#2A1E17' },
  },
  {
    id: 'big-bend-noon', title: 'Big Bend Noon', year: 2024, size: '48 × 36 in', medium: 'Oil on canvas',
    status: 'available', price: 2800, seed: 90, sun: { x: 0.18, y: 0.22, r: 0.07 }, mesa: true, plants: 4, ratio: 'landscape',
    palette: { skyTop: '#DCE3DE', skyBottom: '#F3E9DA', sun: '#FFF6E5', far: '#C9B79B', mid: '#B07E56', near: '#5C3B26', plant: '#3E2A1C' },
  },
];

export type PrintSize = { label: string; price: number };
export const printSizes: PrintSize[] = [
  { label: '8 × 10 in', price: 40 },
  { label: '12 × 16 in', price: 65 },
  { label: '18 × 24 in', price: 110 },
];
// Archival giclée prints of these paintings
export const prints = ['long-light', 'chisos-blue', 'night-road'];

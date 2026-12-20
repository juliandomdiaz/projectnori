// The demo sites shown on the homepage. Every business here is fictional; all content is ours.
export type Demo = {
  slug: string;
  name: string;          // fictional business name
  kind: string;          // what type of site it shows off
  pitch: string;         // one short line, shown on the card and in list view
  shows: string[];       // features the demo demonstrates
  palette: { bg: string; ink: string; accent: string; soft: string };
  canvas: { x: number; y: number; rotate: number }; // position on the desktop canvas, in px from canvas center
  status: 'live' | 'building';
};

export const demos: Demo[] = [
  {
    slug: 'ocotillo',
    name: 'Studio Ocotillo',
    kind: 'Art portfolio + shop',
    pitch: 'Desert paintings, a gallery that breathes, and prints you can buy.',
    shows: ['Gallery', 'Online shop', 'Commissions form'],
    palette: { bg: '#F3E9DA', ink: '#2A1E17', accent: '#A3401F', soft: '#E4CDB0' },
    canvas: { x: -235, y: -135, rotate: -3 },
    status: 'live',
  },
  {
    slug: 'paloma',
    name: 'Paloma Café',
    kind: 'Café + restaurant',
    pitch: 'A neighborhood café with a menu that makes you hungry.',
    shows: ['Menu', 'Hours + map', 'Reservations'],
    palette: { bg: '#F7DCD6', ink: '#3B2418', accent: '#46664A', soft: '#EFC2B9' },
    canvas: { x: 30, y: 155, rotate: 2 },
    status: 'building',
  },
  {
    slug: 'rally',
    name: 'Rally Strength',
    kind: 'Fitness coach',
    pitch: 'Coaching programs, real results, and booking in two taps.',
    shows: ['Programs', 'Results', 'Booking'],
    palette: { bg: '#101114', ink: '#F4F4F2', accent: '#3D5AFE', soft: '#23252C' },
    canvas: { x: 275, y: -150, rotate: -1.5 },
    status: 'building',
  },
];

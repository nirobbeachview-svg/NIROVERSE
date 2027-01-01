import type { Metadata } from 'next';
import './globals.css';
import './glass.css';
import Atmosphere from './Atmosphere';
export const metadata: Metadata = { title: 'EXPLORE X — Discover. Connect. Share.', description: 'An immersive social discovery platform for places, people, moments and learning communities across Bangladesh and beyond.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Atmosphere />{children}</body></html>; }

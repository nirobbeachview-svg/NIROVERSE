import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'EXPLORE X — Discover. Connect. Share.', description: 'An immersive social discovery platform for places, people, moments and learning communities across Bangladesh and beyond.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

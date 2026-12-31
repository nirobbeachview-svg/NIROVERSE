import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NIROVERSE — Learn. Connect. Explore.',
  description: 'One connected space for learning, people and discovery. Made for Bangladesh, open to everyone.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

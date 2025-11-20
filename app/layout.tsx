import './globals.css';
import { Playfair_Display, Lato } from 'next/font/google';
import type { Metadata } from 'next';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair-display',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['100', '300', '400', '700', '900'],
  display: 'swap',
  variable: '--font-lato',
});

export const metadata: Metadata = {
  title: 'Chic Couture Boutique',
  description: 'Elevate your style with our exquisite fashion collections.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${lato.variable}`}>
      <body className="font-lato antialiased text-gray-800 bg-white">
        {children}
      </body>
    </html>
  );
}

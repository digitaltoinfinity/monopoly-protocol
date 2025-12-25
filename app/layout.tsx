import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google';
import SmoothScroll from '@/components/sections/SmoothScroll'; 

// --- FONT SETUP ---
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Monopoly Protocol',
  description: 'Total Dominance.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${mono.variable}`}>
      <body className="bg-black text-white antialiased">
        
        {/* ONLY ONE INSTANCE OF SMOOTHSCROLL WRAPPING CHILDREN */}
        <SmoothScroll>
          {children}
        </SmoothScroll>

      </body>
    </html>
  );
}
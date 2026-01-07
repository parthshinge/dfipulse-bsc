import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-main',
  weight: ['300', '400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'DeFiPulse BSC | Maximize Your Crypto Yields',
  description: 'Automated yield aggregation, portfolio management, and gas-optimized swaps on Binance Smart Chain.',
  keywords: 'DeFi, BSC, Yield Farming, Crypto, Binance Smart Chain, Portfolio Management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={outfit.className}>
        {children}
      </body>
    </html>
  );
}

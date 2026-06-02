import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PixelForge — Digital Design Agency',
  description:
    'PixelForge crafts stunning digital experiences — UI/UX, web development, branding, and digital marketing.',
  keywords: ['design agency', 'web development', 'UI UX', 'branding'],
  openGraph: {
    title: 'PixelForge — Digital Design Agency',
    description: 'We craft digital experiences that inspire.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${inter.variable} font-body bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors duration-300 cursor-none`}
      >
        {children}
      </body>
    </html>
  );
}

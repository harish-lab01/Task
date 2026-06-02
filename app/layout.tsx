import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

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
      <body className={`${inter.className} bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`}>
        {children}
      </body>
    </html>
  );
}

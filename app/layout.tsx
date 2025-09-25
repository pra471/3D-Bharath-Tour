import './globals.css';
import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import Navbar from '@/components/Navbar';
import AIAssistant from '@/components/AIAssistant';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-body',
  display: 'swap' 
});

const merriweather = Merriweather({ 
  subsets: ['latin'], 
  weight: ['400', '700'],
  variable: '--font-heading',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'Bharat Darshan 3D - Explore India\'s Heritage',
  description: 'Discover India\'s rich cultural heritage through immersive 360° tours and interactive maps. Experience monuments, festivals, and local stories like never before.',
  keywords: 'India, heritage, monuments, 360 tours, travel, culture, tourism',
  authors: [{ name: 'Bharat Darshan 3D Team' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Bharat Darshan 3D - Explore India\'s Heritage',
    description: 'Discover India\'s rich cultural heritage through immersive 360° tours and interactive maps.',
    type: 'website',
    locale: 'en_IN',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <head>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <script src="https://cdn.pannellum.org/2.5/pannellum.js" async></script>
        <link rel="stylesheet" href="https://cdn.pannellum.org/2.5/pannellum.css" />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="px-4 md:px-8 lg:px-16 py-8">
          {children}
        </main>
        <AIAssistant />
      </body>
    </html>
  );
}
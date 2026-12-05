import type { Metadata } from 'next';
import './globals.css';
import { DataProvider } from '@/context/DataContext';
import { SiteShell } from '@/components/layout/SiteShell';

export const metadata: Metadata = {
  title: 'REVA Furniture & Interiors | Custom Furniture Contractor for Homes, Villas & Offices',
  description:
    'REVA Furniture & Interiors by Mr. Kishor Suthar in Gandhidham, Kutch. Complete furniture contracts & turnkey interior solutions: Wardrobes & Sofas, Living Rooms, Kids Furniture, Dressing Areas, Terrace Waterproof Sofas, Balcony Makeovers, Foyer Units, and Office Spaces.',
  keywords: [
    'REVA Furniture',
    'REVA Interiors',
    'Furniture Contractor Gandhidham',
    'Kishor Suthar Gandhidham',
    'Villa Furniture Contract Gujarat',
    'Office Furniture Spaces Kutch',
    'Terrace Waterproof Sofas',
    'Balcony Makeover Gandhidham',
    'Kids Furniture Custom',
    'Wardrobe Sofa Design',
  ],
  authors: [{ name: 'REVA Furniture & Interiors' }, { name: 'Kishor Suthar' }],
  openGraph: {
    title: 'REVA Furniture & Interiors | From Concept to Comfort',
    description:
      'Custom furniture & turnkey interior contracts for Homes, Villas & Offices in Gandhidham, Kutch, Gujarat.',
    url: 'https://revainteriors.in',
    siteName: 'REVA Furniture & Interiors',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'REVA Furniture & Interiors Custom Work',
      },
    ],
    locale: 'en_IN',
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
      <body className="min-h-screen flex flex-col bg-[#F6FAF7] text-[#1F2E28] antialiased selection:bg-[#2E6F5E] selection:text-white">
        <DataProvider>
          <SiteShell>{children}</SiteShell>
        </DataProvider>
      </body>
    </html>
  );
}

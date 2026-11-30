import type { Metadata } from 'next';
import { Inter, Figtree, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tanmay Kumar Shrivastava | AI Safety, NLP & Quantitative Research',
  description:
    'Editorial portfolio of Tanmay Kumar Shrivastava (B.Tech in Data Science & AI, IIT Bhilai 2022–2026) — research at MATRA Lab, PAKDD 2026 & IEEE TKDE publications, WorldQuant BRAIN, and quantitative systems.',
  openGraph: {
    title: 'Tanmay Kumar Shrivastava | AI Safety, NLP & Quantitative Research',
    description:
      'B.Tech in Data Science & AI, IIT Bhilai. Mechanistic interpretability, knowledge-grounded LLMs, AI safety, and quantitative finance.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f6f4f0] text-[#171412] antialiased selection:bg-[#ff4829] selection:text-[#f6f4f0]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Tanmay Kumar Shrivastava | AI Safety, NLP & Quantitative Research',
  description:
    'Editorial portfolio of Tanmay Kumar Shrivastava (B.Tech in Data Science & AI, IIT Bhilai 2022–2026) — research at MATRA Lab, PAKDD 2026 & EACL 2027 publications, IEEE TKDE preprint, WorldQuant BRAIN, and quantitative systems.',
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
      className="scroll-smooth"
      style={
        {
          '--font-inter': "'Inter'",
          '--font-figtree': "'Figtree'",
          '--font-ibm-plex-mono': "'IBM Plex Mono'",
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700;900&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#f6f4f0] text-[#171412] antialiased selection:bg-[#ff4829] selection:text-[#f6f4f0]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

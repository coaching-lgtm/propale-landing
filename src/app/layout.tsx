import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Espace de Collaboration | Philippe Gillotin Coaching',
  description: 'Votre espace de collaboration personnalisé pour suivre votre accompagnement commercial.',
  keywords: ['coaching commercial', 'formation vente', 'Philippe Gillotin'],
  authors: [{ name: 'Philippe Gillotin' }],
  openGraph: {
    title: 'Espace de Collaboration | Philippe Gillotin Coaching',
    description: 'Votre espace de collaboration personnalisé pour suivre votre accompagnement commercial.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

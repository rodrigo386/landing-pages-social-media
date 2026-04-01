import type { Metadata } from 'next';
import { Outfit, DM_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'SocialGen — Conteúdo Profissional para Redes Sociais com IA | IAgentics',
  description:
    'Crie conteúdo profissional para Instagram, LinkedIn, TikTok e X com IA. Hashtags estratégicas, prompts para imagem e vídeo, posicionamento competitivo.',
  icons: {
    icon: '/simbolo_eletric-violet.png',
    apple: '/simbolo_eletric-violet.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

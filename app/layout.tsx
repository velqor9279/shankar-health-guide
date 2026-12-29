import { Plus_Jakarta_Sans, Inter, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/siteConfig';

const headingFont = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-heading',
});

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const hindiFont = Noto_Sans_Devanagari({ 
  subsets: ['devanagari'],
  variable: '--font-hindi',
});

export const metadata = {
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description: 'Personalized nutrition and wellness guidance from an independent Herbalife Supervisor.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} ${hindiFont.variable}`}>
      <body suppressHydrationWarning className="overflow-x-hidden font-body antialiased text-ink bg-bg">
        {children}
      </body>
    </html>
  );
}

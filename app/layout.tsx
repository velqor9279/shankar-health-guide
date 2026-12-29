import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';

const enFont = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-en',
});

const hiFont = Noto_Sans_Devanagari({ 
  subsets: ['devanagari'],
  variable: '--font-hi',
});

export const metadata = {
  title: "Shankar Health Guide | Herbalife Supervisor",
  description: 'Independent Herbalife Supervisor & Wellness Coach',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" className={`${enFont.variable} ${hiFont.variable}`}>
      <body className="font-sans antialiased text-[#1A2421] bg-[#FBFBF7]">
        {children}
      </body>
    </html>
  );
}

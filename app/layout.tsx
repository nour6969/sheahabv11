import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const space = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Eng. Shehab Elebady | Celestial Math',
  description: 'Portfolio of Eng. Shehab Elebady - Computer Engineer & Mathematics Educator.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${space.variable} ${mono.variable} font-sans scroll-smooth`}>
      <body className="bg-[#030014] text-sky-50 antialiased selection:bg-sky-500/30 selection:text-sky-100 min-h-screen overflow-x-hidden cursor-none">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter_Tight, Caveat_Brush, Anton } from 'next/font/google';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-inter-tight',
});

const caveatBrush = Caveat_Brush({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-caveat-brush',
});

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-anton',
});

export const metadata: Metadata = {
  title: 'c1benk — Web Developer & Software Engineer',
  description:
    'Portfolio of c1benk, Web Developer and Software Engineer.',
  openGraph: {
    title: 'c1benk — Web Developer & Software Engineer',
    description:
      'Portfolio of c1benk, Web Developer and Software Engineer.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'c1benk — Web Developer & Software Engineer',
    description:
      'Portfolio of c1benk, Web Developer and Software Engineer.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${caveatBrush.variable} ${anton.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

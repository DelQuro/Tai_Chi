import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { QueryProvider } from '@/components/providers/query-provider';
import { Header } from '@/components/layout/header';
import { MobileNav } from '@/components/layout/mobile-nav';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: 'hsl(220, 15%, 8%)' },
    { media: '(prefers-color-scheme: light)', color: 'hsl(45, 20%, 96%)' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'ZenFlow — Tai Chi Meditation & Learning',
    template: '%s | ZenFlow',
  },
  description: 'Learn Tai Chi at your own pace with guided video instruction and ambient meditation audio. Perfect for beginners and continuing practitioners.',
  keywords: ['tai chi', 'meditation', 'wellness', 'learning', 'yang style', 'mindfulness', 'exercise'],
  authors: [{ name: 'ZenFlow' }],
  creator: 'ZenFlow',
  publisher: 'ZenFlow',
  applicationName: 'ZenFlow',
  category: 'Health & Fitness',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://zenflow.app',
    siteName: 'ZenFlow',
    title: 'ZenFlow — Tai Chi Meditation & Learning',
    description: 'Learn Tai Chi at your own pace with guided video instruction and ambient meditation audio.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ZenFlow - Tai Chi Meditation & Learning',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZenFlow — Tai Chi Meditation & Learning',
    description: 'Learn Tai Chi at your own pace with guided video instruction and ambient meditation audio.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-text-primary`}>
        <QueryProvider>
          <ThemeProvider>
            <Header />
            {children}
            <MobileNav />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

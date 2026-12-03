import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';

import { siteConfig } from '@/config/site';

import { absoluteUrl, cn } from '@/lib/utils';

import WebsiteJsonLd from '@/components/structured-data/website-json-ld';
import { Toaster } from '@/components/ui/toaster';

import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.siteName}`,
  },
  description: siteConfig.description,
  metadataBase: siteConfig.url,
  alternates: {
    canonical: '/',
  },
  authors: [
    {
      name: 'Yuyu',
      url: 'https://www.yuurrific.com',
    },
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: siteConfig.openGraph.image,
        width: siteConfig.openGraph.width,
        height: siteConfig.openGraph.height,
        alt: siteConfig.openGraph.imageAlt,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/icons/favicon-32x32.png',
    shortcut: '/icons/apple-touch-icon.png',
    apple: '/icons/apple-touch-icon.png',
  },
  twitter: {
    title: siteConfig.title,
    description: siteConfig.description,
    card: 'summary_large_image',
    creator: siteConfig.creator,
    images: [siteConfig.openGraph.image],
  },
  robots: {
    index: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://media.dentalclinicclosetome.my" />
        <link rel="dns-prefetch" href="https://media.dentalclinicclosetome.my" />
        <link rel="preconnect" href="//ik.imagekit.io" />
        <link rel="dns-prefetch" href="//ik.imagekit.io" />
      </head>
      <body
        className={cn(
          'flex min-h-screen flex-col font-sans antialiased dark:bg-gray-900 dark:text-gray-100',
          plusJakartaSans.variable,
          fraunces.variable,
        )}
        suppressHydrationWarning>
        <WebsiteJsonLd company="Dental Clinics Malaysia" url={absoluteUrl('/')} />
        {children}
        <Toaster />
        {/* Defer non-critical third-party scripts after hydration (bundle-defer-third-party) */}
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="oV+XGa0KW37ngKhI81Btzg"
          strategy="afterInteractive"
        />
        <Script
          src="https://stats.dentalclinicclosetome.my/ennui.js"
          data-api-host="https://stats.dentalclinicclosetome.my"
          data-token="1b7852c8a82b878"
          strategy="afterInteractive"
        />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3799479098488751"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        <Script
          src="https://cdn.apitiny.net/scripts/v2.0/main.js"
          data-site-id="6835de6cc1d791d83e38d6d1"
          strategy="lazyOnload"
        />
        <Script
          src="/fwg7tn/d.js"
          defer
          data-site="cs_pk_4801f7879a734dbbbf0826a4"
          data-domains="dentalclinicclosetome.my"
          data-api="/fwg7tn"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

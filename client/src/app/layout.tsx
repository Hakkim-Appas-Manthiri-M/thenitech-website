import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import { AppShell } from '@/components/layout/AppShell';
import { publicApi } from '@/lib/api';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'TheniTech | IT Services, Software Development & Consultancy',
    template: '%s | TheniTech',
  },
  description:
    'TheniTech — Engineering Digital Possibilities. Building Tomorrow. Custom software development, web & mobile applications, AI automation, cloud solutions, and IT consultancy.',
  keywords: [
    'TheniTech',
    'IT Services',
    'Software Development',
    'IT Consultancy',
    'Web Application Development',
    'Mobile App Development',
    'Cloud & DevOps',
    'AI Automation Solutions',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'TheniTech',
    title: 'TheniTech | Engineering Digital Possibilities. Building Tomorrow.',
    description:
      'Innovative software development, web platforms, AI integration, cloud engineering, and IT consultancy built for what comes next.',
    images: [
      {
        url: '/social-logo.svg',
        width: 512,
        height: 512,
        alt: 'TheniTech Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TheniTech | IT Services & Consultancy',
    description:
      'From innovative software development to intelligent IT solutions, we help businesses move forward with technology built for what is next.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [services, siteContent] = await Promise.all([
    publicApi.getServices(),
    publicApi.getSiteContent(),
  ]);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'TheniTech',
    url: siteUrl,
    slogan: 'Engineering Digital Possibilities. Building Tomorrow.',
    description:
      'IT Services, Software Development, Digital Solutions, and Technology Consultancy.',
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <AppShell services={services} siteContent={siteContent}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}

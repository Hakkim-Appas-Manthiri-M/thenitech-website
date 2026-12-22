'use client';

import React from 'react';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import type { ServiceItem, SiteContentData } from '@/types';

interface AppShellProps {
  children: React.ReactNode;
  services: ServiceItem[];
  siteContent: SiteContentData;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  services,
  siteContent,
}) => {
  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen flex-col bg-[#071426] text-[#F8FAFC]">
        <Header services={services} />
        <main className="flex-1">{children}</main>
        <Footer services={services} siteContent={siteContent} />
      </div>
    </SmoothScrollProvider>
  );
};

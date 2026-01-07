'use client'
import { Outfit } from 'next/font/google';
import './globals.css';

import { SidebarProvider } from '@/context/SidebarContext';
import { ThemeProvider } from '@/context/ThemeContext';
import Header from '@/components/new-ui/Header';
import ScrollToTop from '@/components/new-ui/ScrollToTop';
import ReactQueryProvider from './ReactQueryProvider';
import { AppProvider } from '@/context/AppContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { ReduxProvider } from '@/providers/ReduxProvider';

const outfit = Outfit({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.className} dark:bg-gray-900`}>
        <ReduxProvider>
        <NotificationProvider>
        <AppProvider>
        <ReactQueryProvider >
        <ThemeProvider>
          <SidebarProvider>{children}</SidebarProvider>
        </ThemeProvider>
        </ReactQueryProvider>
        </AppProvider>
        </NotificationProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}

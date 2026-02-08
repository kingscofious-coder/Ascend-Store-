import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import LiveChatWidget from '../components/LiveChatWidget';


const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ASCEND',
  description: 'E-commerce Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <LiveChatWidget />
      </body>
    </html>
  );
}
import { Metadata } from 'next';
import './globals.css';
import { Comfortaa, Josefin_Sans } from 'next/font/google';

const josefinSans = Josefin_Sans();
console.log(josefinSans);

const comfortaa = Comfortaa();

export const metadata: Metadata = {
  title: {
    template: '%s - DevNest',
    default: 'DevNest'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`antialiased ${josefinSans.className}`}>
      <body>{children}</body>
    </html>
  );
}

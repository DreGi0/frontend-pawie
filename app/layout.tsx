import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pawie | Cuida a tu peludo",
  description: "Veterinarias, cuidadores y recordatorios médicos, todo en un solo lugar. Gratis para los dueños.",
  openGraph: {
    title: "Pawie",
    description: "La app de mascotas hecha para El Salvador.",
    locale: "es_SV",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
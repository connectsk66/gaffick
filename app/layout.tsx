import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

export const recoleta = localFont({
  src: [
    {
      path: "../public/fonts/heading/RecoletaLight.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/heading/RecoletaRegular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/heading/RecoletaSemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/heading/RecoletaBold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-recoleta",
  display: "swap",
});

export const inter = localFont({
  src: [
    {
      path: "../public/fonts/body/Inter-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/body/Inter-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/body/Inter-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/body/Inter-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gaffic",
  description: "A Frontend Solution for all",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${recoleta.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

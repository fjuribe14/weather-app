import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import TanstackQueryProvider from "@/context/TanstackQueryContext";

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weather App",
  description: "Weather App - AccuWeather API",
  keywords: ["weather", "accuweather", "api", "forecast", "daily", "hourly"],
  authors: [{ name: "Fernando Uribe" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Weather App",
    description: "Weather App - AccuWeather API",
    type: "website",
    locale: "es-ES",
    siteName: "Weather App",
    images: [
      {
        url: "https://example.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Weather App",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <TanstackQueryProvider>
          <ThemeProvider
            enableSystem
            attribute="class"
            defaultTheme="system"
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </TanstackQueryProvider>
      </body>
    </html>
  );
}

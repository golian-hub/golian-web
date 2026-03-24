import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientInteractiveBackground from "@/components/ClientInteractiveBackground";
import ClientGridGlowEffect from "@/components/ClientGridGlowEffect";
import { ToastProvider } from "@/contexts/ToastContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Golian - Desarrollo Web para Empresas",
  description: "Especialistas en desarrollo de aplicaciones web para restaurantes y consultoría de automatizaciones para pequeñas y medianas empresas.",
  keywords: "desarrollo web, aplicaciones restaurantes, automatización, Stripe, pedidos online, consultoría IT",
  authors: [{ name: "Golian" }],
  creator: "Golian",
  publisher: "Golian",
  openGraph: {
    title: "Golian - Desarrollo Web para Empresas",
    description: "Especialistas en desarrollo de aplicaciones web para restaurantes y consultoría de automatizaciones para pequeñas y medianas empresas.",
    url: "https://golian.es",
    siteName: "Golian",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/assets/logo-golian.png",
        width: 1200,
        height: 630,
        alt: "Golian - Desarrollo Web para Empresas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Golian - Desarrollo Web para Empresas",
    description: "Especialistas en desarrollo de aplicaciones web para restaurantes y consultoría de automatizaciones para pequeñas y medianas empresas.",
    images: ["/assets/logo-golian.png"],
    creator: "@golian_es",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code", // Replace with actual verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-[#0a0a0f] text-white`}>
        <ToastProvider>
          <div className="fixed inset-0 pointer-events-none" style={{ zIndex: -1 }}>
            <ClientInteractiveBackground />
            <ClientGridGlowEffect />
          </div>
          <Header />
          <main className="flex-grow relative z-0">{children}</main>
          <Footer />
        </ToastProvider>

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </body>
    </html>
  );
}
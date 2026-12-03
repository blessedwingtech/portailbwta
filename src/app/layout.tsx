import type { Metadata } from "next";
import "./globals.css";
import VisitorTracker from "@/components/VisitorTracker";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://bwta.bittonik.com"),
  title: {
    default: "Blessed Wing Association (BWA) | Organisation Pluridisciplinaire en Haïti",
    template: "%s | BWA"
  },
  description: "Portail officiel de la Blessed Wing Association (BWA), basée en Haïti (Nord & Centre). Une convergence d'expertises en numérique, gouvernance, éducation, agro-environnement, santé et développement communautaire.",
  keywords: ["BWA", "Blessed Wing Association", "Nord", "Hinche", "Haïti", "Gouvernance", "Numérique", "Éducation", "Agronomie", "Santé", "Développement Durable"],
  authors: [{ name: "Conseil Exécutif BWA", url: "https://bwta.bittonik.com" }],
  openGraph: {
    title: "Blessed Wing Association (BWA) | Alliance & Développement Durable",
    description: "Organisation pluridisciplinaire haïtienne : Numérique, Gouvernance, Éducation, Agro-environnement, Santé et Développement communautaire.",
    url: "https://bwta.bittonik.com",
    siteName: "Portail BWA",
    locale: "fr_HT",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Blessed Wing Association (BWA)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blessed Wing Association (BWA)",
    description: "Portail officiel de la Blessed Wing Association (BWA) en Haïti. Engagement, rigueur et développement communautaire.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/og-image.png",
    shortcut: "/og-image.png",
    apple: "/og-image.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 selection:bg-brand-turquoise selection:text-white">
        <VisitorTracker />
        <Navbar />
        <div className="flex-grow flex flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}

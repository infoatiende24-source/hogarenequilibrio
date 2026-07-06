import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Hogar en Equilibrio | Bienestar y Armonia del Hogar",
  description:
    "Transformamos hogares para transformar vidas. Bienestar, organizacion profesional y armonia del hogar. Porque cuando tu hogar vuelve a respirar, tu tambien empiezas a hacerlo.",
  keywords: [
    "hogar en equilibrio",
    "bienestar del hogar",
    "organizacion profesional",
    "armonia del hogar",
    "cuidado de gatos",
    "cuidado de plantas",
    "Rebeca",
  ],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌿</text></svg>",
  },
  openGraph: {
    title: "Hogar en Equilibrio | Bienestar y Armonia del Hogar",
    description:
      "Transformamos hogares para transformar vidas. Bienestar y armonia del hogar.",
    url: "https://hogarenequilibrio.com",
    siteName: "Hogar en Equilibrio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Hogar en Equilibrio por Rebeca",
              description:
                "Transformamos hogares para transformar vidas. Bienestar y armonia del hogar.",
              url: "https://hogarenequilibrio.com",
              telephone: "+34663113447",
              address: {
                "@type": "PostalAddress",
                addressCountry: "ES",
              },
              serviceType: [
                "Bienestar y Armonia del Hogar",
                "Organizacion Profesional",
                "Cuidado de Gatos",
                "Cuidado de Plantas",
                "Recuperacion Integral",
              ],
              priceRange: "$$",
            }),
          }}
        />
      </head>
      <body
        className={`${dmSans.variable} ${dmSerif.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
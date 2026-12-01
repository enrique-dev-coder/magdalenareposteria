import "./globals.css";

// En producción, configura NEXT_PUBLIC_SITE_URL con la URL pública del sitio.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Magdalena | Repostería navideña",
  description: "Realiza tu pedido",
  openGraph: {
    title: "Magdalena | Repostería navideña",
    description: "Realiza tu pedido",
    type: "website",
    locale: "es_MX",
    images: [{ url: "/products/mostachon-1.jpeg", alt: "Mostachón con fresas y arándanos" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magdalena | Repostería navideña",
    description: "Realiza tu pedido",
    images: ["/products/mostachon-1.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-MX">
      <body className="antialiased">{children}</body>
    </html>
  );
}

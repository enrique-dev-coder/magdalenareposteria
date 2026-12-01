import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://magdalena-navidad.vercel.app"),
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

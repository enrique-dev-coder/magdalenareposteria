import ProductCard from "./components/ProductCard";
import Reveal from "./components/Reveal";
import Contact from "./components/Contact";

const products = [
  {
    slug: "mostachon",
    name: "Mostachón",
    description:
      "Frutos rojos, plátano con glorias, campechanas, Nutella con fresa.",
    images: [
      {
        src: "/products/mostachon-1.jpeg",
        alt: "Mostachón con fresas y arándanos",
      },
      {
        src: "/products/mostachon-2.jpeg",
        alt: "Mostachón individual con frutos rojos",
      },
      {
        src: "/products/mostachon-3.jpeg",
        alt: "Mostachón con frutos rojos sobre una base de vidrio",
      },
    ],
    prices: [
      { unit: "Chico (8 - 12 personas)", price: "$600" },
      { unit: "Grande (15 - 20 personas)", price: "$900" },
    ],
  },
];

export default function Home() {
  return (
    <main>
      <section className="cover" aria-label="Portada del catálogo">
        <Reveal className="cover-logo">
          <h1>MAGDALENA</h1>
          <p>repostería</p>
        </Reveal>
        <Reveal delay={150}>
        <p className="cover-greeting">
          Feliz Navidad <span>2026</span>
        </p>
        </Reveal>
        <span className="scroll-note">
          Desliza para ver nuestra
          <br />
          repostería navideña <b aria-hidden="true">↓</b>
        </span>
      </section>

      {products.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          index={index}
          total={products.length}
        />
      ))}
      <Contact />
    </main>
  );
}

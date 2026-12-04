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
        src: "/products/mostachon-3.jpeg",
        alt: "Mostachón con frutos rojos sobre una base de vidrio",
      },
    ],
    prices: [
      { unit: "Individual", price: "$90" },
      { unit: "Chico", price: "$500" },
      { unit: "Grande", price: "$750" },
    ],
  },
  {
    slug: "galletas-ate-queso",
    name: "Galletas de ate y queso",
    images: [{ src: "/products/galletas-ate-queso.jpeg", alt: "Galletas de ate y queso en una charola" }],
    prices: [{ unit: "Caja", price: "$550" }],
  },
  {
    slug: "galletas-chabacano",
    name: "Galletas de mantequilla con mermelada de chabacano",
    images: [{ src: "/products/galletas-chabacano.jpeg", alt: "Galletas de mantequilla rellenas de mermelada de chabacano" }],
    prices: [{ unit: "9 piezas", price: "$270" }, { unit: "12 piezas", price: "$340" }],
  },
  {
    slug: "fruit-cake",
    name: "Fruit cake",
    images: [{ src: "/products/fruit-cake.jpeg", alt: "Piezas de fruit cake con nuez" }],
    prices: [{ unit: "Panqué chico", price: "$250" }, { unit: "Grande", price: "$450" }, { unit: "Caja de 6 piezas", price: "$210" }],
  },
  {
    slug: "pastel-brownie",
    name: "Pastel brownie",
    images: [{ src: "/products/pastel-brownie.webp", alt: "Pastel brownie decorado con crema y árboles de chocolate" }],
    prices: [{ unit: "8 - 12 personas", price: "$950" }],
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

import ProductGallery from "./ProductGallery";
import Reveal from "./Reveal";

const imagePositions = {
  cookies: "0% 0%",
  fruitcake: "100% 0%",
  cocoa: "0% 100%",
  brownies: "100% 100%",
};

export default function ProductCard({ product }) {
  return (
    <article className="product-page" id={product.slug}>
      <div className="product-content">
        <Reveal className="product-heading">
          <h2>{product.name}</h2>
        </Reveal>

        <Reveal delay={100}>
        {product.images ? (
          <ProductGallery images={product.images} name={product.name} />
        ) : (
          <div className="product-image" role="img" aria-label={product.imageAlt} style={{ backgroundPosition: imagePositions[product.image] }} />
        )}
        </Reveal>

        <div className="product-details">
          {product.description && <Reveal delay={160}><p className="description">{product.description}</p></Reveal>}
          {(product.prices ?? [{ unit: product.unit, price: product.price }]).map((option) => (
            <div className="price-line" key={option.unit}>
              <span>{option.unit}</span>
              <strong>{option.price}</strong>
            </div>
          ))}
        </div>
      </div>

    </article>
  );
}

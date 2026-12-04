"use client";

import { useRef } from "react";

export default function ProductGallery({ images, name }) {
  const galleryRef = useRef(null);

  function showNext() {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const next = Array.from(gallery.children).find((item) => item.offsetLeft > gallery.scrollLeft + gallery.offsetLeft + 2);
    if (next) gallery.scrollTo({ left: next.offsetLeft - gallery.offsetLeft, behavior: "smooth" });
    else gallery.scrollTo({ left: 0, behavior: "smooth" });
  }

  return (
    <div className="gallery-wrapper">
      <div ref={galleryRef} className={`product-gallery${images.length === 1 ? " product-gallery-single" : ""}`} role="region" aria-label={`Fotos de ${name}`} tabIndex={0}>
        {images.map((image) => <img key={image.src} src={image.src} alt={image.alt} />)}
      </div>
      {images.length > 1 && <button className="gallery-next" type="button" onClick={showNext} aria-label="Ver siguiente foto">›</button>}
    </div>
  );
}

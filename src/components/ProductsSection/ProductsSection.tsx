import { useEffect, useRef, useState } from "react";
import clinLogo from "../../assets/Porduct logos/Clin2Cloud NEW.png";
import petLogo from "../../assets/Porduct logos/LOGO PET2CLOUD.png";
import rrhhLogo from "../../assets/Porduct logos/LOGO RRHH.png";
import "./ProductsSection.css";

type Product = {
  id: string;
  logoSrc: string;
  logoAlt: string;
  description: string;
};

const products: Product[] = [
  {
    id: "pet",
    logoSrc: petLogo,
    logoAlt: "Pet2Cloud",
    description:
      "Administrado las historias clinicas de tu centro veterinario 24/7 desde cualquier dispositivo, rapido y facil.",
  },
  {
    id: "clin",
    logoSrc: clinLogo,
    logoAlt: "Clin2Cloud",
    description:
      "Aplicativo web 100% en linea para la administracion y entrega de resultados en tu centro diagnostico.",
  },
  {
    id: "rrhh",
    logoSrc: rrhhLogo,
    logoAlt: "RRHH",
    description:
      "Gestiona todo el historial laboral de tus empleados y en general toda la documentacion bajo la administracion de RRHH.",
  },
];

export default function ProductsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActiveIndex = () => {
      const cards = cardRefs.current.filter(Boolean);
      if (!cards.length) return;

      const viewportCenter = track.scrollLeft + track.clientWidth / 2;
      let nextIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          nextIndex = index;
        }
      });

      setActiveIndex(nextIndex);
    };

    updateActiveIndex();
    track.addEventListener("scroll", updateActiveIndex, { passive: true });
    window.addEventListener("resize", updateActiveIndex);

    return () => {
      track.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, []);

  const handleDotClick = (index: number) => {
    const card = cardRefs.current[index];
    card?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveIndex(index);
  };

  return (
    <section className="products-section" aria-label="Productos">
      <div className="products-sectionInner">
        <h2 className="products-sectionTitle">Nuestros productos</h2>
        <div
          className="products-cardGrid"
          ref={trackRef}
          role="list"
          aria-label="Productos NubaLab"
        >
          {products.map((product, index) => (
            <article
              key={product.id}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              className="products-card"
              role="listitem"
              tabIndex={0}
            >
              <div className="products-cardLogo">
                <img
                  className="products-logoImage"
                  src={product.logoSrc}
                  alt={product.logoAlt}
                />
              </div>
              <p className="products-cardDescription">{product.description}</p>
              <a className="products-cardButton" href="#contacto">
                Conoce mas
              </a>
            </article>
          ))}
        </div>

        <div
          className="products-carouselDots"
          aria-label="Navegacion de productos"
        >
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={`products-carouselDot ${activeIndex === index ? "is-active" : ""}`}
              aria-label={`Ver ${product.logoAlt}`}
              aria-pressed={activeIndex === index}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

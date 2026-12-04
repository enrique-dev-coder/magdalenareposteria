import Reveal from "./Reveal";

const whatsappUrl =
  "https://api.whatsapp.com/send/?phone=528441601851&text=hola%20quisiera%20hacer%20un%20pedido";

export default function Contact() {
  return (
    <section
      className="product-page contact-page"
      aria-labelledby="contact-title"
    >
      <div className="product-content contact-content">
        <Reveal>
          <h2 id="contact-title">Pide tu regalo con nosotros</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="contact-label">
            Toca el botón para realizar tu pedido:
          </p>
          <a
            className="contact-button"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="currentColor"
            >
              <path d="M12.04 2a9.93 9.93 0 0 0-8.56 15.02L2 22l5.15-1.35A9.96 9.96 0 1 0 12.04 2Zm0 18.16a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.05.8.81-2.97-.2-.31a8.24 8.24 0 1 1 6.92 3.8Zm4.52-6.18c-.25-.13-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06-.24-.12-1.04-.39-1.98-1.22-.73-.65-1.23-1.45-1.37-1.7-.14-.24-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.24.24-.41.08-.16.04-.3-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.06 0 1.21.88 2.38 1 2.54.13.17 1.73 2.64 4.18 3.7.58.25 1.03.4 1.39.51.58.19 1.1.16 1.51.1.46-.07 1.46-.6 1.66-1.17.21-.57.21-1.06.15-1.16-.06-.1-.22-.16-.47-.28Z" />
            </svg>
            844-160-1851
          </a>
        </Reveal>
        <Reveal delay={160}>
          <p className="contact-deadline">
            Fecha límite:
            <br />
            20 de diciembre de 2026
          </p>
          <p className="contact-message">
            Todos nuestros productos son elaborados con amor y con la mejor
            calidad, ya que lo más importante para nosotros es ofrecer un
            producto que alimente el alma del comensal.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

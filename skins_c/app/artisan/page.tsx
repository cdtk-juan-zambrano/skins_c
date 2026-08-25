"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Coffee,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const products = [
  {
    name: "Espresso Altura",
    description: "Cacao, caramelo y una acidez delicada.",
    price: "$6.000",
    position: "7% center",
  },
  {
    name: "Cappuccino de la casa",
    description: "Espresso doble y leche de textura sedosa.",
    price: "$8.500",
    position: "31% center",
  },
  {
    name: "Latte de panela",
    description: "Dulzor natural y el carácter de nuestro origen.",
    price: "$9.000",
    position: "53% center",
  },
  {
    name: "Filtro de temporada",
    description: "Una preparación lenta para descubrir cada nota.",
    price: "$8.000",
    position: "82% center",
  },
  {
    name: "Cold brew",
    description: "Dieciocho horas en frío, limpio y refrescante.",
    price: "$10.000",
    position: "94% center",
  },
  {
    name: "Croissant de almendras",
    description: "Horneado cada mañana para acompañar tu café.",
    price: "$7.500",
    position: "66% center",
  },
];

const testimonials = [
  {
    quote: "El mejor café que he probado en Pasto.",
    name: "María Fernanda · Cliente habitual",
  },
  {
    quote: "Una pausa que se siente especial, incluso en los días de prisa.",
    name: "Camilo Andrade · Arquitecto",
  },
  {
    quote: "Se nota el cuidado: en la taza, en el espacio y en cada detalle.",
    name: "Laura Benavides · Diseñadora",
  },
];

const whatsapp =
  "https://wa.me/573001234567?text=Hola%20Caf%C3%A9%20Altura%2C%20quiero%20hacer%20un%20pedido";

function PrimaryButton({ label = "Pedir por WhatsApp" }: { label?: string }) {
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex min-h-14 items-center justify-between gap-8 rounded-full bg-[#6B4226] px-7 text-sm font-medium text-white transition duration-500 hover:bg-[#4F2F1C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68B5E]"
    >
      <span>{label}</span>
      <ArrowRight
        size={17}
        className="transition-transform duration-500 group-hover:translate-x-1"
      />
    </a>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 sm:bottom-7 sm:right-7">
      <a
        href="tel:+573001234567"
        aria-label="Llamar a Café Altura"
        className="grid size-12 place-items-center rounded-full border border-[#E9DFD0] bg-[#F5F0E8]/95 text-[#29231E] shadow-[0_8px_25px_rgba(41,35,30,0.10)] backdrop-blur transition duration-500 hover:bg-white"
      >
        <Phone size={18} />
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[#6B4226] text-white shadow-[0_10px_28px_rgba(79,47,28,0.25)] transition duration-500 hover:bg-[#4F2F1C]"
      >
        <MessageCircle size={21} />
      </a>
    </div>
  );
}

function GalleryTile({
  className,
  label,
  position,
}: {
  className: string;
  label: string;
  position: string;
}) {
  return (
    <figure
      className={`artisan-gallery group relative min-h-72 overflow-hidden rounded-[20px] bg-[#E9DFD0] ${className}`}
    >
      <Image
        src="/images/cafe-altura-products.webp"
        alt={label}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#29231E]/45 via-transparent to-transparent" />
      <figcaption className="absolute bottom-5 left-5 font-[family-name:var(--font-playfair)] text-xl text-[#F5F0E8]">
        {label}
      </figcaption>
    </figure>
  );
}

export default function ArtisanPage() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
        gsap.set(
          ".artisan-hero-image, .artisan-hero-copy, .artisan-reveal, .artisan-product, .artisan-gallery",
          { clearProps: "all" },
        );
        return;
      }

      gsap.fromTo(
        ".artisan-hero-image",
        { scale: 1.04 },
        { scale: 1, duration: 2.1, ease: "power2.out" },
      );

      gsap.from(".artisan-nav", {
        y: -18,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
      });

      gsap.from(".artisan-hero-copy", {
        y: 30,
        opacity: 0,
        duration: 1.15,
        delay: 0.25,
        stagger: 0.14,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".artisan-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      ScrollTrigger.batch(".artisan-product", {
        start: "top 88%",
        once: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.12,
              ease: "power2.out",
            },
          ),
      });

      ScrollTrigger.batch(".artisan-gallery", {
        start: "top 90%",
        once: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { scale: 0.98, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
              ease: "power2.out",
            },
          ),
      });

      gsap.to(".artisan-promo-image", {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: ".artisan-promo",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <main
      ref={root}
      className="min-h-screen overflow-hidden bg-[#F5F0E8] font-sans text-[#29231E] selection:bg-[#B68B5E] selection:text-white"
    >
      <section id="inicio" className="relative min-h-[860px] bg-[#29231E] lg:min-h-screen">
        <Image
          src="/images/cafe-altura-hero.webp"
          alt="Café colombiano servido junto a un croissant"
          fill
          priority
          sizes="100vw"
          className="artisan-hero-image object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,21,17,0.78)_0%,rgba(27,21,17,0.48)_46%,rgba(27,21,17,0.12)_78%),linear-gradient(0deg,rgba(27,21,17,0.6)_0%,transparent_38%)]" />

        <header className="artisan-nav absolute inset-x-0 top-0 z-30 border-b border-white/20 text-[#F5F0E8]">
          <nav
            aria-label="Navegación principal"
            className="mx-auto flex h-24 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10"
          >
            <a
              href="#inicio"
              className="flex items-center gap-3 text-sm font-semibold tracking-[0.16em]"
            >
              <Coffee size={19} /> CAFÉ ALTURA
            </a>
            <div className="hidden items-center gap-10 text-sm text-[#F5F0E8]/80 md:flex">
              <a className="transition duration-500 hover:text-white" href="#productos">
                Nuestra carta
              </a>
              <a className="transition duration-500 hover:text-white" href="#origen">
                Origen
              </a>
              <a className="transition duration-500 hover:text-white" href="#ubicacion">
                Visítanos
              </a>
            </div>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-white/40 px-5 py-3 text-xs font-medium transition duration-500 hover:bg-white hover:text-[#29231E] md:block"
            >
              Hacer un pedido
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-full border border-white/30 md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>

          {menuOpen && (
            <div className="border-t border-white/20 bg-[#29231E]/95 px-5 py-6 backdrop-blur-xl md:hidden">
              <div className="mx-auto flex max-w-[1320px] flex-col gap-1">
                {[
                  ["Nuestra carta", "#productos"],
                  ["Origen", "#origen"],
                  ["Visítanos", "#ubicacion"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="py-3 font-[family-name:var(--font-playfair)] text-2xl"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </header>

        <div className="relative z-10 mx-auto flex min-h-[860px] max-w-[1320px] flex-col justify-end px-5 pb-36 pt-40 sm:px-8 lg:min-h-screen lg:px-10 lg:pb-40">
          <p className="artisan-hero-copy mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#E9DFD0]">
            Café de origen · Nariño, Colombia
          </p>
          <h1 className="artisan-hero-copy max-w-3xl font-[family-name:var(--font-playfair)] text-[clamp(3.8rem,8vw,7.8rem)] font-medium leading-[0.92] tracking-[-0.045em] text-[#F5F0E8]">
            El café que empieza bien tu día.
          </h1>
          <p className="artisan-hero-copy mt-8 max-w-lg text-base leading-7 text-[#F5F0E8]/78 sm:text-lg sm:leading-8">
            Café colombiano de origen, tostado cuidadosamente y preparado con el
            tiempo que merece cada taza.
          </p>
          <div className="artisan-hero-copy mt-9">
            <PrimaryButton />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/20 text-[#F5F0E8]">
          <div className="mx-auto grid max-w-[1320px] gap-4 px-5 py-6 text-sm sm:grid-cols-2 sm:px-8 lg:px-10">
            <div className="flex items-center gap-3">
              <Clock3 size={17} className="text-[#B68B5E]" />
              <span className="text-white/60">Lun — Vie</span>
              <span>8:00 — 18:00</span>
            </div>
            <a
              href="https://maps.google.com/?q=Pasto+Nariño"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition duration-500 hover:text-[#B68B5E] sm:justify-end"
            >
              <MapPin size={17} className="text-[#B68B5E]" />
              Pasto, Nariño
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section id="productos" className="py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="artisan-reveal grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6B4226]">
              Nuestra carta
            </p>
            <div>
              <h2 className="max-w-3xl font-[family-name:var(--font-playfair)] text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Preparaciones honestas, hechas con precisión.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-[#6F6255]">
                Una carta corta que cambia con la cosecha y respeta la personalidad
                de cada grano.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-y-20">
            {products.map((product) => (
              <article key={product.name} className="artisan-product group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-[#E9DFD0]">
                  <Image
                    src="/images/cafe-altura-products.webp"
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                    style={{ objectPosition: product.position }}
                  />
                </div>
                <div className="flex items-start justify-between gap-6 pt-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-medium tracking-[-0.02em]">
                      {product.name}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-[#6F6255]">
                      {product.description}
                    </p>
                  </div>
                  <span className="shrink-0 pt-1 text-sm font-medium text-[#6B4226]">
                    {product.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="artisan-promo relative mx-5 min-h-[660px] overflow-hidden rounded-[24px] bg-[#29231E] sm:mx-8 lg:mx-10 lg:min-h-[780px]">
        <Image
          src="/images/cafe-altura-products.webp"
          alt="Oferta de café y croissants de Café Altura"
          fill
          sizes="100vw"
          className="artisan-promo-image scale-110 object-cover"
          style={{ objectPosition: "68% center" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(35,27,22,0.82),rgba(35,27,22,0.28)_70%)]" />
        <div className="artisan-reveal relative z-10 flex min-h-[660px] max-w-2xl flex-col justify-center p-8 text-[#F5F0E8] sm:p-14 lg:min-h-[780px] lg:p-24">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#E9DFD0]">
            Un ritual para compartir
          </p>
          <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Dos cafés. Dos croissants. Una mañana sin prisa.
          </h2>
          <p className="mt-7 font-[family-name:var(--font-playfair)] text-3xl text-[#E9DFD0]">
            $25.000
          </p>
          <div className="mt-9">
            <PrimaryButton label="Quiero esta experiencia" />
          </div>
        </div>
      </section>

      <section id="origen" className="py-24 sm:py-32 lg:py-40">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-24 lg:px-10">
          <div className="artisan-reveal relative min-h-[520px] overflow-hidden rounded-[20px] bg-[#E9DFD0] sm:min-h-[680px]">
            <Image
              src="/images/cafe-altura-hero.webp"
              alt="Café de origen colombiano preparado artesanalmente"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-[1400ms] hover:scale-[1.02]"
              style={{ objectPosition: "72% center" }}
            />
          </div>
          <div className="artisan-reveal lg:pr-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6B4226]">
              Nuestro origen
            </p>
            <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              De la montaña, con respeto.
            </h2>
            <p className="mt-7 text-base leading-8 text-[#6F6255]">
              Seleccionamos cafés cultivados por familias de Nariño y trabajamos
              cada tostión en pequeños lotes. Así conservamos la dulzura, la textura
              y la historia que hacen única a cada cosecha.
            </p>
            <div className="mt-10 border-y border-[#D8CCBC] py-7">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="font-[family-name:var(--font-playfair)] text-4xl text-[#6B4226]">
                    1.900 m
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#6F6255]">
                    Altura de cultivo
                  </p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-playfair)] text-4xl text-[#6B4226]">
                    100%
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#6F6255]">
                    Café colombiano
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E9DFD0] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="artisan-reveal flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6B4226]">
                Momentos en Altura
              </p>
              <h2 className="mt-5 font-[family-name:var(--font-playfair)] text-5xl font-medium tracking-[-0.04em] sm:text-6xl">
                Nuestra casa, tu pausa.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6F6255]">
              Un espacio para conversar, leer o simplemente dejar que el café haga
              lo suyo.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
            <GalleryTile
              label="La barra"
              position="8% center"
              className="lg:col-span-7 lg:row-span-2 lg:min-h-[680px]"
            />
            <GalleryTile
              label="Cada mañana"
              position="42% center"
              className="lg:col-span-5 lg:min-h-[332px]"
            />
            <GalleryTile
              label="El detalle"
              position="88% center"
              className="lg:col-span-5 lg:min-h-[332px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0E8] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="artisan-reveal text-center">
            <Quote size={24} className="mx-auto text-[#B68B5E]" />
            <p className="mt-7 text-xs font-medium uppercase tracking-[0.2em] text-[#6B4226]">
              Lo que dicen de nosotros
            </p>
          </div>
          <div className="mt-14 grid divide-y divide-[#D8CCBC] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="artisan-reveal px-2 py-10 text-center first:pt-0 last:pb-0 lg:px-10 lg:py-0"
              >
                <blockquote className="font-[family-name:var(--font-playfair)] text-3xl leading-[1.25] tracking-[-0.025em]">
                  “{testimonial.quote}”
                </blockquote>
                <p className="mt-7 text-xs uppercase tracking-[0.12em] text-[#6F6255]">
                  {testimonial.name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ubicacion" className="bg-[#29231E] text-[#F5F0E8]">
        <div className="mx-auto grid max-w-[1320px] lg:grid-cols-2">
          <div className="artisan-reveal px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-36">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B68B5E]">
              Ven a conocernos
            </p>
            <h2 className="mt-6 max-w-lg font-[family-name:var(--font-playfair)] text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Tu mesa está esperando.
            </h2>
            <div className="mt-10 space-y-7 text-sm">
              <div className="flex gap-4">
                <MapPin className="shrink-0 text-[#B68B5E]" size={18} />
                <div>
                  <p>Calle 18 # 24–56 · Pasto, Nariño</p>
                  <a
                    href="https://maps.google.com/?q=Pasto+Nariño"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-[#F5F0E8]/55 transition hover:text-[#B68B5E]"
                  >
                    Abrir en Google Maps <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock3 className="shrink-0 text-[#B68B5E]" size={18} />
                <div className="space-y-2">
                  <p>Lunes a viernes · 8:00 — 18:00</p>
                  <p>Sábados · 9:00 — 17:00</p>
                  <p>Domingos · 9:00 — 14:00</p>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <PrimaryButton label="Reservar mi pedido" />
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Pasto+Nariño"
            target="_blank"
            rel="noreferrer"
            aria-label="Ver Café Altura en Google Maps"
            className="artisan-reveal group relative min-h-[520px] overflow-hidden bg-[#E9DFD0] lg:min-h-full"
          >
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(#6F6255_1px,transparent_1px),linear-gradient(90deg,#6F6255_1px,transparent_1px)] [background-size:54px_54px]" />
            <div className="absolute left-[12%] top-[25%] h-px w-[80%] rotate-[14deg] bg-[#B68B5E]/70" />
            <div className="absolute left-[58%] top-[8%] h-[84%] w-px -rotate-[20deg] bg-[#B68B5E]/70" />
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#6B4226] text-white shadow-[0_18px_40px_rgba(79,47,28,0.22)] transition duration-700 group-hover:scale-105">
              <MapPin size={27} />
            </span>
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#29231E] text-[#F5F0E8]">
        <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr]">
            <div>
              <a href="#inicio" className="flex items-center gap-3 text-sm font-semibold tracking-[0.16em]">
                <Coffee size={19} /> CAFÉ ALTURA
              </a>
              <p className="mt-5 max-w-sm text-sm leading-6 text-white/50">
                Café colombiano de origen, servido con calma en el corazón de Pasto.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#B68B5E]">Explora</p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
                <a href="#productos" className="transition hover:text-white">Nuestra carta</a>
                <a href="#origen" className="transition hover:text-white">Origen</a>
                <a href="#ubicacion" className="transition hover:text-white">Visítanos</a>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#B68B5E]">Contacto</p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
                <a href="mailto:hola@cafealtura.co" className="transition hover:text-white">hola@cafealtura.co</a>
                <a href="tel:+573001234567" className="transition hover:text-white">+57 300 123 4567</a>
                <a href="#inicio" className="transition hover:text-white">Instagram · @cafealtura</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Café Altura. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#inicio" className="transition hover:text-white">Privacidad</a>
              <a href="#inicio" className="transition hover:text-white">Términos</a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </main>
  );
}

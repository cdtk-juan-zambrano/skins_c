"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Coffee,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Star,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const products = [
  {
    name: "Espresso de la casa",
    description: "Intenso, balanceado y con un final dulce a cacao.",
    price: "$6.000",
    tag: "Clásico",
    position: "8% center",
  },
  {
    name: "Cappuccino",
    description: "Espresso doble, leche texturizada y espuma sedosa.",
    price: "$8.500",
    tag: "Favorito",
    position: "34% center",
  },
  {
    name: "Latte de panela",
    description: "Dulce, cremoso y preparado con panela de Nariño.",
    price: "$9.000",
    tag: "De la casa",
    position: "59% center",
  },
  {
    name: "Cold brew cítrico",
    description: "Dieciocho horas en frío con un toque fresco de naranja.",
    price: "$10.000",
    tag: "Frío",
    position: "88% center",
  },
  {
    name: "Croissant de almendras",
    description: "Hojaldre artesanal horneado cada mañana en nuestra barra.",
    price: "$7.500",
    tag: "Horneado",
    position: "68% center",
  },
  {
    name: "Filtro del día",
    description: "Origen rotativo preparado con calma por nuestros baristas.",
    price: "$8.000",
    tag: "Origen",
    position: "18% center",
  },
];

const reviews = [
  {
    text: "El café se siente cuidado desde el primer sorbo. Es mi pausa favorita antes de empezar a trabajar.",
    name: "Mariana López",
    detail: "Cliente frecuente",
  },
  {
    text: "Un lugar tranquilo, bonito y con un cappuccino que siempre sabe igual de bien.",
    name: "Santiago Paz",
    detail: "Vecino del barrio",
  },
  {
    text: "Se nota el origen y el trabajo detrás de cada taza. Además, pedir por WhatsApp es muy fácil.",
    name: "Laura Benavides",
    detail: "Diseñadora local",
  },
];

const whatsapp =
  "https://wa.me/573001234567?text=Hola%20Caf%C3%A9%20Altura%2C%20quiero%20hacer%20un%20pedido";

function WhatsAppButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center justify-between rounded-full bg-[#2F5D50] font-medium text-white transition duration-300 hover:-translate-y-1 hover:bg-[#24483E] hover:shadow-[0_14px_36px_rgba(47,93,80,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5D50] ${
        compact ? "gap-3 px-5 py-3 text-sm" : "min-w-60 gap-8 px-7 py-4"
      }`}
    >
      <span>{compact ? "Pedir ahora" : "Pedir por WhatsApp"}</span>
      <ArrowRight
        size={compact ? 17 : 19}
        className="transition-transform duration-300 group-hover:translate-x-1"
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
        className="grid size-12 place-items-center rounded-full border border-[#E8E8E8] bg-white text-[#171717] shadow-[0_8px_30px_rgba(23,23,23,0.10)] transition hover:-translate-y-1 hover:text-[#2F5D50]"
      >
        <Phone size={19} />
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[#2F5D50] text-white shadow-[0_10px_30px_rgba(47,93,80,0.28)] transition hover:-translate-y-1 hover:bg-[#24483E]"
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
}

export default function CleanPage() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
        gsap.set(".clean-reveal, .clean-card, .hero-clean", {
          clearProps: "all",
        });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".clean-nav", { y: -20, opacity: 0, duration: 0.65 })
        .from(
          ".hero-clean",
          { y: 24, opacity: 0, duration: 0.75, stagger: 0.1 },
          "-=0.3",
        );

      gsap.utils.toArray<HTMLElement>(".clean-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".clean-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.to(".origin-image", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".origin-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <main
      ref={root}
      className="min-h-screen overflow-hidden bg-[#FAFAFA] font-sans text-[#171717] selection:bg-[#D9B86C] selection:text-[#171717]"
    >
      <header className="clean-nav sticky top-0 z-40 border-b border-black/[0.06] bg-[#FAFAFA]/85 backdrop-blur-xl">
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10"
        >
          <a
            href="#inicio"
            className="flex items-center gap-3 font-[family-name:var(--font-poppins)] text-[15px] font-bold tracking-[-0.02em]"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#2F5D50] text-white">
              <Coffee size={16} />
            </span>
            CAFÉ ALTURA
          </a>

          <div className="hidden items-center gap-9 text-sm font-medium text-[#707070] md:flex">
            <a className="transition hover:text-[#171717]" href="#productos">
              Productos
            </a>
            <a className="transition hover:text-[#171717]" href="#nosotros">
              Nuestro café
            </a>
            <a className="transition hover:text-[#171717]" href="#ubicacion">
              Ubicación
            </a>
          </div>

          <div className="hidden md:block">
            <WhatsAppButton compact />
          </div>
          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-full border border-[#E8E8E8] bg-white md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-[#E8E8E8] bg-[#FAFAFA] px-5 py-5 md:hidden">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-1">
              {[
                ["Productos", "#productos"],
                ["Nuestro café", "#nosotros"],
                ["Ubicación", "#ubicacion"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-base font-medium transition hover:bg-[#F1F1EF]"
                >
                  {label}
                </a>
              ))}
              <div className="mt-3">
                <WhatsAppButton compact />
              </div>
            </div>
          </div>
        )}
      </header>

      <section
        id="inicio"
        className="mx-auto max-w-[1280px] px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12 lg:px-10 lg:pb-28"
      >
        <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-12">
          <div className="hero-clean relative min-h-[410px] overflow-hidden rounded-[28px] bg-[#F1F1EF] sm:min-h-[560px] lg:min-h-[620px]">
            <Image
              src="/images/cafe-altura-hero.webp"
              alt="Cappuccino y croissant servidos en Café Altura"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-medium backdrop-blur sm:bottom-7 sm:left-7">
              <span className="size-2 rounded-full bg-[#2F5D50]" />
              Tostado esta semana
            </div>
          </div>

          <div className="flex flex-col justify-center py-5 lg:py-12">
            <p className="hero-clean mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#2F5D50]">
              <Leaf size={15} /> Café de origen colombiano
            </p>
            <h1 className="hero-clean max-w-xl font-[family-name:var(--font-poppins)] text-[clamp(3.25rem,7vw,6.9rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
              El café que mereces cada mañana.
            </h1>
            <p className="hero-clean mt-7 max-w-lg text-base leading-7 text-[#707070] sm:text-lg sm:leading-8">
              Cultivado en las montañas de Nariño, tostado en pequeños lotes y
              preparado para acompañar tus mejores comienzos.
            </p>
            <div className="hero-clean mt-9">
              <WhatsAppButton />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="hero-clean flex items-center gap-4 rounded-2xl border border-[#E8E8E8] bg-white p-5 sm:p-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#F1F1EF] text-[#2F5D50]">
              <Clock3 size={19} />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.13em] text-[#707070]">
                Hoy
              </p>
              <p className="mt-1 font-medium">8:00 a. m. — 6:00 p. m.</p>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=Pasto+Nariño"
            target="_blank"
            rel="noreferrer"
            className="hero-clean group flex items-center justify-between gap-4 rounded-2xl border border-[#E8E8E8] bg-white p-5 transition hover:-translate-y-1 hover:border-[#2F5D50]/30 sm:p-6"
          >
            <span className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#F1F1EF] text-[#2F5D50]">
                <MapPin size={19} />
              </span>
              <span>
                <span className="block text-xs font-medium uppercase tracking-[0.13em] text-[#707070]">
                  Visítanos
                </span>
                <span className="mt-1 block font-medium">
                  Calle 18 # 24–56 · Pasto, Nariño
                </span>
              </span>
            </span>
            <ArrowUpRight
              size={20}
              className="shrink-0 text-[#707070] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#2F5D50]"
            />
          </a>
        </div>
      </section>

      <section id="productos" className="bg-[#F1F1EF] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="clean-reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#2F5D50]">
                Nuestra carta
              </p>
              <h2 className="max-w-2xl font-[family-name:var(--font-poppins)] text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Pocas cosas. Muy bien hechas.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#707070] sm:text-right">
              Ingredientes honestos, café trazable y recetas que dejan hablar al
              origen.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.name}
                className="clean-card group rounded-2xl border border-[#E8E8E8] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(23,23,23,0.06)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F1F1EF]">
                  <Image
                    src="/images/cafe-altura-products.webp"
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: product.position }}
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium backdrop-blur">
                    {product.tag}
                  </span>
                </div>
                <div className="p-3 pb-4 pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-poppins)] text-lg font-semibold tracking-[-0.025em]">
                      {product.name}
                    </h3>
                    <span className="shrink-0 text-sm font-medium text-[#2F5D50]">
                      {product.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#707070]">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <div className="clean-reveal mx-auto grid max-w-[1280px] overflow-hidden rounded-[28px] bg-[#2F5D50] text-white lg:grid-cols-[1fr_0.8fr]">
          <div className="p-8 sm:p-12 lg:p-16">
            <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em]">
              Ritual de la semana
            </span>
            <h2 className="mt-8 max-w-2xl font-[family-name:var(--font-poppins)] text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Dos cafés, dos croissants. Una mañana resuelta.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <span className="font-[family-name:var(--font-poppins)] text-3xl font-semibold text-[#D9B86C]">
                $25.000
              </span>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#D9B86C] px-6 py-3.5 text-sm font-medium text-[#171717] transition hover:-translate-y-1"
              >
                Quiero la oferta
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden lg:min-h-full">
            <Image
              src="/images/cafe-altura-products.webp"
              alt="Café y croissants de la oferta semanal"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              style={{ objectPosition: "72% center" }}
            />
          </div>
        </div>
      </section>

      <section
        id="nosotros"
        className="origin-section bg-white py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-24 lg:px-10">
          <div className="clean-reveal relative min-h-[440px] overflow-hidden rounded-[28px] bg-[#F1F1EF] sm:min-h-[560px]">
            <Image
              src="/images/cafe-altura-hero.webp"
              alt="Preparación artesanal de café colombiano"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="origin-image scale-110 object-cover"
              style={{ objectPosition: "68% center" }}
            />
          </div>
          <div className="clean-reveal">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-[#2F5D50]">
              De la montaña a tu mesa
            </p>
            <h2 className="font-[family-name:var(--font-poppins)] text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
              Café con origen. Servicio con calma.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#707070] sm:text-lg sm:leading-8">
              Trabajamos junto a productores de Nariño y tostamos en lotes pequeños
              para preservar lo mejor de cada cosecha. Sin complicaciones: buen café,
              atención cercana y una barra hecha para quedarse.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F1F1EF] p-5">
                <Leaf className="text-[#2F5D50]" size={22} />
                <p className="mt-5 font-[family-name:var(--font-poppins)] font-semibold">
                  Origen trazable
                </p>
                <p className="mt-2 text-sm leading-6 text-[#707070]">
                  Conocemos la finca y el proceso detrás de cada grano.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F1F1EF] p-5">
                <Coffee className="text-[#2F5D50]" size={22} />
                <p className="mt-5 font-[family-name:var(--font-poppins)] font-semibold">
                  Tostión fresca
                </p>
                <p className="mt-2 text-sm leading-6 text-[#707070]">
                  Pequeños lotes para una taza siempre expresiva y balanceada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1F1EF] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="clean-reveal text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#2F5D50]">
              Palabras de la casa
            </p>
            <h2 className="font-[family-name:var(--font-poppins)] text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Café que se vuelve costumbre.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="clean-card flex min-h-72 flex-col rounded-2xl border border-[#E8E8E8] bg-white p-7 transition duration-300 hover:-translate-y-1 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <Quote size={22} className="text-[#D9B86C]" />
                  <div className="flex gap-0.5 text-[#D9B86C]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <blockquote className="mt-8 flex-1 text-lg leading-8 tracking-[-0.015em]">
                  “{review.text}”
                </blockquote>
                <div className="mt-8 border-t border-[#E8E8E8] pt-5">
                  <p className="text-sm font-medium">{review.name}</p>
                  <p className="mt-1 text-xs text-[#707070]">{review.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ubicacion" className="bg-white py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div className="clean-reveal rounded-[28px] bg-[#2F5D50] p-8 text-white sm:p-12 lg:p-14">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D9B86C]">
              Tu próxima taza
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-poppins)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Te esperamos en Pasto.
            </h2>
            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 shrink-0 text-[#D9B86C]" size={20} />
                <div>
                  <p className="font-medium">Calle 18 # 24–56</p>
                  <p className="mt-1 text-sm text-white/65">Centro · Pasto, Nariño</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock3 className="mt-0.5 shrink-0 text-[#D9B86C]" size={20} />
                <div className="space-y-2 text-sm">
                  <p className="flex justify-between gap-12">
                    <span className="text-white/65">Lun — Vie</span>
                    <span>8:00 — 18:00</span>
                  </p>
                  <p className="flex justify-between gap-12">
                    <span className="text-white/65">Sábados</span>
                    <span>9:00 — 17:00</span>
                  </p>
                  <p className="flex justify-between gap-12">
                    <span className="text-white/65">Domingos</span>
                    <span>9:00 — 14:00</span>
                  </p>
                </div>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Pasto+Nariño"
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#D19100] px-6 py-3.5 text-[#171717] transition hover:-translate-y-1"
            >
              Abrir en Google Maps
              <ArrowUpRight
                size={17}
                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <a
            href="https://maps.google.com/?q=Pasto+Nariño"
            target="_blank"
            rel="noreferrer"
            aria-label="Ver ubicación de Café Altura en Google Maps"
            className="clean-reveal group relative min-h-[400px] overflow-hidden rounded-[28px] bg-[#F1F1EF] lg:min-h-full"
          >
            <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(#d5d5d1_1px,transparent_1px),linear-gradient(90deg,#d5d5d1_1px,transparent_1px)] [background-size:46px_46px]" />
            <div className="absolute left-[8%] top-[22%] h-px w-[82%] rotate-[12deg] bg-[#c2c2bd]" />
            <div className="absolute left-[30%] top-[5%] h-[90%] w-px -rotate-[18deg] bg-[#c2c2bd]" />
            <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#2F5D50] text-white shadow-[0_18px_45px_rgba(47,93,80,0.28)] transition duration-300 group-hover:scale-110">
              <MapPin size={28} />
            </div>
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-medium shadow-[0_10px_30px_rgba(23,23,23,0.08)]">
              Café Altura · Pasto
            </span>
          </a>
        </div>
      </section>

      <footer className="border-t border-[#E8E8E8] bg-[#FAFAFA]">
        <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10">
          <div className="grid gap-10 border-b border-[#E8E8E8] pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr]">
            <div>
              <a
                href="#inicio"
                className="flex items-center gap-3 font-[family-name:var(--font-poppins)] text-base font-bold"
              >
                <span className="grid size-8 place-items-center rounded-full bg-[#2F5D50] text-white">
                  <Coffee size={16} />
                </span>
                CAFÉ ALTURA
              </a>
              <p className="mt-5 max-w-sm text-sm leading-6 text-[#707070]">
                Café colombiano, preparado con intención en el corazón de Pasto.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#707070]">
                Explora
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm">
                <a href="#productos" className="transition hover:text-[#2F5D50]">
                  Productos
                </a>
                <a href="#nosotros" className="transition hover:text-[#2F5D50]">
                  Nuestro café
                </a>
                <a href="#ubicacion" className="transition hover:text-[#2F5D50]">
                  Ubicación
                </a>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#707070]">
                Conversemos
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm">
                <a href="mailto:hola@cafealtura.co" className="transition hover:text-[#2F5D50]">
                  hola@cafealtura.co
                </a>
                <a href="tel:+573001234567" className="transition hover:text-[#2F5D50]">
                  +57 300 123 4567
                </a>
                <a href="#inicio" className="transition hover:text-[#2F5D50]">
                  Instagram · @cafealtura
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-7 text-xs text-[#707070] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Café Altura. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a href="#inicio" className="transition hover:text-[#171717]">
                Privacidad
              </a>
              <a href="#inicio" className="transition hover:text-[#171717]">
                Términos
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </main>
  );
}

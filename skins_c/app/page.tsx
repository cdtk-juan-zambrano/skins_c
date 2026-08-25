"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const products = [
  {
    name: "Espresso",
    price: "$6K",
    desc: "Corto, intenso y con notas de cacao.",
    tone: "bg-[#E85D2A]",
    pos: "12% center",
  },
  {
    name: "Cappuccino",
    price: "$8.5K",
    desc: "Café de origen, leche cremosa y espuma.",
    tone: "bg-[#F3C623]",
    pos: "50% center",
  },
  {
    name: "Cold Brew",
    price: "$10K",
    desc: "Dieciocho horas en frío. Cero amargura.",
    tone: "bg-[#1E5B4F] text-white",
    pos: "88% center",
  },
  {
    name: "Latte Panela",
    price: "$9K",
    desc: "Espresso, leche sedosa y panela colombiana.",
    tone: "bg-white",
    pos: "48% center",
  },
];

const promos = [
  "CAFÉ COLOMBIANO",
  "TOSTADO EN BOGOTÁ",
  "BUEN CAFÉ. SIN EXCUSAS.",
  "PIDE POR WHATSAPP",
];

const reviews = [
  {
    name: "Laura Martínez",
    text: "Gran café, mucha personalidad y el mejor cappuccino del barrio.",
  },
  {
    name: "Nicolás Rojas",
    text: "El lugar al que voy cuando el día necesita empezar bien: rápido, cálido y honesto.",
  },
];

const whatsapp =
  "https://wa.me/573001234567?text=Hola%20Caf%C3%A9%20Altura%2C%20quiero%20hacer%20un%20pedido";

function FloatingCTAs() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href="tel:+573001234567"
        aria-label="Llamar a Café Altura"
        className="grid size-14 place-items-center border-2 border-[#161616] bg-[#F3C623] shadow-[5px_5px_0_#161616] transition hover:-translate-y-1"
      >
        <Phone size={22} strokeWidth={2.5} />
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por WhatsApp"
        className="grid size-14 place-items-center border-2 border-[#161616] bg-[#1E5B4F] text-white shadow-[5px_5px_0_#161616] transition hover:-translate-y-1"
      >
        <MessageCircle size={24} strokeWidth={2.5} />
      </a>
    </div>
  );
}

function GalleryImage({
  label,
  position,
  className = "",
}: {
  label: string;
  position: string;
  className?: string;
}) {
  return (
    <figure
      className={`gallery-card group relative overflow-hidden border-4 border-[#161616] bg-[#1E5B4F] ${className}`}
    >
      <Image
        src="/images/cafe-altura-products.webp"
        alt={label}
        fill
        className="gallery-image object-cover transition duration-700 group-hover:scale-110 group-hover:grayscale-0"
        sizes="(max-width: 768px) 50vw, 30vw"
        style={{ objectPosition: position }}
      />
      <figcaption className="absolute bottom-4 left-4 rotate-[-2deg] border-2 border-[#161616] bg-[#FFF3D6] px-3 py-2 text-xs font-black uppercase tracking-widest text-[#161616] shadow-[3px_3px_0_#161616]">
        {label}
      </figcaption>
    </figure>
  );
}

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const promoTrack = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const refresh = () => ScrollTrigger.refresh();
    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set(
          ".hero-line, .hero-support, .product-card, .bg-decor-text, .reveal, .gallery-card",
          { clearProps: "all" },
        );
        return;
      }

      gsap.from(".hero-line", {
        y: 140,
        opacity: 0,
        rotate: -6,
        scale: 0.85,
        duration: 1.1,
        stagger: 0.15,
        ease: "elastic.out(1, 0.75)",
      });

      gsap.from(".hero-support", {
        y: 70,
        opacity: 0,
        scale: 0.94,
        duration: 0.9,
        delay: 0.3,
        stagger: 0.12,
        ease: "power4.out",
      });

      if (promoTrack.current) {
        gsap.to(promoTrack.current, {
          xPercent: -50,
          duration: 15,
          repeat: -1,
          ease: "none",
        });
      }

      gsap.utils.toArray<HTMLElement>(".product-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 120, opacity: 0, scale: 0.9, rotate: -3 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotate: 0,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              end: "top 55%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );

        const image = card.querySelector<HTMLElement>(".product-image");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -10, scale: 1.18 },
            {
              yPercent: 10,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        }
      });

      gsap.utils.toArray<HTMLElement>(".bg-decor-text").forEach((text, index) => {
        gsap.fromTo(
          text,
          { x: index % 2 === 0 ? 90 : -90, opacity: 0.04 },
          {
            x: index % 2 === 0 ? -180 : 180,
            opacity: 0.18,
            ease: "none",
            scrollTrigger: {
              trigger: text,
              start: "top 95%",
              end: "bottom 15%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 90, opacity: 0, skewY: 3 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              end: "top 65%",
              scrub: 1,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".gallery-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: index % 2 === 0 ? 100 : -60, rotate: index % 2 === 0 ? -3 : 3 },
          {
            y: 0,
            rotate: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom 30%",
              scrub: 1,
            },
          },
        );
      });

      gsap.fromTo(
        ".offer-card",
        { rotate: -4, scale: 0.88 },
        {
          rotate: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".offer-card",
            start: "top 95%",
            end: "top 50%",
            scrub: 1,
          },
        },
      );

      window.addEventListener("load", refresh);
      ScrollTrigger.refresh();
    }, root);

    return () => {
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  return (
    <main
      ref={root}
      className="overflow-x-hidden bg-[#FFF3D6] font-sans text-[#161616] selection:bg-[#161616] selection:text-white"
    >
      <header className="sticky top-0 z-40 border-b-4 border-[#161616] bg-[#FFF3D6]/95 backdrop-blur">
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"
        >
          <a href="#inicio" className="flex items-center gap-3 font-black">
            <span className="grid size-10 -rotate-6 place-items-center rounded-full border-2 border-[#161616] bg-[#E85D2A] text-xs">
              CA
            </span>
            <span className="tracking-tight">CAFÉ ALTURA</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-bold md:flex">
            <a className="hover:text-[#E85D2A]" href="#menu">Carta</a>
            <a className="hover:text-[#E85D2A]" href="#galeria">Galería</a>
            <a className="hover:text-[#E85D2A]" href="#visitanos">Visítanos</a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border-2 border-[#161616] bg-[#1E5B4F] px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-[4px_4px_0_#161616] transition hover:-translate-y-1"
            >
              Pedir ahora <ArrowUpRight size={17} />
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center border-2 border-[#161616] bg-[#F3C623] md:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <nav className="border-t-2 border-[#161616] bg-[#FFF3D6] p-5 md:hidden">
            <div className="flex flex-col gap-1 font-black uppercase">
              {[
                ["Carta", "#menu"],
                ["Galería", "#galeria"],
                ["Visítanos", "#visitanos"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-black/20 py-4"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section
        id="inicio"
        className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_.92fr] lg:px-8"
      >
        <div className="relative z-10">
          <p className="hero-support mb-6 text-xs font-black uppercase tracking-[0.18em]">
            <span className="mr-2 text-[#E85D2A]">●</span>
            Tostado en Bogotá · Servido con actitud
          </p>

          <h1 className="text-[clamp(4.4rem,10.5vw,9.5rem)] font-black leading-[.74] tracking-[-.09em]">
            <span className="hero-line block">CAFÉ.</span>
            <span className="hero-line block text-[#E85D2A] [text-shadow:3px_3px_0_#161616]">
              BUENO.
            </span>
            <span className="hero-line mt-3 block text-[.58em]">SIN EXCUSAS.</span>
          </h1>

          <p className="hero-support mt-9 max-w-xl text-lg font-medium leading-relaxed">
            Café colombiano para empezar el día con actitud, tostado localmente y servido como debe ser.
          </p>

          <div className="hero-support mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-14 items-center justify-center gap-3 border-2 border-[#161616] bg-[#E85D2A] px-6 text-sm font-black uppercase tracking-wider shadow-[6px_6px_0_#161616] transition hover:-translate-y-1"
            >
              Pedir por WhatsApp <ArrowUpRight size={20} />
            </a>
            <a
              href="#menu"
              className="flex min-h-14 items-center justify-center gap-3 border-2 border-[#161616] bg-white px-6 text-sm font-black uppercase tracking-wider transition hover:bg-[#F3C623]"
            >
              Ver la carta <ArrowUpRight size={20} />
            </a>
          </div>

          <div className="hero-support mt-10 grid max-w-xl grid-cols-1 border-2 border-[#161616] bg-[#F3C623] sm:grid-cols-2">
            <div className="flex gap-3 border-b-2 border-[#161616] p-4 sm:border-b-0 sm:border-r-2">
              <Clock className="shrink-0" size={21} />
              <div>
                <p className="text-xs font-black uppercase">Abierto hoy</p>
                <p className="text-sm font-semibold">7:00 AM — 7:00 PM</p>
              </div>
            </div>
            <div className="flex gap-3 p-4">
              <MapPin className="shrink-0" size={21} />
              <div>
                <p className="text-xs font-black uppercase">Chapinero</p>
                <p className="text-sm font-semibold">Calle 70 #9–45</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-support group relative aspect-square w-full overflow-hidden border-4 border-[#161616] bg-[#1E5B4F] shadow-[12px_12px_0_#161616] lg:aspect-auto lg:h-[580px]">
          <Image
            src="/images/cafe-altura-hero.webp"
            alt="Cappuccino junto a un croissant en Café Altura"
            fill
            priority
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161616]/40 to-transparent" />
          <span className="absolute bottom-6 left-6 rotate-[-3deg] border-4 border-[#161616] bg-[#F3C623] px-5 py-3 text-sm font-black uppercase tracking-widest text-[#161616] shadow-[4px_4px_0_#161616]">
            Bogotá local ↗
          </span>
        </div>

        <div className="pointer-events-none absolute -left-28 top-1/3 size-64 rounded-full border-2 border-[#161616] bg-[#F3C623]/70" />
      </section>

      <section
        aria-label="Promociones"
        className="overflow-hidden border-y-4 border-[#161616] bg-[#1E5B4F] py-4 text-white"
      >
        <div ref={promoTrack} className="flex w-max whitespace-nowrap">
          {[...promos, ...promos].map((promo, index) => (
            <span
              key={`${promo}-${index}`}
              className="flex items-center text-sm font-black uppercase tracking-[0.16em]"
            >
              {promo}<span className="mx-8 text-[#F3C623]">✦</span>
            </span>
          ))}
        </div>
      </section>

      <div className="pointer-events-none relative w-full select-none overflow-hidden bg-[#FFF3D6] py-12 sm:py-16">
        <span className="bg-decor-text block translate-x-[60px] whitespace-nowrap text-[14vw] font-black uppercase leading-none tracking-tighter text-[#161616]">
          Buen café · Actitud · Sin excusas ·
        </span>
      </div>

      <section id="menu" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-28">
        <div className="reveal mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.18em]">Lo bueno primero</p>
            <h2 className="text-6xl font-black leading-[.82] tracking-[-.07em] sm:text-8xl">
              TU NUEVA<br />RUTINA.
            </h2>
          </div>
          <p className="max-w-sm text-lg leading-relaxed">
            No necesitas entender de café. Solo saber cuándo uno está bien hecho.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {products.map((product, index) => (
            <article
              key={product.name}
              className={`product-card group overflow-hidden border-4 border-[#161616] ${product.tone} will-change-transform hover:shadow-[10px_10px_0_#161616]`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b-4 border-[#161616] bg-[#FFF3D6]">
                <Image
                  src="/images/cafe-altura-products.webp"
                  alt={product.name}
                  fill
                  className="product-image object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  sizes="(max-width: 640px) 100vw, 40vw"
                  style={{ objectPosition: product.pos }}
                />
                <span className="absolute left-4 top-4 border-2 border-[#161616] bg-[#FFF3D6] px-3 py-1 text-sm font-black text-[#161616]">
                  SKU-0{index + 1}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h3 className="text-3xl font-black uppercase tracking-[-.05em]">{product.name}</h3>
                    <p className="mt-3 font-medium">{product.desc}</p>
                  </div>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Pedir ${product.name}`}
                    className="grid size-12 shrink-0 place-items-center border-2 border-[#161616] bg-[#FFF3D6] text-[#161616] transition group-hover:rotate-6"
                  >
                    <ArrowUpRight />
                  </a>
                </div>
                <strong className="mt-10 block text-7xl font-black tracking-[-.09em]">{product.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="pointer-events-none relative w-full select-none overflow-hidden bg-[#F3C623] py-8">
        <span className="bg-decor-text block -translate-x-[90px] whitespace-nowrap text-[12vw] font-black uppercase leading-none tracking-tighter text-[#161616]">
          Origen · Tueste · Barrio · Café ·
        </span>
      </div>

      <section className="border-y-4 border-[#161616] bg-[#E85D2A] px-5 py-20 lg:px-8">
        <div className="offer-card mx-auto grid max-w-7xl gap-10 border-4 border-[#161616] bg-[#E85D2A] p-8 shadow-[12px_12px_0_#161616] md:grid-cols-[1fr_auto] md:p-14">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em]">⚡ Oferta de la semana</p>
            <h2 className="mt-6 text-5xl font-black leading-[.85] tracking-[-.07em] sm:text-7xl">
              2 CAFÉS +<br />2 CROISSANTS
            </h2>
          </div>
          <div className="flex flex-col items-start justify-end md:items-end">
            <span className="text-sm font-black line-through">ANTES $34K</span>
            <strong className="my-4 text-7xl font-black tracking-[-.09em]">$25K</strong>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-14 items-center gap-3 border-2 border-[#161616] bg-[#F3C623] px-6 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#1E5B4F]"
            >
              Quiero la oferta <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-28">
        <div className="reveal mb-14">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.18em]">La vida en Altura</p>
          <h2 className="text-6xl font-black tracking-[-.07em] sm:text-8xl">SIN FILTRO.</h2>
        </div>

        <div className="grid auto-rows-[190px] grid-cols-2 gap-5 md:grid-cols-4">
          <GalleryImage label="Espresso de mañana" position="12% center" className="row-span-2" />
          <GalleryImage label="En la barra" position="50% center" />
          <GalleryImage label="Cold brew" position="88% center" className="row-span-2 md:col-span-2" />
          <GalleryImage label="Tueste local" position="25% center" />
          <GalleryImage label="Café del barrio" position="65% center" className="col-span-2" />
        </div>
      </section>

      <section className="border-y-4 border-[#161616] bg-[#F3C623] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-12">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">La gente habla</p>
            <h2 className="text-5xl font-black tracking-[-.06em] sm:text-7xl">RESEÑAS REALES.</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="reveal border-4 border-[#161616] bg-[#FFF3D6] p-7 shadow-[8px_8px_0_#161616]"
              >
                <div className="mb-7 flex gap-1" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={19} fill="#E85D2A" strokeWidth={2} />
                  ))}
                </div>
                <blockquote className="text-2xl font-black leading-tight tracking-[-.03em]">
                  “{review.text}”
                </blockquote>
                <p className="mt-7 text-xs font-black uppercase tracking-widest">— {review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="visitanos"
        className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-28"
      >
        <a
          href="https://maps.google.com/?q=Calle+70+9-45+Bogota"
          target="_blank"
          rel="noreferrer"
          aria-label="Abrir Café Altura en Google Maps"
          className="reveal group relative aspect-square overflow-hidden border-4 border-[#161616] bg-[#1E5B4F] shadow-[10px_10px_0_#161616]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] [background-size:40px_40px]" />
          <div className="absolute left-[-20%] top-1/2 h-3 w-[140%] -rotate-12 border-y-2 border-[#161616] bg-[#FFF3D6]" />
          <div className="absolute left-1/3 top-[-20%] h-[140%] w-3 rotate-[24deg] border-x-2 border-[#161616] bg-[#FFF3D6]" />
          <div className="absolute left-[55%] top-[40%] grid size-20 -rotate-45 place-items-center rounded-full rounded-bl-none border-2 border-[#161616] bg-[#E85D2A]">
            <MapPin className="rotate-45" size={30} />
          </div>
          <span className="absolute bottom-5 left-5 border-2 border-[#161616] bg-[#FFF3D6] px-4 py-3 text-xs font-black uppercase tracking-wider transition group-hover:bg-[#F3C623]">
            Abrir en Maps ↗
          </span>
        </a>

        <div className="reveal flex flex-col justify-center">
          <p className="text-xs font-black uppercase tracking-[0.18em]">Tu mesa te espera</p>
          <h2 className="my-7 text-6xl font-black leading-[.78] tracking-[-.08em] sm:text-8xl">
            CAE<br />CUANDO<br />QUIERAS.
          </h2>

          <div className="space-y-7 border-t-4 border-[#161616] pt-7">
            <div className="flex gap-4">
              <MapPin className="shrink-0 text-[#E85D2A]" />
              <div><h3 className="font-black uppercase">Dirección</h3><p className="mt-1">Calle 70 #9–45, Chapinero, Bogotá</p></div>
            </div>
            <div className="flex gap-4">
              <Clock className="shrink-0 text-[#E85D2A]" />
              <div><h3 className="font-black uppercase">Horarios</h3><p className="mt-1">Lunes–Viernes: 7 AM–7 PM</p><p>Sábado–Domingo: 8 AM–5 PM</p></div>
            </div>
            <div className="flex gap-4">
              <Phone className="shrink-0 text-[#E85D2A]" />
              <div><h3 className="font-black uppercase">Contacto</h3><a href="tel:+573001234567" className="mt-1 block underline">+57 300 123 4567</a></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#161616] px-5 py-16 text-[#FFF3D6] lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-12 border-b border-white/25 pb-14 md:flex-row">
            <div>
              <a href="#inicio" className="text-xl font-black">CAFÉ ALTURA</a>
              <p className="mt-5 text-4xl font-black leading-[.9] tracking-[-.06em] text-[#F3C623] sm:text-6xl">
                BUEN CAFÉ.<br />BUENOS DÍAS.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12 text-sm">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-black uppercase tracking-widest text-[#E85D2A]">Explora</p>
                <a href="#menu">Carta</a><a href="#galeria">Galería</a><a href="#visitanos">Visítanos</a>
              </div>
              <div className="flex flex-col gap-3">
                <p className="text-xs font-black uppercase tracking-widest text-[#E85D2A]">Síguenos</p>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-7 text-xs text-white/60 sm:flex-row">
            <p>© 2026 Café Altura. Todos los derechos reservados.</p>
            <div className="flex gap-5"><a href="#">Privacidad</a><a href="#">Términos</a></div>
          </div>
        </div>
      </footer>

      <FloatingCTAs />
    </main>
  );
}

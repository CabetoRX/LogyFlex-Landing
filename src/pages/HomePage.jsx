import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import {
  Package,
  Bike,
  Wrench,
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Store,
  Users,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import Seo from '@/components/Seo';

const WHATSAPP = '50495441283';
const PHONE_DISPLAY = '+504 9544-1283';
const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const TEL = `tel:+${WHATSAPP}`;
const LOGO =
  'https://horizons-cdn.hostinger.com/f2dc7c7b-e70b-4991-9058-8fa98cad439f/6e1fa4b9911c01e186435aee35aa63d2.jpg';
const LOGO_WIDE =
  'https://horizons-cdn.hostinger.com/f2dc7c7b-e70b-4991-9058-8fa98cad439f/61d0d15525547d4b4fc6d347514a4b30.jpg';
const IMG_MOTO =
  'https://horizons-cdn.hostinger.com/f2dc7c7b-e70b-4991-9058-8fa98cad439f/ecbfdaa6fa53f41adb0b2bc425169a36.jpg';
const IMG_TRICICLO =
  'https://horizons-cdn.hostinger.com/f2dc7c7b-e70b-4991-9058-8fa98cad439f/8cc8b0986ca3e67b12d885fe502dfc06.jpg';
const IMG_LOCAL =
  'https://horizons-cdn.hostinger.com/f2dc7c7b-e70b-4991-9058-8fa98cad439f/65879f2936d0a62292a1e0f11582f53b.jpg';
const IMG_REPUESTOS =
  'https://horizons-cdn.hostinger.com/f2dc7c7b-e70b-4991-9058-8fa98cad439f/4e55e60cdbf822e1e1c2f83405df6991.jpg';
const IMG_EMPAQUES = '/images/empaques-rapidos-logyflex.png';
const IMG_PAQUETERIA_PERSONALIZADA = '/images/paqueteria-personalizada-logyflex.png';

const packagingBenefits = [
  {
    icon: Package,
    title: 'Hechos a tu medida',
    text: 'Adaptamos el tamaño del empaque al producto.',
  },
  {
    icon: ShieldCheck,
    title: 'Resistentes',
    text: 'Materiales pensados para proteger durante el manejo y transporte.',
  },
  {
    icon: Store,
    title: 'Personalizados',
    text: 'Agrega identidad de marca a tus empaques.',
  },
  {
    icon: Users,
    title: 'Presentación profesional',
    text: 'Mejora la experiencia de entrega de tus clientes.',
  },
];

const packagingSolutions = [
  'Cajas de diferentes tamaños',
  'Cajas hechas a medida',
  'Cajas personalizadas',
  'Empaques para productos',
  'Empaques para pedidos de comercios',
  'Empaques para e-commerce',
  'Empaques para regalos y detalles',
  'Empaques para documentos o artículos delicados',
];

const packagingProcess = [
  'Tu producto',
  'Elegimos el empaque',
  'Personalizamos',
  'Protegemos',
  'Listo para entregar',
];

const packagingAudiences = [
  'Tiendas',
  'Emprendedores',
  'E-commerce',
  'Negocios locales',
  'Regalos y detalles',
  'Ventas por redes sociales',
];

const services = [
  {
    id: 'paqueteria',
    icon: Package,
    tag: '01',
    title: 'Paquetería y envíos',
    lead: 'Recolectamos, movemos y entregamos el mismo día dentro de Campamento y comunidades cercanas.',
    image: IMG_TRICICLO,
    alt: 'Triciclo de carga rojo Zimoto Z-REX 200 de LogyFlex para envíos de paquetes',
    imgClass: 'object-contain bg-black',
    points: [
      'Entregas locales el mismo día en el casco urbano',
      'Rutas a aldeas y comunidades vecinas de Olancho',
      'Recolección en tienda para negocios con pedidos diarios',
      'Envío contra entrega y confirmación por WhatsApp',
    ],
    cta: 'Hola LogyFlex, quiero cotizar un envío de paquetería.',
  },
  {
    id: 'motos',
    icon: Bike,
    tag: '02',
    title: 'Alquiler de motocicletas',
    lead: 'Motos revisadas y listas para trabajar, por día, por semana o por mes, con casco incluido.',
    image: IMG_MOTO,
    alt: 'Motocicleta roja y negra Zimoto MG150-X Street disponible para alquiler en LogyFlex',
    imgClass: 'object-contain bg-black',
    points: [
      'Planes por día, semana o mes con tarifa clara',
      'Unidades con mantenimiento y revisión mecánica',
      'Ideal para repartidores y negocios de delivery',
      'Casco y documentación de circulación incluidos',
    ],
    cta: 'Hola LogyFlex, quiero información sobre alquiler de motocicletas.',
  },
  {
    id: 'repuestos',
    icon: Wrench,
    tag: '03',
    title: 'Repuestos y accesorios',
    lead: 'Lo que tu moto necesita para seguir rodando: repuestos de uso diario y accesorios de seguridad.',
    image: IMG_REPUESTOS,
    alt: 'Interior de la tienda LogyFlex con llantas, aceites y repuestos en estantes',
    imgClass: 'object-cover object-center',
    points: [
      'Cadenas, sprockets, frenos, filtros y lubricantes',
      'Cascos, guantes, espejos y cajas de reparto',
      'Pedidos especiales bajo encargo',
      'Asesoría directa por WhatsApp con fotos del repuesto',
    ],
    cta: 'Hola LogyFlex, ando buscando un repuesto para mi moto.',
  },
  {
    id: 'empaques',
    icon: Package,
    tag: '04',
    title: 'Empaques personalizados',
    lead: 'Cajas y soluciones de empaque hechas según tu necesidad.',
    image: IMG_EMPAQUES,
    alt: 'Servicio de empaques rápidos LogyFlex con cajas personalizadas y materiales resistentes',
    imgClass: 'object-contain bg-white',
    points: [
      'Empaques hechos a medida',
      'Personalización con tu marca',
      'Materiales resistentes para proteger el producto',
      'Soluciones para comercios y emprendimientos',
    ],
    cta: 'Hola LogyFlex, quiero cotizar empaques personalizados.',
    href: '#empaques-personalizados',
  },
];

const audience = [
  { icon: Store, title: 'Negocios locales', text: 'Pulperías, farmacias y tiendas que necesitan mover producto sin contratar planilla.' },
  { icon: Users, title: 'Emprendedores', text: 'Ventas por redes sociales que necesitan entregar rápido y quedar bien con el cliente.' },
  { icon: Bike, title: 'Motoristas y repartidores', text: 'Quienes necesitan una moto lista para trabajar y repuestos a la mano.' },
  { icon: Package, title: 'Personas particulares', text: 'Mandar un documento, encomienda o paquete a otra comunidad, sin vueltas.' },
];

const ticker = [
  'Campamento',
  'Olancho',
  'Entregas el mismo día',
  'Alquiler de motos',
  'Repuestos',
  'Pedidos por WhatsApp',
  'Comunidades cercanas',
];

function WhatsAppButton({ message, children, variant = 'solid', className = '' }) {
  const base =
    'inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-all duration-200 active:scale-[0.98] rounded-sm min-h-[48px]';
  const styles =
    variant === 'solid'
      ? 'bg-accent text-accent-foreground hover:brightness-110 shadow-[0_10px_24px_-12px_hsl(0_84%_40%)]'
      : 'border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground';
  return (
    <a href={wa(message)} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
      <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
      {children}
    </a>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>LogyFlex | Paquetería, alquiler de motos y repuestos en Campamento, Olancho</title>
        <meta
          name="description"
          content="LogyFlex es la empresa de logística local de Campamento, Olancho: envíos, paquetería, empaques, alquiler de motocicletas y venta de repuestos y accesorios. Pedidos por WhatsApp."
        />
      </Helmet>
      <Seo
        title="LogyFlex | Logística local en Campamento, Olancho"
        description="LogyFlex ofrece paquetería local, empaques personalizados, cajas personalizadas, alquiler de motocicletas y repuestos en Campamento, Olancho."
        image={LOGO_WIDE}
        siteName="LogyFlex"
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-black text-white">
        <div className="mx-auto flex max-w-[80rem] items-center gap-4 px-5 py-2.5">
          <a href="#inicio" className="flex shrink-0 items-center gap-3">
            <img
              src={LOGO}
              alt="LogyFlex S. de R.L. — logo águila"
              className="h-12 w-12 rounded-sm object-cover object-center ring-1 ring-[hsl(45_100%_50%/0.55)] sm:h-14 sm:w-14"
            />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-xl font-extrabold uppercase tracking-wide text-white">
                Logy<span className="text-accent">Flex</span>
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[hsl(45_100%_50%)]">
                S. de R.L.
              </span>
            </span>
          </a>
          <nav className="ml-auto hidden items-center gap-7 text-sm font-medium text-white/75 md:flex">
            <a className="transition hover:text-[hsl(45_100%_50%)]" href="#servicios">Servicios</a>
            <a className="transition hover:text-[hsl(45_100%_50%)]" href="#cobertura">Cobertura</a>
            <a className="transition hover:text-[hsl(45_100%_50%)]" href="#clientes">Para quién</a>
            <a className="transition hover:text-[hsl(45_100%_50%)]" href="#contacto">Contacto</a>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <a
              href={TEL}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/25 px-3 text-sm font-semibold text-white transition hover:border-[hsl(45_100%_50%)] hover:text-[hsl(45_100%_50%)] active:scale-[0.98]"
              aria-label={`Llamar a LogyFlex al ${PHONE_DISPLAY}`}
            >
              <Phone className="h-4 w-4" strokeWidth={2.2} />
              <span className="hidden lg:inline">{PHONE_DISPLAY}</span>
              <span className="lg:hidden">Llamar</span>
            </a>
            <a
              href={wa('Hola LogyFlex, necesito información sobre sus servicios.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-accent px-4 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative isolate overflow-hidden bg-black">
        <div className="relative mx-auto w-full max-w-[80rem] px-5 pb-12 pt-10 sm:pb-16 sm:pt-14">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/90"
          >
            <MapPin className="h-3.5 w-3.5" /> Campamento, Olancho · Honduras
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="max-w-4xl font-display text-[clamp(2.75rem,9vw,6.5rem)] font-extrabold uppercase leading-[0.92] text-white"
          >
            Logística local que{' '}
            <span className="relative inline-block">
              mueve tu día
              <span className="absolute -bottom-1 left-0 h-[0.14em] w-full rounded-full bg-[hsl(45_100%_50%)]" />
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            LogyFlex conecta personas, comercio y movilidad a través de servicios prácticos de logística
            local: paquetería, alquiler de motocicletas y venta de repuestos y accesorios.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <WhatsAppButton message="Hola LogyFlex, quiero solicitar un servicio.">
              WhatsApp {PHONE_DISPLAY}
            </WhatsAppButton>
            <a
              href={TEL}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[hsl(45_100%_50%)] bg-[hsl(45_100%_50%)] px-6 text-sm font-semibold uppercase tracking-wide text-black transition hover:brightness-110 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" /> Llamar {PHONE_DISPLAY}
            </a>
            <a
              href="#servicios"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/35 px-6 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-primary active:scale-[0.98]"
            >
              Ver servicios <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-7 inline-flex max-w-2xl items-center gap-3 border-l-2 border-[hsl(45_100%_50%)] bg-black/35 px-4 py-3 text-sm text-white/90 backdrop-blur-sm"
          >
            <Clock className="h-5 w-5 shrink-0 text-[hsl(45_100%_50%)]" strokeWidth={2} />
            <span><strong className="font-semibold text-white">Horario de atención:</strong> lunes a sábado, 9:00 a. m. – 6:00 p. m. · domingo, 9:00 a. m. – 2:00 p. m.</span>
          </motion.div>
        </div>
      </section>

      {/* Featured packaging */}
      <section id="empaques-personalizados" className="overflow-hidden bg-primary py-16 text-primary-foreground sm:py-24">
        <div className="mx-auto grid max-w-[80rem] gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <Reveal>
            <p className="inline-flex rounded-sm bg-accent px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white">
              Nuevo servicio
            </p>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.95] text-white">
              Empaques hechos a medida para tu negocio
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Diseñamos y preparamos soluciones de empaque resistentes, personalizadas y adaptadas a cada
              producto, para que tus entregas tengan una presentación más profesional y una mejor protección.
            </p>
            <p className="mt-4 max-w-xl border-l-2 border-[hsl(45_100%_50%)] pl-4 text-sm leading-relaxed text-white/85">
              Preparamos tu paquete y también podemos ayudarte con su entrega en Campamento y alrededores.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {packagingBenefits.map((benefit) => (
                <article key={benefit.title} className="border border-white/15 bg-white/5 p-4">
                  <benefit.icon className="h-5 w-5 text-[hsl(45_100%_50%)]" strokeWidth={2.1} />
                  <h3 className="mt-3 font-display text-xl font-bold uppercase text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{benefit.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton message="Hola LogyFlex, quiero cotizar empaques personalizados.">
                Cotizar empaques
              </WhatsAppButton>
              <a
                href="#soluciones-empaque"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/30 px-6 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-[hsl(45_100%_50%)] hover:text-[hsl(45_100%_50%)] active:scale-[0.98]"
              >
                Ver soluciones <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="relative">
              <div className="absolute -right-3 -top-3 hidden h-full w-full border-2 border-[hsl(45_100%_50%/0.7)] sm:block" />
              <img
                src={IMG_PAQUETERIA_PERSONALIZADA}
                alt="Paquetería personalizada de LogyFlex con cajas, sobres y materiales de empaque"
                className="relative aspect-[16/10] w-full rounded-sm border border-white/15 object-cover object-center shadow-[0_24px_55px_-28px_hsl(0_0%_0%/0.85)]"
              />
            </figure>
          </Reveal>
        </div>

        <div id="soluciones-empaque" className="mx-auto mt-12 max-w-[80rem] px-5">
          <Reveal>
            <div className="grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[hsl(45_100%_50%)]">
                  Soluciones de empaque
                </p>
                <p className="mt-3 max-w-sm font-display text-3xl font-bold uppercase leading-tight text-white">
                  Cajas personalizadas para todo tipo de necesidades.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {packagingSolutions.map((solution) => (
                  <p key={solution} className="border border-white/15 bg-black/20 p-3 text-sm font-medium text-white/80">
                    {solution}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-8 md:grid-cols-[1fr_0.75fr] md:items-start">
              <ol className="grid gap-3 sm:grid-cols-5">
                {packagingProcess.map((step, index) => (
                  <li key={step} className="relative border border-white/15 bg-white/5 p-4">
                    <span className="font-display text-3xl font-bold text-[hsl(45_100%_50%)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-5 text-sm font-semibold uppercase leading-tight text-white">{step}</p>
                  </li>
                ))}
              </ol>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[hsl(45_100%_50%)]">
                  Ideal para
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {packagingAudiences.map((item) => (
                    <span key={item} className="rounded-sm border border-white/15 px-3 py-2 text-sm text-white/75">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-5 font-display text-2xl font-bold uppercase leading-tight text-white">
                  Calidad que se ve. Seguridad que se siente.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ticker */}
      <div className="overflow-hidden border-y border-[hsl(45_100%_50%)] bg-black py-3">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="font-display text-lg font-bold uppercase tracking-wide text-white/85"
            >
              {t} <span className="px-3 text-[hsl(45_100%_50%)]">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Intro + metrics */}
      <section className="mx-auto max-w-[72rem] px-5 py-20 sm:py-28">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:items-end">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold uppercase leading-[1.02] text-primary">
              Un solo aliado para mover producto, gente y repuestos
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-muted-foreground">
              Somos una empresa hondureña con base en Campamento. Trabajamos con negocios, emprendedores y
              familias que necesitan que las cosas lleguen a tiempo, sin complicaciones y con una persona
              real del otro lado del teléfono.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid divide-y divide-border border-t border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { k: 'Mismo día', v: 'Entregas dentro del casco urbano de Campamento' },
            { k: 'Día / semana / mes', v: 'Planes de alquiler de motocicletas' },
            { k: 'WhatsApp', v: 'Cotizás, confirmás y coordinás en minutos' },
          ].map((m) => (
            <Reveal key={m.k} className="px-0 py-6 sm:px-7 sm:py-3">
              <p className="font-display text-3xl font-bold uppercase text-accent">{m.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.v}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="bg-secondary/60 py-20 sm:py-28">
        <div className="mx-auto max-w-[80rem] px-5">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Servicios</p>
            <h2 className="mt-3 max-w-3xl font-display text-[clamp(2rem,5vw,3.5rem)] font-bold uppercase leading-[1] text-primary">
              Cuatro formas de resolver tu logística
            </h2>
          </Reveal>

          <div className="mt-14 space-y-16 sm:space-y-24">
            {services.map((s, i) => (
              <Reveal key={s.id} y={30}>
                <article
                  id={s.id}
                  className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                    i % 2 === 1 ? 'md:[&>figure]:order-2' : ''
                  }`}
                >
                  <figure className="relative">
                    <div className="absolute -left-3 -top-3 hidden h-full w-full border-2 border-accent/40 sm:block" />
                    <img
                      src={s.image}
                      alt={s.alt}
                      className={`relative aspect-[4/3] w-full rounded-sm shadow-[0_24px_50px_-28px_hsl(0_0%_0%/0.55)] ${s.imgClass || 'object-cover'}`}
                    />
                  </figure>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                        <s.icon className="h-5 w-5" strokeWidth={2.1} />
                      </span>
                      <span className="font-display text-4xl font-bold text-border">{s.tag}</span>
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-bold uppercase leading-tight text-primary sm:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{s.lead}</p>
                    <ul className="mt-6 space-y-3 border-l-2 border-accent/60 pl-5">
                      {s.points.map((p) => (
                        <li key={p} className="text-sm leading-relaxed text-foreground/85">
                          {p}
                        </li>
                      ))}
                    </ul>
                    {s.href ? (
                      <a
                        href={s.href}
                        className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-primary/30 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
                      >
                        Conocer más <ArrowRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <WhatsAppButton message={s.cta} className="mt-8">
                        Consultar este servicio
                      </WhatsAppButton>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Audience */}
      <section id="clientes" className="mx-auto max-w-[80rem] px-5 py-20 sm:py-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Para quién trabajamos</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,4.5vw,3rem)] font-bold uppercase leading-[1.02] text-primary">
            Si algo se mueve en Campamento, probablemente lo movemos nosotros
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2">
          {audience.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="h-full bg-background p-7">
                <a.icon className="h-6 w-6 text-accent" strokeWidth={2} />
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-primary">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Coverage */}
      <section id="cobertura" className="bg-black py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-[72rem] gap-10 px-5 md:grid-cols-[1fr_1fr] md:items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[hsl(45_100%_50%)]">Zona de servicio</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-bold uppercase leading-[1]">
              Campamento, Olancho y comunidades cercanas
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80">
              Cubrimos el casco urbano de Campamento y las aldeas de los alrededores. ¿No estás seguro si
              llegamos a tu zona? Escribinos por WhatsApp y te confirmamos al momento.
            </p>
            <WhatsAppButton message="Hola LogyFlex, ¿llegan hasta mi zona?" className="mt-8">
              Consultar cobertura
            </WhatsAppButton>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <figure className="overflow-hidden rounded-sm border border-white/15">
                <img
                  src={IMG_LOCAL}
                  alt="Local LogyFlex en Campamento, Olancho — fachada roja con servicios de repuestos, alquiler y envíos"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </figure>
              <ul className="space-y-4 border-l border-white/20 pl-6">
                {[
                  { icon: MapPin, t: 'Casco urbano de Campamento', d: 'Entregas y recolecciones el mismo día.' },
                  { icon: MapPin, t: 'Aldeas y comunidades vecinas', d: 'Rutas coordinadas según el día y el volumen.' },
                  { icon: Clock, t: 'Horario de atención', d: 'Lunes a sábado: 9:00 a. m. – 6:00 p. m. · Domingo: 9:00 a. m. – 2:00 p. m.' },
                  { icon: ShieldCheck, t: 'Confirmación de entrega', d: 'Te avisamos por WhatsApp cuando el paquete llega.' },
                ].map((r) => (
                  <li key={r.t} className="flex gap-4">
                    <r.icon className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(45_100%_50%)]" strokeWidth={2} />
                    <div>
                      <p className="font-semibold">{r.t}</p>
                      <p className="text-sm text-white/70">{r.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="mx-auto max-w-[72rem] px-5 py-20 sm:py-28">
        <div className="grid gap-12 md:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Contacto</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] font-bold uppercase leading-[1] text-primary">
              Escribinos y coordinamos hoy mismo
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              No hay carrito ni formularios largos. Nos contás qué necesitás por WhatsApp, te damos precio y
              coordinamos la entrega, el alquiler o el repuesto.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppButton message="Hola LogyFlex, quiero hacer un pedido.">
                WhatsApp {PHONE_DISPLAY}
              </WhatsAppButton>
              <a
                href={TEL}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-primary/25 px-6 text-sm font-semibold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" /> Llamar {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="divide-y divide-border border border-border bg-card">
              <a
                href={wa('Hola LogyFlex, quiero hacer un pedido.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 transition hover:bg-secondary/80"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">WhatsApp</p>
                  <p className="mt-0.5 font-medium text-foreground">{PHONE_DISPLAY}</p>
                  <p className="mt-1 text-xs text-accent">Toca para chatear</p>
                </div>
              </a>
              <a href={TEL} className="flex items-start gap-4 p-5 transition hover:bg-secondary/80">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Teléfono</p>
                  <p className="mt-0.5 font-medium text-foreground">{PHONE_DISPLAY}</p>
                  <p className="mt-1 text-xs text-accent">Toca para llamar</p>
                </div>
              </a>
              <a
                href="mailto:logyflexcompany@gmail.com"
                className="flex items-start gap-4 p-5 transition hover:bg-secondary/80"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Correo</p>
                  <p className="mt-0.5 font-medium text-foreground">logyflexcompany@gmail.com</p>
                </div>
              </a>
              <div className="flex items-start gap-4 p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ubicación</p>
                  <p className="mt-0.5 font-medium text-foreground">Campamento, Olancho, Honduras</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Horario</p>
                  <p className="mt-0.5 font-medium text-foreground">
                    Lun a Sáb · 9:00 a. m. – 6:00 p. m. · Dom · 9:00 a. m. – 2:00 p. m.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[hsl(45_100%_50%/0.35)] bg-black text-white">
        <div className="mx-auto flex max-w-[80rem] flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <img
              src={LOGO}
              alt="LogyFlex S. de R.L."
              className="h-16 w-16 rounded-sm object-cover ring-1 ring-[hsl(45_100%_50%/0.5)]"
            />
            <div>
              <p className="font-display text-2xl font-extrabold uppercase text-white">
                Logy<span className="text-accent">Flex</span>{' '}
                <span className="text-sm font-semibold tracking-wide text-[hsl(45_100%_50%)]">S. de R.L.</span>
              </p>
              <p className="mt-1 text-sm text-white/65">
                Logística local en Campamento, Olancho, Honduras.
              </p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            <a className="hover:text-[hsl(45_100%_50%)]" href="#paqueteria">Paquetería</a>
            <a className="hover:text-[hsl(45_100%_50%)]" href="#motos">Alquiler de motos</a>
            <a className="hover:text-[hsl(45_100%_50%)]" href="#repuestos">Repuestos</a>
            <a className="hover:text-[hsl(45_100%_50%)]" href="#contacto">Contacto</a>
          </nav>
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} LogyFlex S. de R.L. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Floating contact actions */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        <a
          href={TEL}
          aria-label={`Llamar a LogyFlex al ${PHONE_DISPLAY}`}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-[0_14px_30px_-10px_hsl(0_0%_0%/0.55)] ring-2 ring-[hsl(45_100%_50%)] transition hover:brightness-110 active:scale-95"
        >
          <Phone className="h-6 w-6" strokeWidth={2.2} />
        </a>
        <a
          href={wa('Hola LogyFlex, necesito ayuda con un servicio.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Escribir por WhatsApp al ${PHONE_DISPLAY}`}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-[0_14px_30px_-10px_hsl(0_84%_40%)] ring-2 ring-[hsl(45_100%_50%)] transition hover:brightness-110 active:scale-95"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
        </a>
      </div>
    </div>
  );
}

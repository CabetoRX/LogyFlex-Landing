import React from 'react';
import { Helmet } from 'react-helmet';
import { BookOpen, Download, MessageCircle } from 'lucide-react';

const base = '/manuales/agropack/';
const manual = `${base}manual-agropack.png`;
const label = `${base}etiqueta-agropack.png`;
const button = 'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold';

export default function ManualsPage({ detail = false }) {
  const title = detail ? 'Manual de uso AgroPack | LogyFlex' : 'Manuales y guías de productos | LogyFlex';
  const description = detail ? 'Consulta el manual de AgroPack: armado, capacidad, transporte, apilamiento y cuidados de la caja para frutas y verduras de LogyFlex.' : 'Manuales de uso, etiquetas y guías de los productos y empaques de LogyFlex. Consulta y descarga la documentación de AgroPack.';
  const url = `https://logyflex.website${detail ? base : '/manuales/'}`;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`https://logyflex.website${manual}`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="border-b border-white/15 bg-black">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <a href="/" aria-label="LogyFlex: inicio" className="flex items-center gap-3 font-display text-2xl font-bold">
            <img src="/images/logo-logyflex.avif" alt="" width="48" height="48" />
            <span>LOGY<span className="text-accent">FLEX</span></span>
          </a>
          <nav aria-label="Navegación principal" className="flex flex-wrap gap-5 text-sm">
            <a className="py-3 hover:text-yellow-400" href="/">Inicio</a>
            <a className="py-3 text-yellow-400" href="/manuales/" aria-current={!detail ? 'page' : undefined}>Manuales y guías</a>
            <a className="py-3 hover:text-yellow-400" href="/#contacto">Contacto</a>
          </nav>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
        <nav aria-label="Ruta de navegación" className="mb-8 text-sm text-white/65">
          <ol className="flex flex-wrap gap-2">
            <li><a href="/" className="underline">Inicio</a></li><li aria-hidden="true">/</li>
            <li>{detail ? <a href="/manuales/" className="underline">Manuales y guías</a> : <span aria-current="page">Manuales y guías</span>}</li>
            {detail && <><li aria-hidden="true">/</li><li aria-current="page">AgroPack</li></>}
          </ol>
        </nav>
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-yellow-400">Documentación de productos</p>
        <h1 className="max-w-3xl font-display text-5xl font-bold uppercase leading-none sm:text-6xl">{detail ? 'Manual de uso AgroPack' : 'Manuales y guías'}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{detail ? 'Caja para el transporte, almacenamiento y venta de verduras y frutas. Aquí encontrarás cómo usarla y cuidarla.' : 'Encuentra las instrucciones, cuidados y documentación de nuestros empaques. Elige un producto para consultar su manual.'}</p>
        {!detail ? (
          <article className="mt-10 grid overflow-hidden rounded-sm border border-white/15 bg-card md:grid-cols-2">
            <a href={base} className="block bg-white p-4"><img src={label} alt="Etiqueta AgroPack de LogyFlex para cajas de frutas y verduras" width="1536" height="1024" className="h-auto w-full" /></a>
            <div className="flex flex-col items-start justify-center p-6 sm:p-10">
              <BookOpen className="h-8 w-8 text-yellow-400" aria-hidden="true" />
              <h2 className="mt-5 font-display text-4xl font-bold">AgroPack</h2>
              <p className="mt-3 leading-relaxed text-white/75">Armado, carga, apilamiento, transporte y mantenimiento de la caja para frutas y verduras.</p>
              <a className={`${button} mt-6 bg-accent text-white`} href={base}>Consultar manual AgroPack</a>
            </div>
          </article>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${button} bg-accent text-white`} href={manual} download="manual-agropack-logyflex.png"><Download size={18} aria-hidden="true" />Descargar manual</a>
              <a className={`${button} border border-white/30 text-white`} href="#manual-original">Ver manual original</a>
              <a className={`${button} border border-yellow-400 text-yellow-400`} href="https://wa.me/50495441283?text=Hola%20LogyFlex%2C%20tengo%20una%20consulta%20sobre%20AgroPack." target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />Consultar por WhatsApp</a>
            </div>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-sm border border-white/15 bg-white/15 sm:grid-cols-3">
              {[
                ['Medidas', '50 × 30 × 20 cm'], ['Capacidad indicada', '10–15 kg · 30 litros'], ['Material', 'Cartón corrugado de doble pared']
              ].map(([name,value]) => <div key={name} className="bg-card p-5"><dt className="text-sm text-white/65">{name}</dt><dd className="mt-2 text-lg font-semibold">{value}</dd></div>)}
            </dl>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <section className="border border-white/15 bg-card p-6"><h2 className="font-display text-3xl font-bold">Cómo usar AgroPack</h2><ol className="mt-5 list-decimal space-y-3 pl-5 text-white/80"><li>Arma la caja correctamente.</li><li>Coloca las verduras y frutas de forma ordenada, sin sobrecargar.</li><li>Apila las cajas con cuidado, asegurando su estabilidad.</li><li>Transporta las cajas utilizando el carro LogyFlex AgroDolly, si está disponible.</li></ol></section>
              <section className="border border-white/15 bg-card p-6"><h2 className="font-display text-3xl font-bold">Cuidados y mantenimiento</h2><ul className="mt-5 list-disc space-y-3 pl-5 text-white/80"><li>Limpia con un paño seco o ligeramente húmedo.</li><li>No sumerjas la caja en agua.</li><li>Evita la exposición directa y prolongada al sol.</li><li>Almacena en un lugar limpio, seco y ventilado.</li><li>Reutiliza la caja mientras se conserve en buen estado.</li></ul></section>
              <section className="border border-yellow-400/40 bg-card p-6 md:col-span-2"><h2 className="font-display text-3xl font-bold">Recomendaciones de seguridad</h2><ul className="mt-5 list-disc space-y-3 pl-5 text-white/80"><li>Respeta la capacidad de carga indicada de 10–15 kg.</li><li>Manipula la caja con ambas manos.</li><li>Asegura un buen apilamiento; el manual indica un máximo de 3–4 cajas.</li><li>Evita golpes o caídas para prolongar su vida útil.</li></ul></section>
            </div>
            <section id="manual-original" className="mt-14"><h2 className="font-display text-3xl font-bold">Manual original</h2><p className="mt-3 text-white/70">Abre la imagen en tamaño completo para ampliar los detalles o descárgala para consultarla después.</p><a href={manual} target="_blank" rel="noopener noreferrer" className="mt-6 block bg-white"><img src={manual} alt="Manual original AgroPack: especificaciones, beneficios, modo de uso, cuidados y recomendaciones de seguridad" width="1199" height="1312" loading="lazy" decoding="async" className="h-auto w-full" /></a></section>
            <section className="mt-14 grid items-start gap-8 border-t border-white/15 pt-10 md:grid-cols-2">
              <div><h2 className="font-display text-3xl font-bold">Etiqueta del producto</h2><a href={label} target="_blank" rel="noopener noreferrer" className="mt-5 block bg-white"><img src={label} alt="Sticker original de AgroPack" width="1536" height="1024" loading="lazy" decoding="async" className="h-auto w-full" /></a><a href={label} download="etiqueta-agropack-logyflex.png" className={`${button} mt-4 border border-white/30`}><Download size={18} aria-hidden="true" />Descargar etiqueta original</a></div>
              <div><h2 className="font-display text-3xl font-bold">Acceso por código QR</h2><p className="mt-3 leading-relaxed text-white/75">Este QR lleva directamente a esta página del manual AgroPack.</p><img src={`${base}qr-manual-agropack.svg`} alt="Código QR que enlaza al manual AgroPack de LogyFlex" width="240" height="240" loading="lazy" className="mt-5 max-w-full bg-white" /><a className={`${button} mt-4 border border-white/30`} href={`${base}qr-manual-agropack.svg`} download="qr-manual-agropack.svg"><Download size={18} aria-hidden="true" />Descargar QR del manual</a></div>
            </section>
          </>
        )}
      </main>
      <footer className="mt-8 border-t border-white/15 bg-black px-5 py-8 text-center text-sm text-white/65"><a href="/" className="text-white">LogyFlex S. de R.L.</a> · Campamento, Olancho, Honduras</footer>
    </div>
  );
}

import React from 'react';
import { Helmet } from 'react-helmet';

const ORIGIN = 'https://logyflex.website/';
const business = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness', '@id': `${ORIGIN}#negocio`,
      name: 'LogyFlex', legalName: 'LogyFlex S. de R.L.', url: ORIGIN,
      description: 'Paquetería y envíos locales, empaques personalizados, alquiler de motocicletas y venta de repuestos en Campamento, Olancho, Honduras.',
      telephone: '+50495441283', email: 'logyflexcompany@gmail.com',
      logo: `${ORIGIN}images/logo-logyflex.avif`,
      image: `${ORIGIN}images/fachada-logyflex.jpg`,
      address: { '@type': 'PostalAddress', addressLocality: 'Campamento', addressRegion: 'Olancho', addressCountry: 'HN' },
      areaServed: { '@type': 'Place', name: 'Campamento, Olancho y comunidades cercanas' },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '09:00', closes: '18:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '09:00', closes: '14:00' }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Servicios de LogyFlex',
        itemListElement: ['Paquetería y envíos locales', 'Empaques y cajas personalizadas', 'Alquiler de motocicletas', 'Repuestos y accesorios para motocicletas'].map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }))
      }
    },
    { '@type': 'WebSite', '@id': `${ORIGIN}#sitio`, url: ORIGIN, name: 'LogyFlex', inLanguage: 'es-HN', publisher: { '@id': `${ORIGIN}#negocio` } },
    { '@type': 'WebPage', '@id': `${ORIGIN}#pagina`, url: ORIGIN, name: 'LogyFlex | Envíos, motos y repuestos en Campamento, Olancho', inLanguage: 'es-HN', isPartOf: { '@id': `${ORIGIN}#sitio` }, about: { '@id': `${ORIGIN}#negocio` } }
  ]
};

const Seo = () => {
  const title = 'LogyFlex | Envíos, motos y repuestos en Campamento, Olancho';
  const description = 'Paquetería y envíos locales, empaques personalizados, alquiler de motos y repuestos en Campamento, Olancho. Cotiza con LogyFlex por WhatsApp: +504 9544-1283.';
  const image = `${ORIGIN}images/fachada-logyflex.jpg`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={ORIGIN} />
      <meta property="og:url" content={ORIGIN} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="es_HN" />
      <meta property="og:site_name" content="LogyFlex" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1600" />
      <meta property="og:image:height" content="1200" />
      <meta property="og:image:alt" content="Fachada de LogyFlex en Campamento, Olancho, Honduras" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content="Local LogyFlex en Campamento, Olancho" />
      <script type="application/ld+json">{JSON.stringify(business)}</script>
    </Helmet>
  );
};
export default Seo;
export { Seo };

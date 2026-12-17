import { faqs, services, site } from './content';

/** Structured data for search engines: the business, the website and the FAQ. */
export function homeJsonLd() {
  const url = `${site.url}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${url}#org`, name: site.name, url, logo: `${url}brand/logo.svg`, email: site.email, telephone: site.phoneIntl, sameAs: [site.linkedin] },
      {
        '@type': 'ProfessionalService',
        '@id': `${url}#business`,
        name: site.name,
        url,
        image: `${url}media/og.png`,
        telephone: site.phoneIntl,
        email: site.email,
        priceRange: '₹₹',
        address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
        areaServed: 'Worldwide',
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' },
        ],
        parentOrganization: { '@id': `${url}#org` },
        knowsAbout: services.map((s) => s.title),
      },
      { '@type': 'WebSite', '@id': `${url}#website`, url, name: site.name, publisher: { '@id': `${url}#org` }, inLanguage: 'en-IN' },
      { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
}

/** Serialises JSON-LD safely for an inline script tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

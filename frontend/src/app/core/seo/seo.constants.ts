/**
 * Source unique de vérité pour le SEO du portfolio.
 * Toute page / tout texte indexable vient d'ici.
 */
export const SITE_URL = 'https://profolio-fadyl.vercel.app';

export const SITE_NAME = 'Fadyl | Développeur Web Full-Stack';

export const PERSON = {
  name: 'BOURAIMA Fadyl',
  alternateName: 'Fadyl BOURAIMA',
  jobTitle: 'Développeur Web Full-Stack',
  email: 'fadylbouraima4@gmail.com',
  phone: '+2290151851525',
  city: 'Porto-Novo',
  region: 'Ouémé',
  country: 'BJ',
  github: 'https://github.com/Fadyl04',
  linkedin: 'https://www.linkedin.com/in/fadyl-bouraima-326847234',
  image: `${SITE_URL}/profile/profil.png`,
} as const;

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: 'BOURAIMA Fadyl — Développeur Web Full-Stack (Angular, NestJS, Laravel)',
} as const;

/** Pages réelles du site (une entrée = une URL indexable). */
export type PageKey = 'fr' | 'en';

export interface SeoPage {
  path: string;
  lang: 'fr' | 'en';
  title: string;
  description: string;
  keywords: string[];
}

export const SEO_PAGES: Record<PageKey, SeoPage> = {
  fr: {
    path: '/',
    lang: 'fr',
    title: 'Fadyl BOURAIMA | Développeur Web Full-Stack Angular & NestJS — Bénin',
    description:
      "BOURAIMA Fadyl, développeur web full-stack au Bénin : sites et applications web en Angular, NestJS, Laravel et Firebase. Création de sites, API REST, CI/CD et SEO depuis Porto-Novo.",
    keywords: [
      'développeur web Bénin',
      'développeur full-stack Cotonou',
      'développeur Angular Bénin',
      'création site web Porto-Novo',
      'freelance développeur web Bénin',
      'NestJS Laravel Firebase',
    ],
  },
  en: {
    path: '/en',
    lang: 'en',
    title: 'Fadyl BOURAIMA | Full-Stack Web Developer — Angular & NestJS (Benin)',
    description:
      'Fadyl BOURAIMA, full-stack web developer based in Benin: web apps built with Angular, NestJS, Laravel and Firebase. Website development, REST APIs, CI/CD and SEO.',
    keywords: [
      'full-stack developer Benin',
      'Angular developer Cotonou',
      'freelance web developer Benin',
      'NestJS Laravel Firebase developer',
    ],
  },
};

/** Services affichés sur le site -> utilisés dans le JSON-LD (hasOfferCatalog). */
export const SERVICES = [
  { name: 'Développement Full-Stack', description: 'Solutions web complètes, du frontend Angular à la base de données.' },
  { name: "Développement d'API REST", description: 'API sécurisées avec NestJS, Express ou Laravel.' },
  { name: 'Intégration Firebase', description: 'Authentification, Firestore, notifications et services Firebase.' },
  { name: 'Correction de bugs', description: 'Résolution de problèmes Angular, TypeScript et backend.' },
  { name: 'Déploiement CI/CD', description: 'Mise en ligne automatisée et fiable avec GitHub Actions.' },
  { name: 'Référencement (SEO)', description: 'Optimisation technique et performance web.' },
  { name: 'Maintenance informatique', description: 'Suivi, mises à jour et support continu.' },
] as const;

/** Construit la liste des balises <link rel="alternate" hreflang">. */
export function hreflangLinks(): { lang: string; href: string }[] {
  return [
    { lang: 'fr', href: `${SITE_URL}/` },
    { lang: 'en', href: `${SITE_URL}/en` },
    { lang: 'x-default', href: `${SITE_URL}/` },
  ];
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: PERSON.name,
        inLanguage: ['fr', 'en'],
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        primaryImageOfPage: OG_IMAGE.url,
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: PERSON.name,
        alternateName: PERSON.alternateName,
        url: `${SITE_URL}/`,
        image: { '@type': 'ImageObject', url: PERSON.image, width: 1200, height: 1200 },
        jobTitle: PERSON.jobTitle,
        email: `mailto:${PERSON.email}`,
        telephone: PERSON.phone,
        knowsLanguage: ['fr', 'en'],
        knowsAbout: ['Angular', 'TypeScript', 'NestJS', 'Express.js', 'Laravel', 'Firebase', 'MySQL', 'Docker', 'CI/CD', 'SEO technique'],
        address: {
          '@type': 'PostalAddress',
          addressLocality: PERSON.city,
          addressRegion: PERSON.region,
          addressCountry: PERSON.country,
        },
        sameAs: [PERSON.github, PERSON.linkedin],
        hasOccupation: {
          '@type': 'Occupation',
          name: PERSON.jobTitle,
          occupationLocation: { '@type': 'Country', name: 'Bénin' },
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services de développement web',
          itemListElement: SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.description },
          })),
        },
      },
    ],
  };
}

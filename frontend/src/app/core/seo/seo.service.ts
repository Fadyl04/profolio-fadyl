import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  OG_IMAGE,
  PageKey,
  SEO_PAGES,
  SITE_URL,
  hreflangLinks,
  personJsonLd,
} from './seo.constants';

/**
 * Applique tous les signaux SEO on-page pour une page donnée :
 * title, meta description, robots, canonical, hreflang, Open Graph, Twitter, JSON-LD, lang HTML.
 *
 * Fonctionne côté serveur (SSG/SSR) ET côté navigateur.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly doc: Document,
  ) {}

  /** À appeler dans le constructeur de App (ou dans un resolver / guard de route). */
  apply(pageKey: PageKey): void {
    const page = SEO_PAGES[pageKey];
    const url = pageKey === 'fr' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;

    // --- Balises de base ---
    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'keywords', content: page.keywords.join(', ') });
    this.meta.updateTag({ name: 'author', content: 'BOURAIMA Fadyl' });
    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1',
    });

    // --- Canonical ---
    this.setLink('canonical', url);

    // --- hreflang (FR / EN / x-default) ---
    for (const alt of hreflangLinks()) {
      this.setLink('alternate', alt.href, alt.lang);
    }

    // --- Open Graph ---
    this.meta.updateTag({ property: 'og:type', content: 'profile' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Fadyl | Développeur Web Full-Stack' });
    this.meta.updateTag({ property: 'og:locale', content: page.lang === 'fr' ? 'fr_FR' : 'en_US' });
    this.meta.updateTag({ property: 'og:locale:alternate', content: page.lang === 'fr' ? 'en_US' : 'fr_FR' });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: OG_IMAGE.url });
    this.meta.updateTag({ property: 'og:image:width', content: String(OG_IMAGE.width) });
    this.meta.updateTag({ property: 'og:image:height', content: String(OG_IMAGE.height) });
    this.meta.updateTag({ property: 'og:image:alt', content: OG_IMAGE.alt });

    // --- Twitter / X ---
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:image', content: OG_IMAGE.url });

    // --- <html lang="..."> ---
    this.doc.documentElement.setAttribute('lang', page.lang);

    // --- JSON-LD ---
    this.setJsonLd(personJsonLd());
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]:not([hreflang])`;
    let el = this.doc.head.querySelector<HTMLLinkElement>(selector);
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      if (hreflang) el.setAttribute('hreflang', hreflang);
      this.doc.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  private setJsonLd(data: unknown): void {
    const id = 'ld-json';
    let script = this.doc.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}

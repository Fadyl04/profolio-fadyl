import { Routes } from '@angular/router';

/**
 * Le portfolio est une one-page : ces routes ne servent qu'à créer
 * deux URL indexables (FR sur "/" et EN sur "/en") + les métadonnées SEO.
 * Chaque route porte sa langue dans `data.lang`.
 */
export const routes: Routes = [
  { path: '', data: { lang: 'fr' } },
  { path: 'en', data: { lang: 'en' } },
  { path: '**', redirectTo: '' },
];

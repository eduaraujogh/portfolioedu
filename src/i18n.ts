// Idiomas do site. Português na raiz; inglês espelhado em /en/ (mesmas páginas, mesmos componentes).
// Cada componente descobre o idioma pela URL: `const { site, t } = L(Astro.url)`.
import { site as sitePt } from './data/site';
import { studio as studioPt } from './data/studio';
import { cases as casesPt } from './data/cases';
import { cv as cvPt } from './data/cv';
import { siteEn } from './data/en/site';
import { studioEn } from './data/en/studio';
import { casesEn } from './data/en/cases';
import { cvEn } from './data/en/cv';
import { stripBase } from './utils/url';

export type Lang = 'pt' | 'en';

export const langOf = (url: URL): Lang => {
  const p = stripBase(url.pathname);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'pt';
};

// Páginas com nome diferente em cada idioma (caminho sem base e sem /en)
const renamed: [pt: string, en: string][] = [
  ['/sobre', '/about'],
  ['/curriculo', '/resume'],
];

// Caminho equivalente no outro idioma (para o seletor PT/EN e o hreflang)
export const pathIn = (url: URL, to: Lang) => {
  let p = stripBase(url.pathname);
  if (p === '/en' || p.startsWith('/en/')) p = p.slice(3) || '/';
  for (const [pt, en] of renamed) {
    if (p === pt || p === en) p = to === 'en' ? en : pt;
  }
  const out = to === 'en' ? (p === '/' ? '/en/' : `/en${p}/`) : p === '/' ? '/' : `${p}/`;
  return out;
};

export const L = (url: URL) => {
  const lang = langOf(url);
  const en = lang === 'en';
  return {
    lang,
    en,
    // prefixo das rotas internas: '' em português, '/en' em inglês
    pre: en ? '/en' : '',
    // tradução curta de texto fixo de componente: t('Sobre', 'About')
    t: (pt: string, en_: string) => (en ? en_ : pt),
    // rota interna no idioma atual: loc('/works') → '/en/works'
    loc: (href: string) => (en && href.startsWith('/') ? (href === '/' ? '/en/' : `/en${href}`) : href),
    site: (en ? siteEn : sitePt) as unknown as typeof sitePt,
    studio: (en ? studioEn : studioPt) as unknown as typeof studioPt,
    cases: (en ? casesEn : casesPt) as typeof casesPt,
    cv: (en ? cvEn : cvPt) as unknown as typeof cvPt,
  };
};

# Eduardo Araújo — Design

Marcas e produtos digitais: identidade visual, UX/UI, sites, campanhas e motion.

## Acesso rápido

| Versão | Para quem | Link |
|---|---|---|
| **Estúdio** (site principal) | Clientes | **[eduaraujogh.github.io/portfolioedu](https://eduaraujogh.github.io/portfolioedu/)** |
| Portfólio | Recrutadores (com experiência e formação) | [eduaraujogh.github.io/portfolioedu/portfolio](https://eduaraujogh.github.io/portfolioedu/portfolio/) |
| Currículo | PDF de 1 página | [curriculo-eduardo-araujo.pdf](https://eduaraujogh.github.io/portfolioedu/curriculo-eduardo-araujo.pdf) |

**English:** [Studio](https://eduaraujogh.github.io/portfolioedu/en/) · [Portfolio](https://eduaraujogh.github.io/portfolioedu/en/portfolio/) · [Résumé PDF](https://eduaraujogh.github.io/portfolioedu/resume-eduardo-araujo.pdf). O seletor PT / EN fica no topo de todas as páginas e leva para a mesma página no outro idioma.

Páginas do estúdio: [Início](https://eduaraujogh.github.io/portfolioedu/) · [Projetos](https://eduaraujogh.github.io/portfolioedu/works/) · [Sobre](https://eduaraujogh.github.io/portfolioedu/sobre/)

Endereços antigos (`/estudio/…`) redirecionam para os novos.

---

## Onde editar

| O quê | Arquivo |
|---|---|
| Textos do **estúdio** (abertura, processo, sobre, perguntas) | `src/data/studio.ts` |
| Textos do **portfólio**, links, redes e lista de projetos | `src/data/site.ts` |
| Textos de cada **case** (desafio, solução, resultados) | `src/data/cases.ts` |
| Vídeos das capas (quais projetos têm) | `src/data/videos.ts` |
| Versão em **inglês** dos textos acima | `src/data/en/` (mesma estrutura dos arquivos em português) |
| Textos fixos de componentes (botões, rótulos) | no próprio componente, em `t('português', 'English')` |
| Cores, tipografia, espaçamentos e movimento | `src/styles/tokens.css` |

### Imagens e vídeos

| O quê | Onde fica |
|---|---|
| Capa de um projeto | `src/assets/works/<projeto>.webp` (+ `-card` e `-sq` quando há versão para card) |
| Galeria de um case | `src/assets/cases/<projeto>/01.webp, 02.webp…` (a ordem do nome é a ordem na página) |
| Vídeos das capas | `public/videos/<projeto>.mp4`, `-card.mp4`, `-sq.mp4` e `-poster.webp` |
| Foto e avatar | `src/assets/me/` |
| Prévia ao compartilhar o link | `public/og.jpg` (1200×630) |

## Estrutura

```
src/
  pages/
    index.astro, sobre.astro, works.astro    → estúdio (site principal)
    works/[slug].astro                       → case (estúdio)
    portfolio/                               → versão recrutador (home, about, works, cases)
    estudio/                                 → redirecionamentos dos endereços antigos
    curriculo.astro                          → currículo para imprimir
    en/                                      → versão em inglês: as mesmas páginas, idioma pela URL (src/i18n.ts)
  components/                                → seções reaproveitadas pelas duas versões
  components/studio/                         → seções só do estúdio
  data/                                      → todo o conteúdo editável
```

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em http://localhost:4321/portfolioedu/ (portfólio de recrutador em `/portfolioedu/portfolio/`).

Gerar o PDF do currículo: `npm run curriculo` (em inglês: imprimir `/en/resume/` como `public/resume-eduardo-araujo.pdf`).

## Publicação

Cada push na branch `main` publica o site automaticamente (GitHub Actions → GitHub Pages), em 1 a 2 minutos.

Feito com [Astro](https://astro.build) e [Lenis](https://lenis.darkroom.engineering).

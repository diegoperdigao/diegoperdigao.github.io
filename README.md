# Portfólio Acadêmico e de P&D — Diego Perdigão Sousa, D.Sc.

Site pessoal bilíngue (`EN | PT`) construído em **Jekyll / AcademicPages**, publicado via GitHub Actions em:
**[https://diegoperdigao.github.io/](https://diegoperdigao.github.io/)**

## Principais Recursos

* **Bilíngue (`EN | PT`) com persistência:** Alternância instantânea entre inglês e português em todas as páginas, barra de navegação, barra lateral, projetos e publicações.
* **Tema Claro/Escuro (`Light | Dark`):** Seletor no cabeçalho com estado salvo em `localStorage`.
* **Portfólio Estruturado de P&D (`/portfolio/`):** Projetos agrupados em **P&D Regulado ANEEL**, **P&D Incentivado Lei de TICs / MCTI (Instituto Gridtech)** e **Pesquisa Acadêmica (UFC, KTH & Uppsala)** com diagramas técnicos SVG, miniaturas emolduradas, lightbox clique-para-ampliar, filtros interativos e busca instantânea.
* **Publicações com BibTeX (`/publications/`):** Catálogo organizado por capítulos, periódicos, anais de congressos e teses (com redirecionamento de `/talks/`), busca instantânea e cópia rápida de BibTeX em 1 clique.
* **Experiência, Governança e Currículo (`/experience/`, `/cv/`):** Histórico completo integrando gestão de equipes de P&D Dados, governança regulatória (CATI/MCTI, ANEEL, Lei de TICs, Lei do Bem, ISO 9001/14001/45001, WIPO PI) e formação acadêmica (com redirecionamento de `/theses/`), além de layout otimizado para impressão A4 e download direto de `pdf/Resume_Diego_Perdigao_Sousa.pdf` em `/cv/`.

## Estrutura do Repositório

```text
├── .github/workflows/jekyll.yml   # Build, verificação automatizada e Deploy no GitHub Pages
├── _config.yml                    # Configurações globais, perfis e categorias
├── _data/navigation.yml           # 4 abas bilíngues do menu superior
├── _includes/ & _layouts/         # Componentes Liquid e tema AcademicPages customizado
├── _sass/ & assets/               # Estilos SCSS (Light/Dark, Lightbox, Print A4) e JS externo (site-controls.js)
├── _pages/                        # Páginas principais (about, publications, portfolio, experience, cv)
├── _publications/                 # Artigos, capítulos de livros, dissertação M.Sc. e tese D.Sc. com BibTeX
├── _portfolio/                    # 13 projetos (ANEEL, Lei de TICs/MCTI e UFC/KTH/Uppsala)
├── images/                        # Avatar recortado, favicons e 13 diagramas em images/portfolio/
└── pdf/                           # Currículo em PDF (Resume_Diego_Perdigao_Sousa.pdf)
```

## Publicação no GitHub Pages

1. No repositório GitHub, acesse **Settings → Pages → Build and deployment → Source** e selecione **GitHub Actions**.
2. Cada push na branch `main` dispara automaticamente o workflow `.github/workflows/jekyll.yml` para compilar o Jekyll e publicar o site.

# Site oficial — Delegada Gleide Ângelo

Novo site da deputada estadual Delegada Gleide Ângelo (PE), em Next.js na Vercel, substituindo o site em Wix (gleideangelo.com). Visual baseado na logo nova (magenta, roxo, verde-água e amarelo).

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Rastreamento opcional (Vercel > Settings > Environment Variables): `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. Todos os botões de WhatsApp e do formulário de apoio disparam eventos (`data-evento`) no dataLayer/GA4, e `Contact` no pixel.

## Nova organização (antes → depois)

| Site antigo (Wix) | Novo | O que mudou |
|---|---|---|
| Início | `/` | Hero com o lema, atalhos de ajuda, leis por área, Papo de Mulher, notícias, imprensa |
| Sobre mim | `/quem-e` | Trajetória em linha do tempo, pautas, ensaio de fotos |
| Projetos apresentados + Leis em vigor | `/mandato` | As 127 leis em vigor com filtro por área, busca e ementa |
| Rede de apoio + Suporte às vítimas | `/acolhimento` | Telefones 190/180/100, formulário de apoio (Google Forms), rede por município via WhatsApp |
| Estatísticas | `/dados` | Gráfico de feminicídios PE 2016–2023, relatórios da SDS-PE, dados nacionais com fontes |
| Papo de Mulher | `/papo-de-mulher` | Vídeo de boas-vindas + entrada no grupo |
| Notícias / posts | `/noticias` e `/noticias/[slug]` | 4 matérias migradas + galeria |
| Contatos + Sugestão de projeto de lei | `/contato` | Formulários que abrem o WhatsApp do gabinete já preenchidos |

Extras: faixa fixa com 190/180 e botão **Saída rápida** (sai do site sem deixar no histórico), WhatsApp flutuante, redirecionamentos 301 de todos os endereços antigos (`next.config.ts`), SEO/Open Graph.

## Acervo do site antigo (`/acervo`, fora do deploy)

- `originais/` — todas as imagens em resolução original, renomeadas, + a logo nova
- `paginas-html/` — HTML de todas as páginas e posts do Wix (inclui o embed das Leis em Vigor)
- `prints-site-atual/` — prints das páginas como estavam

Imagens otimizadas para o site ficam em `public/img`, logos em `public/logos`, vídeo (re-encodado, 19 MB) em `public/video`.

## Pendências

1. **Tabelas do Wix (Table Master)** — "Projetos apresentados" e "Rede de atendimento por município" ficam num app de tabela do Wix que não permite extração. Exportar em CSV pelo editor do Wix e colocar em `src/data/`; por enquanto o site leva para o portal da Alepe e para o WhatsApp.
2. **Legislatura atual** — conferir com a assessoria se o texto da comissão (presidência da Comissão de Defesa dos Direitos da Mulher) e as pautas continuam atuais.
3. Uma lei (PLO 376/2023) veio sem número no relatório original (“ir para o projeto 132/23”). Conferir.
4. Correções feitas no texto antigo: Lei do feminicídio é a 13.104/15 (o site citava 13.110/15); nomes e erros de digitação nas notícias.
5. IDs de GA4 e Pixel, domínio gleideangelo.com apontando para a Vercel.

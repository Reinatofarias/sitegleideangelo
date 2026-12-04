import type { NextConfig } from "next";

// Endereços do site antigo (Wix) apontando para as páginas novas, para não perder links e SEO.
const antigos: [string, string][] = [
  ["/sobre-mim", "/quem-e"],
  ["/estatisticas", "/dados"],
  ["/c%C3%B3pia-leis-em-vigor", "/mandato"],
  ["/cópia-leis-em-vigor", "/mandato"],
  ["/leis-em-vigor", "/mandato"],
  ["/sobre", "/acolhimento#rede"],
  ["/feminic%C3%ADdio", "/acolhimento#apoio"],
  ["/feminicídio", "/acolhimento#apoio"],
  ["/c%C3%B3pia-suporte-as-v%C3%ADtimas", "/contato#sugestao"],
  ["/cópia-suporte-as-vítimas", "/contato#sugestao"],
  ["/news", "/noticias"],
  ["/blog", "/noticias"],
  ["/contatos", "/contato"],
  ["/about-5", "/papo-de-mulher"],
  ["/privacy-policy", "/privacidade"],
  ["/terms-of-use", "/privacidade"],
  ["/post/comiss%C3%A3o-da-mulher-divulga-os-vencedores-do-pr%C3%AAmio-prefeitura-amiga-da-mulher-2024", "/noticias/comissao-da-mulher-divulga-vencedores-premio-prefeitura-amiga-da-mulher-2024"],
  ["/post/blog-papo-de-mulher-com-gleide-%C3%A2ngelo", "/noticias/blog-papo-de-mulher-com-gleide-angelo"],
  ["/post/gleide-%C3%A2ngelo-pede-informa%C3%A7%C3%B5es-sobre-o-juntos-pela-seguran%C3%A7a", "/noticias/gleide-angelo-pede-informacoes-sobre-o-juntos-pela-seguranca"],
  ["/post/gleide-%C3%A2ngelo-e-prefeitura-do-recife-formando-mulheres-para-o-mercado-de-trabalho", "/noticias/gleide-angelo-e-prefeitura-do-recife-formando-mulheres-para-o-mercado-de-trabalho"],
];

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      ...antigos.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/post/:slug*", destination: "/noticias", permanent: true },
    ];
  },
};

export default nextConfig;

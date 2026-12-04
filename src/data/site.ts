export const site = {
  nome: "Delegada Gleide Ângelo",
  cargo: "Deputada estadual de Pernambuco",
  url: "https://www.gleideangelo.com",
  lema: "Lugar de mulher é onde ela quiser",
  votos: "412.636",
  whatsapp: "5581998566959",
  whatsappLabel: "(81) 99856-6959",
  endereco: {
    local: "Assembleia Legislativa de Pernambuco (Alepe)",
    rua: "Rua da União, 397 — Anexo III, Gabinete 504",
    bairro: "Boa Vista, Recife — PE",
  },
  imprensa: { nome: "Alissa Farias", telefone: "(81) 98676-0683" },
  redes: {
    instagram: "https://www.instagram.com/gleideangelo/",
    facebook: "https://www.facebook.com/delegadagleideangelo",
    youtube: "https://www.youtube.com/@gleideangelo9592",
  },
  formularioApoio:
    "https://docs.google.com/forms/d/e/1FAIpQLSecMoVwgBriqxJntcnJm7WWmXFBJ_g2jQL7y3WHeFPDLOteDQ/viewform",
};

export function whatsappLink(texto: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const nav = [
  { href: "/quem-e", label: "Quem é" },
  { href: "/mandato", label: "Mandato e leis" },
  { href: "/acolhimento", label: "Acolhimento" },
  { href: "/dados", label: "Dados" },
  { href: "/noticias", label: "Notícias" },
  { href: "/contato", label: "Contato" },
];

export const pautas = [
  { titulo: "Violência doméstica e familiar", texto: "Proteção, acolhimento e rede de apoio para mulheres e seus filhos.", cor: "magenta" },
  { titulo: "Segurança pública", texto: "Experiência de delegada da Polícia Civil a serviço de Pernambuco.", cor: "roxo" },
  { titulo: "Pessoa com deficiência", texto: "Acessibilidade, gratuidades e direitos garantidos em lei.", cor: "teal" },
  { titulo: "Pessoa idosa", texto: "Trabalho, saúde e dignidade em todas as fases da vida.", cor: "amarelo" },
  { titulo: "Crianças e adolescentes", texto: "Enfrentamento ao abuso e à exploração e garantia de direitos.", cor: "magenta" },
  { titulo: "Concursos públicos", texto: "Transparência e cobrança por concursos na área de segurança.", cor: "roxo" },
] as const;

export const apoios = [
  { nome: "Ligue 180", src: "/logos/logo-ligue-180.png" },
  { nome: "Instituto Avon", src: "/logos/logo-instituto-avon.png" },
  { nome: "IVG", src: "/logos/logo-ivg.png" },
  { nome: "Instituto Maria da Penha", src: "/logos/logo-instituto-maria-da-penha.png" },
  { nome: "Agência Patrícia Galvão", src: "/logos/logo-patricia-galvao.jpg" },
];

export const naMidia = [
  { src: "/img/midia-ponto-de-vista-comissao.jpg", alt: "Blog Ponto de Vista: Gleide Ângelo é a nova presidente da Comissão de Defesa dos Direitos da Mulher" },
  { src: "/img/midia-blog-da-folha.png", alt: "Blog da Folha: Gleide Ângelo acompanha a Caravana das Periferias" },
  { src: "/img/midia-fala-news-pobreza-menstrual.png", alt: "Fala News: Gleide Ângelo é coautora de programa pelo enfrentamento à pobreza menstrual" },
  { src: "/img/midia-delegacias-da-mulher.jpg", alt: "Delegacias da Mulher abertas 24h em todo o estado" },
  { src: "/img/midia-saude-mental-policiais.jpg", alt: "Delegada Gleide destina recursos para a saúde mental dos policiais de Pernambuco" },
  { src: "/img/midia-blog-do-silvinho.jpg", alt: "Blog do Silvinho: estratégias para a segurança pública" },
  { src: "/img/midia-blog-cenario.jpg", alt: "Blog Cenário: Gleide quer discutir assassinato de mulheres no estado" },
  { src: "/img/midia-seguranca-ministro.jpg", alt: "Gleide Ângelo e ministro debatem a segurança das mulheres de Pernambuco" },
  { src: "/img/midia-pesca-ministro.jpg", alt: "Gleide Ângelo e ministro da Pesca discutem apoio a pescadores e marisqueiras" },
];

export const galeria = [
  { src: "/img/marcha-das-margaridas.jpg", alt: "Gleide Ângelo na Marcha das Margaridas" },
  { src: "/img/evento-plenaria-mulheres.jpg", alt: "Plenária com mulheres" },
  { src: "/img/qualifica-mulher-turma.jpg", alt: "Turma do Qualifica Mulher" },
  { src: "/img/entrega-certificados-familia.jpg", alt: "Entrega de certificados" },
  { src: "/img/tribuna-alepe.jpg", alt: "Gleide Ângelo na tribuna da Alepe" },
  { src: "/img/marcha-mulheres-grupo.jpg", alt: "Grupo de mulheres em mobilização" },
];

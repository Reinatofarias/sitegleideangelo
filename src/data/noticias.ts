export type Noticia = {
  slug: string;
  titulo: string;
  data: string; // ISO
  resumo: string;
  capa: string;
  corpo: string[];
  imprensa?: string;
};

export const noticias: Noticia[] = [
  {
    slug: "comissao-da-mulher-divulga-vencedores-premio-prefeitura-amiga-da-mulher-2024",
    titulo: "Comissão da Mulher divulga os vencedores do Prêmio Prefeitura Amiga da Mulher 2024",
    data: "2024-03-18",
    resumo:
      "Delegada Gleide Ângelo liderou reunião de avaliação, que teve representantes do executivo estadual e da sociedade civil.",
    capa: "/img/premio-prefeitura-amiga-da-mulher.jpg",
    corpo: [
      "Como presidente da Comissão de Defesa dos Direitos da Mulher da Assembleia Legislativa, a deputada Delegada Gleide Ângelo encabeçou a reunião da comissão julgadora para escolher os vencedores da 11ª edição do Prêmio Prefeitura Amiga da Mulher, que reconhece as administrações municipais que mais se destacaram na promoção de políticas públicas afirmativas para o fortalecimento e a proteção dos direitos das mulheres pernambucanas.",
      "O encontro aconteceu nesta segunda-feira (18) e contou com a participação da deputada Simone Santana (PSB), também integrante da Comissão, além da Secretária Executiva da Mulher do Estado, Juliana Gouveia, da Diretora de Políticas Públicas para as Mulheres da pasta, Paloma de Almeida, e da diretora da organização não governamental Espaço Cultural Cores do Amanhã, Jouse Barata, como representante da sociedade civil. Este ano, 14 gestores se inscreveram para o prêmio, que é composto por quatro categorias que variam de acordo com o número de habitantes.",
      "Após horas de debates, o grupo chegou a um consenso e anunciou as gestões vencedoras: os municípios de Cachoeirinha, da prefeita Rejane Paes, e São José do Belmonte, do prefeito Romonilson Mariano, foram os escolhidos nas categorias para população de até 25.000 pessoas e de 25.000 a 50.000 habitantes, respectivamente.",
      "Já no grupo de municípios entre 50.000 e 100.000 habitantes, a administração vencedora foi a da cidade de Gravatá, do prefeito Joselito Gomes, no agreste. E a cidade de Petrolina, de Simão Durando, no sertão do São Francisco, foi a grande campeã na categoria de cidades com mais de 100.000 moradores.",
      "“Fico muito honrada e satisfeita em participar de mais uma avaliação para os vencedores do Prêmio Prefeitura Amiga da Mulher, pois este prêmio é um gesto que comprova o empenho e o compromisso de muitas administrações pelo fortalecimento e o cuidado com a rede de proteção e apoio às mulheres do nosso Pernambuco! Que estas gestões também sirvam de exemplo para todo Pernambuco, pois elas comprovam como é possível fazer política pública para mulheres: com compromisso, respeito e responsabilidade!”, declarou a Delegada. A cerimônia para a entrega dos certificados aos prefeitos vencedores está marcada para o próximo dia 03 de abril, no auditório Sérgio Guerra, da Assembleia Legislativa.",
      "História — Criado há pouco mais de 10 anos, o Prêmio Prefeitura Amiga das Mulheres é concedido pela Assembleia Legislativa do Estado de Pernambuco através da Comissão de Defesa dos Direitos da Mulher, reconhecendo o trabalho desenvolvido pelas administrações municipais que desenvolvem e executam ações afirmativas em favor das mulheres. São avaliadas atividades em áreas diversas como saúde, com o desenvolvimento de campanhas educativas e de cuidados e prevenção voltadas especialmente para o público feminino, assim como educação, empreendedorismo e geração de renda — sempre visando oferecer ferramentas sociais necessárias para combater qualquer tipo de discriminação e favorecer o empoderamento feminino das pernambucanas.",
    ],
  },
  {
    slug: "blog-papo-de-mulher-com-gleide-angelo",
    titulo: "Blog “Papo de Mulher” com Gleide Ângelo",
    data: "2024-02-04",
    resumo:
      "Esse blog é para dialogar com as mulheres sobre assuntos diversos. É um “papo de mulher” descontraído e construtivo.",
    capa: "/img/papo-de-mulher-capa.png",
    corpo: [
      "Esse blog é para dialogar com as mulheres sobre assuntos diversos. É um “papo de mulher” descontraído e construtivo.",
    ],
  },
  {
    slug: "gleide-angelo-pede-informacoes-sobre-o-juntos-pela-seguranca",
    titulo: "Gleide Ângelo pede informações sobre o Juntos pela Segurança",
    data: "2023-10-03",
    resumo:
      "Diante do silêncio do Governo sobre o plano de segurança pública, a deputada Delegada Gleide Ângelo fez Pedidos de Informação ao Executivo sobre o programa.",
    capa: "/img/tribuna-alepe.jpg",
    corpo: [
      "Para a deputada Delegada Gleide Ângelo o atraso do lançamento do programa Juntos pela Segurança, previsto para acontecer no último dia 28, escancara a “ausência de planejamento e de comando na segurança pública do Estado”. A parlamentar se pronunciou sobre o caso em fala na tribuna durante a reunião plenária desta segunda-feira (02), na Casa Legislativa.",
      "“No último dia 31 de julho, o Estado anunciou que o programa de segurança pública seria apresentado à população em 60 dias. No entanto, mesmo depois do prazo, o que vemos são informações desencontradas, porque não há clareza no que se é passado para a população”, pontuou.",
      "Diante da ausência de respostas vindas do Palácio do Campo das Princesas, a Delegada solicitou esclarecimentos ao Executivo Estadual, através de um Pedido de Informação sobre a abertura de novos concursos públicos na área de segurança — o Pedido é um recurso legal que garante acesso a informações produzidas ou mantidas pelos órgãos e entidades públicas, de interesse particular ou coletivo. “Fiz um Pedido de Informação sobre as datas do edital e das provas para o concurso. A população pernambucana precisa de clareza e de objetividade nas políticas públicas”, disse.",
      "Agora, o Governo Estadual tem até 30 dias para responder aos questionamentos da parlamentar. “Por enquanto, a governadora pede mais tempo, como se o investimento na segurança pública fosse algo que a população pudesse esperar. A sociedade precisa da sensação de segurança e os pernambucanos e pernambucanas precisam de respostas”, disparou a Delegada.",
    ],
    imprensa: "Imprensa: Alissa Farias — (81) 98676-0683 · Imagens: Wesley D’Almeida",
  },
  {
    slug: "gleide-angelo-e-prefeitura-do-recife-formando-mulheres-para-o-mercado-de-trabalho",
    titulo: "Gleide Ângelo e Prefeitura do Recife formando mulheres para o mercado de trabalho",
    data: "2023-09-06",
    resumo:
      "Parceria entre João Campos e Delegada Gleide Ângelo leva formação às mulheres da periferia do Recife.",
    capa: "/img/qualifica-mulher-turma.jpg",
    corpo: [
      "A deputada Delegada Gleide Ângelo esteve no bairro do Ibura, no Grande Recife, onde participou da entrega de mais de cem certificados profissionais para as mulheres da comunidade do Candeeiro. Os cursos, de massagem modeladora e extensão de cílios, integram o Programa Qualifica Mulher Recife, numa parceria da parlamentar com o prefeito João Campos.",
      "O primeiro ciclo do programa formou mais de cinco mil novos profissionais. Nesta nova etapa, há a ênfase para que as aulas de formação aconteçam nas sedes de instituições e organizações não governamentais do Recife. “É preciso que a política pública aconteça dentro das comunidades, chegando mais perto das pessoas que, muitas vezes, não dispõem de condições até mesmo de locomoção num transporte público”, pontuou a Delegada.",
      "Ainda neste mês, devem se iniciar novas turmas para um novo ciclo de cursos, em áreas diversas como indústria, beleza e estética, alimentação, administração, línguas, informática e marketing digital, por exemplo. “Você chega nas comunidades, são inúmeros os casos de famílias chefiadas por mulheres que têm de se desdobrar em cuidar da casa, dos filhos e, ainda por cima, conseguir o sustento. Oportunidades como o Qualifica são um passo importante para que elas consigam ganhar dinheiro para o próprio sustento e para a independência financeira”, concluiu.",
    ],
  },
];

export function formatarData(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

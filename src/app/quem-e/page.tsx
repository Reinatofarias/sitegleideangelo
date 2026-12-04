import type { Metadata } from "next";
import Image from "next/image";
import { Botao } from "@/components/UI";
import { Sol } from "@/components/Formas";
import leis from "@/data/leis.json";
import { pautas, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Quem é Gleide Ângelo",
  description: "Delegada da Polícia Civil de Pernambuco e deputada estadual mais votada da história do estado, com 412.636 votos em 2018.",
};

const retratos = [
  { src: "/img/gleide-amarelo.jpg", alt: "Gleide Ângelo de blusa amarela" },
  { src: "/img/gleide-verde.jpg", alt: "Gleide Ângelo de blusa verde" },
  { src: "/img/gleide-coral.jpg", alt: "Gleide Ângelo de blusa coral" },
  { src: "/img/gleide-roxo.jpg", alt: "Gleide Ângelo de blusa roxa" },
];

const trajetoria = [
  { titulo: "Formação", texto: "Administração de Empresas pela Faculdade Esuda, Direito pela Universidade Salgado de Oliveira (Universo) e pós-graduação em Gestão em Segurança Pública pela Facipe." },
  { titulo: "Polícia Civil", texto: "Delegada da Polícia Civil de Pernambuco, com atuação no enfrentamento à violência contra a mulher." },
  { titulo: "Eleição de 2018", texto: `Na primeira disputa por uma vaga na Assembleia Legislativa, recebeu ${site.votos} votos e se tornou a candidata mais votada da história de Pernambuco.` },
  { titulo: "Mandato", texto: `Presidiu a Comissão de Defesa dos Direitos da Mulher da Alepe. É autora de ${leis.length} leis em vigor no estado.` },
];

export default function Sobre() {
  return (
    <>
      <section className="relative overflow-hidden bg-roxo text-white">
        <Sol className="sol-gira absolute -left-24 bottom-[-6rem] w-80 opacity-90" />
        <div className="container-site relative grid items-end gap-10 pt-14 md:grid-cols-[1.1fr_0.9fr] md:pt-20">
          <div className="pb-14 md:pb-24">
            <h1 className="font-display text-5xl font-black md:text-7xl">Quem é Gleide Ângelo</h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
              Gleide Nascimento Ângelo nasceu no Recife, em 7 de outubro de 1966. Delegada da Polícia Civil, chegou à Assembleia Legislativa de Pernambuco com a maior votação da história do estado.
            </p>
          </div>
          <Image src="/img/gleide-amarelo-recorte.png" alt="Delegada Gleide Ângelo" width={1600} height={1685} priority className="mx-auto w-full max-w-md" />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-14 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Trajetória</h2>
          <ol className="relative border-l-4 border-rosa pl-8">
            {trajetoria.map((t) => (
              <li key={t.titulo} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[2.65rem] top-1 h-5 w-5 rounded-full border-4 border-white bg-magenta" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold">{t.titulo}</h3>
                <p className="mt-2 text-lg text-tinta/80">{t.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-lilas py-20 md:py-28">
        <div className="container-site">
          <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Pautas prioritárias</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pautas.map((p) => (
              <li key={p.titulo} className="rounded-3xl bg-white p-7">
                <span className={`block h-2 w-12 rounded-full ${{ magenta: "bg-magenta", roxo: "bg-roxo", teal: "bg-teal", amarelo: "bg-amarelo" }[p.cor]}`} aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-tinta/75">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {retratos.map((r, i) => (
              <li key={r.src} className={i % 2 ? "md:mt-12" : ""}>
                <Image src={r.src} alt={r.alt} width={1333} height={2000} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[3/4] w-full rounded-3xl object-cover object-top" />
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <Botao href="/mandato">Ver as leis do mandato</Botao>
            <Botao href="/contato" variante="contorno">Falar com o gabinete</Botao>
          </div>
        </div>
      </section>
    </>
  );
}

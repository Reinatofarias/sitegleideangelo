import type { Metadata } from "next";
import { LeisExplorer } from "@/components/LeisExplorer";
import { Botao, CabecalhoPagina } from "@/components/UI";
import leis from "@/data/leis.json";

export const metadata: Metadata = {
  title: "Mandato e leis",
  description: `Pesquise as ${leis.length} leis em vigor de autoria da Delegada Gleide Ângelo na Assembleia Legislativa de Pernambuco.`,
};

export default async function Mandato({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const { area } = await searchParams;
  return (
    <>
      <CabecalhoPagina
        titulo="Leis que viraram direitos"
        texto={`${leis.length} leis em vigor de autoria da Delegada Gleide Ângelo, organizadas por área. Pesquise por tema, número da lei ou palavra-chave.`}
      />
      <section className="py-14 md:py-20">
        <div className="container-site">
          <LeisExplorer key={area ?? "todas"} areaInicial={area ?? ""} />
        </div>
      </section>
      <section className="bg-lilas py-16">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold text-roxo">Projetos em tramitação</h2>
            <p className="mt-2 text-tinta/75">
              Os projetos apresentados pela Delegada que ainda estão em análise podem ser acompanhados no portal da Assembleia Legislativa.
            </p>
          </div>
          <Botao href="https://www.alepe.pe.gov.br" variante="contorno">Consultar no site da Alepe</Botao>
        </div>
      </section>
    </>
  );
}

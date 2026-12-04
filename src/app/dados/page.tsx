import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/UI";
import { dadosBrasil, feminicidioPE, fontesBrasil, relatoriosSDS } from "@/data/dados";

export const metadata: Metadata = {
  title: "Dados da violência contra a mulher",
  description: "Feminicídios em Pernambuco desde 2016, relatórios oficiais da Secretaria de Defesa Social e dados nacionais sobre violência contra a mulher.",
};

export default function Dados() {
  const max = Math.max(...feminicidioPE.map((d) => d.casos));
  const total = feminicidioPE.reduce((s, d) => s + d.casos, 0);
  return (
    <>
      <CabecalhoPagina
        titulo="Os números da violência contra a mulher"
        texto="Conhecer os dados é o primeiro passo para cobrar políticas públicas. Reunimos as estatísticas oficiais de Pernambuco e indicadores nacionais."
      />

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Feminicídios em Pernambuco</h2>
            <p className="mt-5 text-lg text-tinta/80">
              De 2016 a 2023, {total} mulheres foram vítimas de feminicídio no estado.
            </p>
            <p className="mt-4 text-sm text-tinta/65">
              A Lei 13.104/15, que criou a qualificadora de feminicídio no art. 121, § 2º, inciso VI do Código Penal, foi sancionada em 9 de março de 2015. Por isso Pernambuco só tem estatística de feminicídio a partir de 2016.
            </p>
          </div>
          <figure>
            <div className="flex h-72 items-end gap-2 md:gap-4" role="img" aria-label={`Gráfico de feminicídios por ano em Pernambuco: ${feminicidioPE.map((d) => `${d.ano}: ${d.casos}`).join("; ")}`}>
              {feminicidioPE.map((d) => (
                <div key={d.ano} className="flex flex-1 flex-col items-center justify-end gap-2">
                  <span className="font-display text-lg font-bold text-roxo">{d.casos}</span>
                  <div className="w-full rounded-t-xl bg-magenta" style={{ height: `${(d.casos / max) * 100}%` }} />
                  <span className="text-sm font-semibold text-tinta/70">{d.ano}</span>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-sm text-tinta/60">Fonte: Secretaria de Defesa Social de Pernambuco (SDS-PE).</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-lilas py-16 md:py-20">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold text-roxo md:text-4xl">Relatórios oficiais da SDS-PE</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {relatoriosSDS.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noopener" className="flex h-full flex-col rounded-3xl bg-white p-7 transition hover:ring-2 hover:ring-magenta">
                  <span className="text-sm font-semibold text-magenta">{r.periodo}</span>
                  <span className="mt-2 font-display text-xl font-bold leading-snug">{r.titulo}</span>
                  <span className="mt-auto pt-6 text-sm font-bold text-roxo">Abrir relatório em PDF</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-noite py-20 text-white md:py-24">
        <div className="container-site">
          <h2 className="font-display text-4xl font-extrabold md:text-5xl">No Brasil</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {dadosBrasil.map((d) => (
              <li key={d.texto} className="border-t-4 border-amarelo pt-5">
                <p className="font-display text-6xl font-black text-amarelo">{d.destaque}</p>
                <p className="mt-3 text-lg text-white/85">{d.texto}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 text-sm text-white/65">
            <p className="font-semibold text-white/80">Fontes</p>
            <ul className="mt-2 space-y-1">
              {fontesBrasil.map((f) => (
                <li key={f.href}>
                  <a href={f.href} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-amarelo">{f.nome}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

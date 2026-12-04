import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CabecalhoPagina } from "@/components/UI";
import { formatarData, noticias } from "@/data/noticias";
import { galeria } from "@/data/site";

export const metadata: Metadata = {
  title: "Notícias",
  description: "Notícias do mandato da Delegada Gleide Ângelo na Assembleia Legislativa de Pernambuco.",
};

export default function Noticias() {
  const [destaque, ...resto] = noticias;
  return (
    <>
      <CabecalhoPagina titulo="Notícias do mandato" texto="O trabalho da Delegada Gleide Ângelo na Assembleia Legislativa e nas comunidades de Pernambuco." />
      <section className="py-14 md:py-20">
        <div className="container-site">
          <Link href={`/noticias/${destaque.slug}`} className="group grid items-center gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-[2rem]">
              <Image src={destaque.capa} alt="" width={1200} height={800} priority className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div>
              <p className="font-semibold text-magenta">{formatarData(destaque.data)}</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight group-hover:text-roxo md:text-4xl">{destaque.titulo}</h2>
              <p className="mt-4 text-lg text-tinta/75">{destaque.resumo}</p>
            </div>
          </Link>

          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {resto.map((n) => (
              <li key={n.slug}>
                <Link href={`/noticias/${n.slug}`} className="group block">
                  <div className="overflow-hidden rounded-3xl bg-lilas">
                    <Image src={n.capa} alt="" width={800} height={560} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-magenta">{formatarData(n.data)}</p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-snug group-hover:text-roxo">{n.titulo}</h3>
                  <p className="mt-2 text-tinta/70">{n.resumo}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-lilas py-16 md:py-20">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold text-roxo md:text-4xl">Nas ruas e na Assembleia</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {galeria.map((g) => (
              <li key={g.src}>
                <Image src={g.src} alt={g.alt} width={900} height={600} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

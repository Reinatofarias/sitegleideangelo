import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatarData, noticias } from "@/data/noticias";

export function generateStaticParams() {
  return noticias.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) return {};
  return { title: n.titulo, description: n.resumo, openGraph: { images: [n.capa] } };
}

export default async function Noticia({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = noticias.find((x) => x.slug === slug);
  if (!n) notFound();
  const outras = noticias.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <article>
      <header className="bg-rosa">
        <div className="container-site max-w-4xl py-14 md:py-20">
          <Link href="/noticias" className="font-bold text-magenta underline-offset-4 hover:underline">Notícias</Link>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-roxo md:text-6xl">{n.titulo}</h1>
          <p className="mt-5 text-xl text-tinta/75">{n.resumo}</p>
          <p className="mt-6 text-sm font-semibold text-tinta/60">
            Publicado em <time dateTime={n.data}>{formatarData(n.data)}</time>
          </p>
        </div>
      </header>
      <div className="container-site max-w-4xl">
        <Image src={n.capa} alt="" width={1600} height={1000} priority className="-mt-4 w-full rounded-[2rem] object-cover md:max-h-[560px]" />
        <div className="prosa mx-auto max-w-[68ch] py-12 text-lg leading-relaxed text-tinta/85">
          {n.corpo.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {n.imprensa && <p className="!mt-10 border-t border-roxo/10 pt-6 text-sm text-tinta/60">{n.imprensa}</p>}
        </div>
      </div>
      <aside className="bg-lilas py-14">
        <div className="container-site">
          <h2 className="font-display text-2xl font-extrabold text-roxo">Leia também</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {outras.map((o) => (
              <li key={o.slug}>
                <Link href={`/noticias/${o.slug}`} className="block rounded-3xl bg-white p-6 transition hover:ring-2 hover:ring-magenta">
                  <p className="text-sm font-semibold text-magenta">{formatarData(o.data)}</p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug">{o.titulo}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </article>
  );
}

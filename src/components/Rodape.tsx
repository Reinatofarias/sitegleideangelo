import Image from "next/image";
import Link from "next/link";
import { apoios, nav, site } from "@/data/site";
import { IconeFacebook, IconeInstagram, IconeYouTube } from "./Icones";

export function Redes({ className = "" }: { className?: string }) {
  const itens = [
    { href: site.redes.instagram, label: "Instagram", Icone: IconeInstagram },
    { href: site.redes.facebook, label: "Facebook", Icone: IconeFacebook },
    { href: site.redes.youtube, label: "YouTube", Icone: IconeYouTube },
  ];
  return (
    <ul className={`flex gap-2 ${className}`}>
      {itens.map(({ href, label, Icone }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener"
            aria-label={`${label} da Delegada Gleide Ângelo`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-amarelo hover:text-noite"
          >
            <Icone />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Rodape() {
  return (
    <footer className="bg-noite text-white">
      <div className="border-b border-white/10 bg-white">
        <div className="container-site flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
          <p className="font-display text-lg font-bold text-roxo">Parceiros na rede de proteção</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {apoios.map((a) => (
              <li key={a.nome}>
                <Image src={a.src} alt={a.nome} width={160} height={80} className="h-12 w-auto object-contain md:h-14" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-site grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-extrabold leading-tight">
            Delegada <span className="text-amarelo">Gleide Ângelo</span>
          </p>
          <p className="mt-2 text-white/70">Deputada estadual de Pernambuco</p>
          <Redes className="mt-6" />
        </div>

        <nav aria-label="Rodapé">
          <p className="font-display text-lg font-bold">Navegue</p>
          <ul className="mt-4 space-y-2 text-white/80">
            {nav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:text-amarelo">{i.label}</Link>
              </li>
            ))}
            <li><Link href="/papo-de-mulher" className="hover:text-amarelo">Papo de Mulher</Link></li>
          </ul>
        </nav>

        <div>
          <p className="font-display text-lg font-bold">Gabinete</p>
          <address className="mt-4 not-italic leading-relaxed text-white/80">
            {site.endereco.local}
            <br />
            {site.endereco.rua}
            <br />
            {site.endereco.bairro}
          </address>
          <p className="mt-4 text-white/80">
            Imprensa: {site.imprensa.nome}, {site.imprensa.telefone}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Delegada Gleide Ângelo. Todos os direitos reservados.</p>
          <Link href="/privacidade" className="hover:text-white">Política de privacidade</Link>
        </div>
      </div>
    </footer>
  );
}

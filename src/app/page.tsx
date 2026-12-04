import Image from "next/image";
import Link from "next/link";
import { Arco, Sol } from "@/components/Formas";
import { IconeSeta, IconeWhatsApp } from "@/components/Icones";
import { AREAS } from "@/data/areas";
import { Botao } from "@/components/UI";
import leis from "@/data/leis.json";
import { formatarData, noticias } from "@/data/noticias";
import { naMidia, pautas, site, whatsappLink } from "@/data/site";

const corPauta = {
  magenta: "bg-magenta text-white",
  roxo: "bg-roxo text-white",
  teal: "bg-teal text-white",
  amarelo: "bg-amarelo text-noite",
} as const;

export default function Inicio() {
  const porArea = AREAS.map((a) => ({ ...a, total: leis.filter((l) => l.block === a.nome).length })).sort((a, b) => b.total - a.total);
  const maior = porArea[0].total;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-rosa">
        <div className="container-site grid items-center gap-8 pt-10 md:grid-cols-[1.05fr_1fr] md:gap-4 md:pt-0">
          <div className="relative z-10 py-4 md:py-24">
            <p className="font-display text-lg font-semibold text-roxo">Delegada da Polícia Civil e deputada estadual</p>
            <h1 className="mt-4 font-display text-[clamp(2.9rem,7.2vw,6.2rem)] font-black leading-[0.95] text-roxo">
              Lugar de mulher é onde ela quiser.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-tinta/80 md:text-xl">
              Gleide Ângelo chegou à Assembleia Legislativa de Pernambuco em 2018 com {site.votos} votos, a candidata mais votada da história do estado. Hoje o mandato soma {leis.length} leis em vigor pela proteção de mulheres, crianças, pessoas idosas e pessoas com deficiência.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href="/acolhimento">Preciso de ajuda</Botao>
              <Botao href="/mandato" variante="contorno">Ver as leis do mandato</Botao>
            </div>
          </div>

          <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[560px] self-end">
            <div className="hero-entrada absolute inset-x-[6%] bottom-0 top-[10%] rounded-t-full bg-magenta" />
            <Sol className="sol-gira absolute right-[2%] top-[2%] w-[34%]" />
            <div className="absolute left-0 top-[16%] h-[22%] w-[22%] bg-roxo [clip-path:polygon(0_0,100%_0,100%_100%,40%_70%)]" aria-hidden="true" />
            <Arco className="absolute -left-[4%] bottom-[6%] w-[30%]" />
            <Image
              src="/img/gleide-amarelo-recorte.png"
              alt="Delegada Gleide Ângelo sorrindo, de blusa amarela"
              width={1600}
              height={1685}
              priority
              sizes="(min-width: 768px) 560px, 100vw"
              className="hero-entrada relative z-10 h-full w-full object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      {/* COMO PODEMOS AJUDAR */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <h2 className="max-w-2xl font-display text-4xl font-extrabold text-tinta md:text-5xl">Como o mandato pode ajudar você</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-6">
            <Link href="/acolhimento" className="group relative overflow-hidden rounded-[2rem] bg-magenta p-8 text-white md:col-span-3 md:row-span-2 md:p-10">
              <Image src="/img/icone-rede-de-apoio.png" alt="" width={432} height={396} className="h-20 w-auto brightness-0 invert" />
              <h3 className="mt-8 font-display text-3xl font-extrabold md:text-4xl">Estou em situação de violência</h3>
              <p className="mt-3 max-w-md text-white/90">
                Saiba onde buscar ajuda em Pernambuco, peça apoio da equipe do mandato e conheça a rede de atendimento à mulher.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 font-bold">Buscar acolhimento <IconeSeta className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              <Sol className="absolute -bottom-16 -right-16 w-56 opacity-30" cor="#fff" />
            </Link>
            <Link href="/papo-de-mulher" className="group rounded-[2rem] bg-amarelo p-8 text-noite md:col-span-3">
              <h3 className="font-display text-2xl font-extrabold">Papo de Mulher</h3>
              <p className="mt-2 text-noite/80">Grupo de informação e acolhimento com psicólogas e assistentes sociais. Terapia em grupo e atendimento individual gratuitos.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold">Conhecer o grupo <IconeSeta /></span>
            </Link>
            <Link href="/dados" className="group rounded-[2rem] bg-lilas p-8 text-roxo md:col-span-2">
              <h3 className="font-display text-2xl font-extrabold">Dados da violência</h3>
              <p className="mt-2 text-tinta/75">Feminicídios e indicadores de Pernambuco e do Brasil.</p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold">Ver os dados <IconeSeta /></span>
            </Link>
            <Link href="/contato#sugestao" className="group rounded-[2rem] bg-teal p-8 text-white md:col-span-1 md:p-6">
              <h3 className="font-display text-2xl font-extrabold leading-tight">Sugerir uma lei</h3>
              <span className="mt-5 inline-flex items-center gap-2 font-bold">Enviar ideia <IconeSeta /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* MANDATO EM LEIS */}
      <section className="bg-noite py-20 text-white md:py-28">
        <div className="container-site grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="font-display text-[clamp(6rem,16vw,11rem)] font-black leading-none text-amarelo">{leis.length}</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">leis em vigor de autoria da Delegada</h2>
            <p className="mt-5 max-w-md text-lg text-white/75">
              Projetos que viraram direitos para a população pernambucana. Pesquise cada lei por tema, número ou palavra-chave.
            </p>
            <Botao href="/mandato" variante="amarelo" className="mt-8">Pesquisar as leis</Botao>
          </div>
          <ul className="space-y-4">
            {porArea.map((a) => (
              <li key={a.nome}>
                <Link href={`/mandato?area=${encodeURIComponent(a.nome)}`} className="group block">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold group-hover:text-amarelo">{a.nome}</span>
                    <span className="font-display text-2xl font-bold">{a.total}</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-white/10">
                    <div className={`h-3 rounded-full ${a.cor}`} style={{ width: `${Math.max(6, (a.total / maior) * 100)}%` }} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* QUEM É */}
      <section className="py-20 md:py-28">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <Image
              src="/img/gleide-circulo-amarelo.jpg"
              alt="Retrato da Delegada Gleide Ângelo sobre círculo amarelo"
              width={2000}
              height={2000}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-square w-full rounded-[2.5rem] object-cover"
            />
            <div className="absolute -bottom-6 -right-2 rounded-3xl bg-magenta px-6 py-5 text-white shadow-xl md:-right-8">
              <p className="font-display text-4xl font-black leading-none">{site.votos}</p>
              <p className="mt-1 text-sm font-semibold">votos em 2018, recorde em Pernambuco</p>
            </div>
          </div>
          <div>
            <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Quem é Gleide Ângelo</h2>
            <div className="prosa mt-6 text-lg text-tinta/80">
              <p>
                Recifense, Gleide Nascimento Ângelo é delegada da Polícia Civil de Pernambuco. Formada em Administração de Empresas pela Faculdade Esuda e em Direito pela Universidade Salgado de Oliveira, é pós-graduada em Gestão em Segurança Pública pela Facipe.
              </p>
              <p>
                Na Assembleia Legislativa, presidiu a Comissão de Defesa dos Direitos da Mulher e leva para o mandato a experiência de delegada no enfrentamento à violência contra a mulher.
              </p>
            </div>
            <h3 className="mt-10 font-display text-xl font-bold text-tinta">Pautas do mandato</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {pautas.map((p) => (
                <li key={p.titulo} className={`rounded-full px-4 py-2 text-sm font-bold ${corPauta[p.cor]}`}>{p.titulo}</li>
              ))}
            </ul>
            <Botao href="/quem-e" variante="contorno" className="mt-8">Conhecer a trajetória</Botao>
          </div>
        </div>
      </section>

      {/* PAPO DE MULHER */}
      <section className="relative overflow-hidden bg-amarelo py-20 md:py-28">
        <Arco className="absolute -right-24 -top-24 w-80 opacity-90" cor="#e90261" />
        <div className="container-site relative grid items-center gap-12 md:grid-cols-[1fr_auto]">
          <div className="max-w-xl">
            <h2 className="font-display text-5xl font-black text-noite md:text-7xl">Esse papo é só nosso.</h2>
            <p className="mt-6 text-lg text-noite/85">
              O grupo Papo de Mulher com Gleide Ângelo é um espaço de informação, fortalecimento e acolhimento. Tem psicólogas e assistentes sociais, terapia em grupo e atendimento individual, tudo gratuito.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href={whatsappLink("Olá! Quero entrar no grupo Papo de Mulher com Gleide Ângelo.")} evento="whatsapp_grupo">
                <IconeWhatsApp /> Entrar no grupo
              </Botao>
              <Botao href="/papo-de-mulher" variante="contorno">Assistir ao vídeo</Botao>
            </div>
          </div>
          <Link href="/papo-de-mulher" className="relative mx-auto block w-64 rotate-2 overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl transition hover:rotate-0 md:w-72">
            <Image src="/video/papo-de-mulher-poster.jpg" alt="Vídeo de boas-vindas do Papo de Mulher" width={270} height={480} className="w-full" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-magenta text-white shadow-lg">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </Link>
        </div>
      </section>

      {/* NOTÍCIAS */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-extrabold text-tinta md:text-5xl">Notícias do mandato</h2>
            <Link href="/noticias" className="font-bold text-magenta underline-offset-4 hover:underline">Todas as notícias</Link>
          </div>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {noticias.slice(0, 3).map((n) => (
              <li key={n.slug}>
                <Link href={`/noticias/${n.slug}`} className="group block">
                  <div className="overflow-hidden rounded-3xl bg-lilas">
                    <Image src={n.capa} alt="" width={800} height={560} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-magenta">{formatarData(n.data)}</p>
                  <h3 className="mt-1 font-display text-xl font-bold leading-snug group-hover:text-roxo">{n.titulo}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NA MÍDIA */}
      <section className="bg-lilas py-20 md:py-24">
        <div className="container-site">
          <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Virou notícia</h2>
          <p className="mt-3 max-w-xl text-tinta/75">A atuação da Delegada repercutida na imprensa pernambucana.</p>
        </div>
        <ul className="container-site mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {naMidia.map((m) => (
            <li key={m.src} className="w-64 shrink-0 snap-start md:w-72">
              <Image src={m.src} alt={m.alt} width={759} height={950} className="aspect-[4/5] w-full rounded-2xl object-cover shadow-md" />
            </li>
          ))}
        </ul>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-roxo px-8 py-14 text-white md:px-16 md:py-20">
            <Sol className="sol-gira absolute -right-10 -top-10 w-56 md:w-72" />
            <h2 className="relative max-w-2xl font-display text-4xl font-extrabold md:text-6xl">Fale com o gabinete da Delegada.</h2>
            <p className="relative mt-5 max-w-xl text-lg text-white/80">
              Sugestões, pedidos de apoio, convites e imprensa. A equipe responde pelo WhatsApp e pelo formulário de contato.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Botao href={whatsappLink("Olá! Vim pelo site e quero falar com o gabinete da Delegada Gleide Ângelo.")} variante="amarelo" evento="whatsapp_gabinete">
                <IconeWhatsApp /> Chamar no WhatsApp
              </Botao>
              <Botao href="/contato" variante="contorno-claro">Outras formas de contato</Botao>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

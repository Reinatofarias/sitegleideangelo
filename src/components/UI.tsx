import Link from "next/link";
import { whatsappLink } from "@/data/site";
import { IconeWhatsApp } from "./Icones";
import { Arco, Sol } from "./Formas";

type BotaoProps = {
  href: string;
  children: React.ReactNode;
  variante?: "magenta" | "amarelo" | "contorno" | "contorno-claro" | "teal";
  externo?: boolean;
  evento?: string;
  className?: string;
};

const estilos = {
  magenta: "bg-magenta text-white hover:bg-magenta-escuro",
  amarelo: "bg-amarelo text-noite hover:bg-white",
  teal: "bg-teal text-white hover:bg-teal-escuro",
  contorno: "ring-2 ring-inset ring-roxo/25 text-roxo hover:ring-roxo hover:bg-roxo hover:text-white",
  "contorno-claro": "ring-2 ring-inset ring-white/40 text-white hover:bg-white hover:text-noite",
};

export function Botao({ href, children, variante = "magenta", externo, evento, className = "" }: BotaoProps) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition ${estilos[variante]} ${className}`;
  if (externo || href.startsWith("http") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" data-evento={evento}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-evento={evento}>
      {children}
    </Link>
  );
}

export function CabecalhoPagina({
  titulo,
  texto,
  cor = "roxo",
  children,
}: {
  titulo: string;
  texto?: string;
  cor?: "roxo" | "magenta" | "teal";
  children?: React.ReactNode;
}) {
  const fundo = { roxo: "bg-roxo", magenta: "bg-magenta", teal: "bg-teal-escuro" }[cor];
  return (
    <section className={`relative overflow-hidden ${fundo} text-white`}>
      <Sol className="sol-gira absolute -right-20 -top-20 h-64 w-64 opacity-95 md:-right-10 md:h-96 md:w-96" />
      <Arco className="absolute -bottom-16 right-24 hidden h-40 w-40 md:block" cor={cor === "teal" ? "#e90261" : "#02a793"} />
      <div className="container-site relative py-16 md:py-24">
        <h1 className="max-w-3xl font-display text-5xl font-extrabold md:text-7xl">{titulo}</h1>
        {texto && <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">{texto}</p>}
        {children}
      </div>
    </section>
  );
}

export function BotaoWhatsFlutuante() {
  return (
    <a
      href={whatsappLink("Olá! Vim pelo site da Delegada Gleide Ângelo.")}
      target="_blank"
      rel="noopener"
      data-evento="whatsapp_flutuante"
      aria-label="Falar com a equipe pelo WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-15 w-15 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.7)] transition hover:scale-105"
    >
      <IconeWhatsApp className="h-8 w-8" />
    </a>
  );
}

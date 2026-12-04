"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, whatsappLink } from "@/data/site";
import { IconeWhatsApp } from "./Icones";

function saidaRapida() {
  // Troca a página atual (sem deixar no histórico) por um site neutro.
  window.location.replace("https://www.google.com/search?q=previs%C3%A3o+do+tempo");
}

export function FaixaAjuda() {
  return (
    <div className="bg-noite text-white text-sm">
      <div className="container-site flex items-center justify-between gap-3 py-2">
        <p className="leading-snug">
          Em perigo agora? Ligue <a href="tel:190" className="font-bold text-amarelo underline-offset-2 hover:underline">190</a>.
          <span className="hidden sm:inline"> Para orientação e denúncia, ligue <a href="tel:180" className="font-bold text-amarelo underline-offset-2 hover:underline">180</a>, a Central de Atendimento à Mulher.</span>
        </p>
        <button
          type="button"
          onClick={saidaRapida}
          className="shrink-0 rounded-full bg-white/10 px-3 py-1 font-semibold ring-1 ring-white/30 transition hover:bg-white hover:text-noite"
          title="Sai deste site imediatamente"
        >
          Saída rápida
        </button>
      </div>
    </div>
  );
}

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();
  useEffect(() => setAberto(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-roxo/10 bg-white/92 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-4 md:h-20">
        <Link href="/" aria-label="Página inicial — Delegada Gleide Ângelo" className="shrink-0">
          <Image src="/logos/logo-gleide-angelo.png" alt="Delegada Gleide Ângelo" width={1752} height={897} priority className="h-12 w-auto md:h-14" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const ativo = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={ativo ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-[15px] font-semibold transition ${
                      ativo ? "bg-rosa text-magenta" : "text-tinta hover:text-magenta"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Olá! Quero entrar no grupo Papo de Mulher com Gleide Ângelo.")}
            target="_blank"
            rel="noopener"
            data-evento="whatsapp_grupo"
            className="hidden items-center gap-2 rounded-full bg-magenta px-5 py-2.5 text-[15px] font-bold text-white transition hover:bg-magenta-escuro sm:inline-flex"
          >
            <IconeWhatsApp className="h-4 w-4" /> Entrar no grupo
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-rosa text-roxo lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              {aberto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </div>

      {aberto && (
        <nav id="menu-movel" aria-label="Menu" className="border-t border-roxo/10 bg-white lg:hidden">
          <ul className="container-site flex flex-col py-3">
            <li>
              <Link href="/" className="block py-3 font-display text-2xl font-bold">Início</Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-display text-2xl font-bold hover:text-magenta">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-2">
              <a
                href={whatsappLink("Olá! Quero entrar no grupo Papo de Mulher com Gleide Ângelo.")}
                target="_blank"
                rel="noopener"
                data-evento="whatsapp_grupo"
                className="flex items-center justify-center gap-2 rounded-full bg-magenta px-5 py-3.5 font-bold text-white"
              >
                <IconeWhatsApp /> Entrar no grupo Papo de Mulher
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

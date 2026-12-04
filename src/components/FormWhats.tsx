"use client";

import { useState } from "react";
import { whatsappLink } from "@/data/site";
import { IconeWhatsApp } from "./Icones";

type Campo = { nome: string; label: string; tipo?: "text" | "tel" | "textarea"; obrigatorio?: boolean; ajuda?: string };

// Monta a mensagem e abre o WhatsApp do gabinete; nada fica salvo no site.
export function FormWhats({ titulo, campos, abertura, evento, botao }: { titulo: string; campos: Campo[]; abertura: string; evento: string; botao: string }) {
  const [erro, setErro] = useState("");

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const faltando = campos.filter((c) => c.obrigatorio && !String(dados.get(c.nome) || "").trim());
    if (faltando.length) {
      setErro(`Preencha: ${faltando.map((c) => c.label.toLowerCase()).join(", ")}.`);
      return;
    }
    setErro("");
    const linhas = campos
      .map((c) => [c.label, String(dados.get(c.nome) || "").trim()] as const)
      .filter(([, v]) => v)
      .map(([l, v]) => `*${l}:* ${v}`);
    window.open(whatsappLink(`${abertura}\n\n${linhas.join("\n")}`), "_blank", "noopener");
  }

  return (
    <form onSubmit={enviar} noValidate className="rounded-[2rem] bg-white p-7 shadow-[0_20px_60px_-30px_rgba(94,1,113,.45)] md:p-9">
      <h3 className="font-display text-2xl font-extrabold text-roxo">{titulo}</h3>
      <div className="mt-6 space-y-5">
        {campos.map((c) => (
          <label key={c.nome} className="block">
            <span className="font-semibold">
              {c.label}
              {!c.obrigatorio && <span className="font-normal text-tinta/55"> (opcional)</span>}
            </span>
            {c.tipo === "textarea" ? (
              <textarea name={c.nome} rows={5} required={c.obrigatorio} className="mt-2 w-full rounded-2xl border-2 border-roxo/15 px-4 py-3 outline-none focus:border-magenta" />
            ) : (
              <input name={c.nome} type={c.tipo ?? "text"} required={c.obrigatorio} className="mt-2 w-full rounded-2xl border-2 border-roxo/15 px-4 py-3 outline-none focus:border-magenta" />
            )}
            {c.ajuda && <span className="mt-1 block text-sm text-tinta/60">{c.ajuda}</span>}
          </label>
        ))}
      </div>
      {erro && <p role="alert" className="mt-4 font-semibold text-magenta-escuro">{erro}</p>}
      <button type="submit" data-evento={evento} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-magenta px-6 py-4 font-bold text-white transition hover:bg-magenta-escuro">
        <IconeWhatsApp /> {botao}
      </button>
      <p className="mt-3 text-center text-sm text-tinta/60">A mensagem abre no WhatsApp para você revisar antes de enviar.</p>
    </form>
  );
}

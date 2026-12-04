"use client";

import { useMemo, useState } from "react";
import leis from "@/data/leis.json";
import { AREAS } from "@/data/areas";

type Lei = (typeof leis)[number];



function numeroLei(s: string) {
  const m = s.match(/(\d{2})\.(\d{3})/);
  return m ? Number(m[1] + m[2]) : 0;
}

function normalizar(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function LeisExplorer({ areaInicial = "" }: { areaInicial?: string }) {
  const [area, setArea] = useState<string>(areaInicial);
  const [busca, setBusca] = useState("");
  const [limite, setLimite] = useState(12);
  const [aberta, setAberta] = useState<string | null>(null);

  const contagem = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of leis) c[l.block] = (c[l.block] || 0) + 1;
    return c;
  }, []);

  const filtradas = useMemo(() => {
    const q = normalizar(busca.trim());
    return (leis as Lei[])
      .filter((l) => !area || l.block === area)
      .filter((l) => !q || normalizar(`${l.law} ${l.project} ${l.summary} ${l.ementa} ${l.categories.join(" ")}`).includes(q))
      .sort((a, b) => numeroLei(b.law) - numeroLei(a.law));
  }, [area, busca]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
        <button
          type="button"
          onClick={() => { setArea(""); setLimite(12); }}
          aria-pressed={!area}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${!area ? "bg-noite text-white" : "bg-lilas text-roxo hover:bg-roxo/15"}`}
        >
          Todas <span className="opacity-70">({leis.length})</span>
        </button>
        {AREAS.map((a) => (
          <button
            key={a.nome}
            type="button"
            onClick={() => { setArea(a.nome); setLimite(12); }}
            aria-pressed={area === a.nome}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
              area === a.nome ? "bg-noite text-white" : "bg-lilas text-roxo hover:bg-roxo/15"
            }`}
          >
            <span className={`h-2.5 w-2.5 rounded-full ${a.cor}`} aria-hidden="true" />
            {a.nome} <span className="opacity-70">({contagem[a.nome] ?? 0})</span>
          </button>
        ))}
      </div>

      <label className="mt-6 block">
        <span className="sr-only">Buscar lei</span>
        <input
          type="search"
          value={busca}
          onChange={(e) => { setBusca(e.target.value); setLimite(12); }}
          placeholder="Busque por número, tema ou palavra-chave (ex.: Maria da Penha, autismo, 18.306)"
          className="w-full rounded-2xl border-2 border-roxo/15 bg-white px-5 py-4 text-base outline-none transition placeholder:text-tinta/45 focus:border-magenta"
        />
      </label>

      <p className="mt-4 text-sm text-tinta/70" aria-live="polite">
        {filtradas.length === 0
          ? "Nenhuma lei encontrada. Tente outra palavra ou limpe o filtro de área."
          : `${filtradas.length} ${filtradas.length === 1 ? "lei encontrada" : "leis encontradas"}`}
      </p>

      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {filtradas.slice(0, limite).map((l) => {
          const id = l.project + l.law;
          const exp = aberta === id;
          return (
            <li key={id} className="flex flex-col rounded-3xl border border-roxo/10 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="rounded-full bg-rosa px-3 py-1 font-bold text-magenta">{l.law}</span>
                <span className="text-tinta/60">{l.project}</span>
              </div>
              <p className="mt-4 font-display text-xl font-bold leading-snug text-tinta">{l.summary}</p>
              {exp && <p className="mt-3 text-[15px] leading-relaxed text-tinta/75">{l.ementa}</p>}
              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                <ul className="flex flex-wrap gap-1.5">
                  {l.categories.map((c) => (
                    <li key={c} className="rounded-full bg-lilas px-2.5 py-1 text-xs font-semibold text-roxo-texto">{c}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setAberta(exp ? null : id)}
                  aria-expanded={exp}
                  className="text-sm font-bold text-magenta underline-offset-4 hover:underline"
                >
                  {exp ? "Fechar ementa" : "Ler ementa"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {filtradas.length > limite && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setLimite((n) => n + 12)}
            className="rounded-full bg-roxo px-7 py-3.5 font-bold text-white transition hover:bg-noite"
          >
            Mostrar mais leis ({filtradas.length - limite} restantes)
          </button>
        </div>
      )}
    </div>
  );
}

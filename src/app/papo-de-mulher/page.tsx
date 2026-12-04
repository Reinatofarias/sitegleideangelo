import type { Metadata } from "next";
import { Arco, Sol } from "@/components/Formas";
import { IconeWhatsApp } from "@/components/Icones";
import { Botao } from "@/components/UI";
import { whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Papo de Mulher com Gleide Ângelo",
  description: "Grupo de informação, fortalecimento e acolhimento, com psicólogas e assistentes sociais. Terapia em grupo e atendimento individual gratuitos.",
};

const oferece = [
  "Psicólogas e assistentes sociais para atender você",
  "Terapia em grupo",
  "Atendimento individual",
  "Informação sobre direitos e sobre a rede de proteção",
];

export default function PapoDeMulher() {
  return (
    <section className="relative overflow-hidden bg-amarelo">
      <Sol className="sol-gira absolute -left-20 -top-20 w-72 opacity-60" cor="#fff" />
      <Arco className="absolute -bottom-20 -right-20 w-96" cor="#e90261" />
      <div className="container-site relative grid items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <h1 className="font-display text-5xl font-black text-noite md:text-7xl">Papo de Mulher com Gleide Ângelo</h1>
          <p className="mt-6 max-w-xl text-xl text-noite/85">
            Seja bem-vinda! Nosso grupo é de informação, fortalecimento e acolhimento. E tudo é gratuito para você.
          </p>
          <ul className="mt-8 space-y-3">
            {oferece.map((o) => (
              <li key={o} className="flex items-start gap-3 text-lg font-semibold text-noite">
                <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-magenta" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-display text-3xl font-black text-magenta">Esse papo é só nosso!</p>
          <Botao href={whatsappLink("Olá! Quero entrar no grupo Papo de Mulher com Gleide Ângelo.")} className="mt-6" evento="whatsapp_grupo">
            <IconeWhatsApp /> Quero entrar no grupo
          </Botao>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <video
            controls
            playsInline
            preload="none"
            poster="/video/papo-de-mulher-poster.jpg"
            className="aspect-[9/16] w-full rounded-[2rem] border-8 border-white bg-noite shadow-2xl"
          >
            <source src="/video/papo-de-mulher.mp4" type="video/mp4" />
            Seu navegador não reproduz vídeos.
          </video>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { IconeTelefone, IconeWhatsApp } from "@/components/Icones";
import { Botao, CabecalhoPagina } from "@/components/UI";
import { tiposViolencia } from "@/data/dados";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Acolhimento à mulher",
  description: "Onde buscar ajuda em Pernambuco: telefones de emergência, apoio à vítima de violência e a rede de atendimento à mulher.",
};

const telefones = [
  { numero: "190", nome: "Polícia Militar", quando: "Em perigo agora. Atende 24 horas.", cor: "bg-magenta text-white" },
  { numero: "180", nome: "Central de Atendimento à Mulher", quando: "Orientação e denúncia, de forma anônima. Atende 24 horas, todos os dias.", cor: "bg-amarelo text-noite" },
  { numero: "100", nome: "Disque Direitos Humanos", quando: "Violência contra crianças, adolescentes, pessoas idosas e pessoas com deficiência.", cor: "bg-teal text-white" },
];

export default function Acolhimento() {
  return (
    <>
      <CabecalhoPagina
        cor="magenta"
        titulo="Você não está sozinha."
        texto="Se você vive uma situação de violência, existe uma rede pronta para acolher. Aqui estão os caminhos para pedir ajuda com segurança."
      />

      <section className="py-14 md:py-20">
        <div className="container-site">
          <h2 className="font-display text-3xl font-extrabold text-roxo md:text-4xl">Ligue a qualquer hora</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {telefones.map((t) => (
              <li key={t.numero}>
                <a href={`tel:${t.numero}`} className={`flex h-full flex-col rounded-[2rem] p-8 transition hover:-translate-y-1 ${t.cor}`}>
                  <span className="flex items-center gap-3">
                    <IconeTelefone className="h-7 w-7" />
                    <span className="font-display text-6xl font-black leading-none">{t.numero}</span>
                  </span>
                  <span className="mt-5 font-display text-xl font-bold">{t.nome}</span>
                  <span className="mt-1 opacity-85">{t.quando}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-tinta/65">
            Precisa sair deste site rápido? Use o botão “Saída rápida” no topo da página.
          </p>
        </div>
      </section>

      <section id="apoio" className="bg-lilas py-20 md:py-24">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Peça apoio à equipe do mandato</h2>
            <p className="mt-5 text-lg text-tinta/80">
              Preencha o formulário de apoio à vítima de violência. A equipe da Delegada Gleide Ângelo entra em contato para orientar e encaminhar você ao serviço certo da sua cidade.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href={site.formularioApoio} evento="formulario_apoio">Preencher o formulário de apoio</Botao>
              <Botao href={whatsappLink("Olá, preciso de orientação sobre a rede de apoio à mulher.")} variante="contorno" evento="whatsapp_apoio">
                <IconeWhatsApp /> Falar pelo WhatsApp
              </Botao>
            </div>
          </div>
          <Image src="/img/evento-plenaria-mulheres.jpg" alt="Mulheres reunidas em evento com a Delegada Gleide Ângelo" width={1000} height={666} className="w-full rounded-[2rem] object-cover" />
        </div>
      </section>

      <section id="rede" className="py-20 md:py-24">
        <div className="container-site grid gap-12 md:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-4xl font-extrabold text-roxo md:text-5xl">Rede de atendimento em Pernambuco</h2>
            <p className="mt-5 text-lg text-tinta/80">
              Os municípios pernambucanos contam com organismos de políticas para mulheres, centros de referência e delegacias especializadas. Fale com a equipe do mandato para saber qual serviço atende a sua cidade, com endereço, telefone e horário.
            </p>
            <Botao href={whatsappLink("Olá! Quero saber qual serviço da rede de atendimento à mulher atende a minha cidade: ")} variante="teal" className="mt-8" evento="whatsapp_rede">
              Descobrir o serviço da minha cidade
            </Botao>
          </div>
          <div className="rounded-[2rem] bg-noite p-8 text-white md:p-10">
            <h3 className="font-display text-2xl font-bold">Reconheça os sinais</h3>
            <p className="mt-3 text-white/80">{tiposViolencia.texto}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Física", "Psicológica", "Sexual", "Patrimonial", "Moral"].map((t) => (
                <li key={t} className="rounded-full bg-white/10 px-4 py-2 font-semibold">{t}</li>
              ))}
            </ul>
            <a href={tiposViolencia.href} target="_blank" rel="noopener" className="mt-6 inline-block font-bold text-amarelo underline-offset-4 hover:underline">
              Entenda cada tipo no Instituto Maria da Penha
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

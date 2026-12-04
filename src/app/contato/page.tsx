import type { Metadata } from "next";
import Image from "next/image";
import { FormWhats } from "@/components/FormWhats";
import { Redes } from "@/components/Rodape";
import { CabecalhoPagina } from "@/components/UI";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com o gabinete da Delegada Gleide Ângelo na Assembleia Legislativa de Pernambuco ou envie sua sugestão de projeto de lei.",
};

export default function Contato() {
  return (
    <>
      <CabecalhoPagina cor="teal" titulo="Fale com o gabinete" texto="Pedidos, convites, imprensa ou uma ideia de lei para Pernambuco. A equipe da Delegada responde pelo WhatsApp." />

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Image src="/img/gleide-roxo-sentada.jpg" alt="Delegada Gleide Ângelo" width={1333} height={2000} className="aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
            <div className="mt-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-roxo">Gabinete</h2>
                <address className="mt-2 not-italic text-tinta/80">
                  {site.endereco.local}<br />{site.endereco.rua}<br />{site.endereco.bairro}
                </address>
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-roxo">WhatsApp</h2>
                <p className="mt-2 text-tinta/80">{site.whatsappLabel}</p>
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-roxo">Imprensa</h2>
                <p className="mt-2 text-tinta/80">{site.imprensa.nome}, {site.imprensa.telefone}</p>
              </div>
              <div className="inline-block rounded-full bg-noite p-2">
                <Redes />
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <FormWhats
              titulo="Envie uma mensagem"
              abertura="Olá! Vim pelo site da Delegada Gleide Ângelo."
              evento="whatsapp_contato"
              botao="Enviar pelo WhatsApp"
              campos={[
                { nome: "nome", label: "Nome", obrigatorio: true },
                { nome: "cidade", label: "Cidade" },
                { nome: "assunto", label: "Assunto", ajuda: "Ex.: convite, imprensa, pedido de apoio" },
                { nome: "mensagem", label: "Mensagem", tipo: "textarea", obrigatorio: true },
              ]}
            />
            <div id="sugestao" className="scroll-mt-28 rounded-[2.2rem] bg-amarelo p-3">
              <FormWhats
                titulo="Sugira um projeto de lei"
                abertura="Olá! Tenho uma sugestão de projeto de lei para a Delegada Gleide Ângelo."
                evento="whatsapp_sugestao_lei"
                botao="Enviar sugestão"
                campos={[
                  { nome: "nome", label: "Nome", obrigatorio: true },
                  { nome: "cidade", label: "Cidade" },
                  { nome: "ideia", label: "Qual problema a lei resolveria?", tipo: "textarea", obrigatorio: true },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

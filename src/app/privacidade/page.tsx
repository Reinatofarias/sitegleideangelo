import type { Metadata } from "next";
import { CabecalhoPagina } from "@/components/UI";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function Privacidade() {
  return (
    <>
      <CabecalhoPagina titulo="Política de privacidade" />
      <section className="py-14 md:py-20">
        <div className="container-site prosa max-w-[70ch] text-lg text-tinta/85">
          <p>Este site não armazena os dados digitados nos formulários. Ao enviar uma mensagem, o texto é aberto no seu WhatsApp, e você decide se quer enviá-lo ao gabinete.</p>
          <p>O formulário de apoio à vítima de violência é hospedado pelo Google Forms e segue a política de privacidade do Google. As informações enviadas são usadas apenas pela equipe do mandato para orientar e encaminhar o atendimento.</p>
          <p>Podemos usar ferramentas de medição de audiência, como o Google Analytics e o pixel da Meta, para entender quantas pessoas visitam o site e quais páginas são mais acessadas. Essas ferramentas não identificam você pelo nome.</p>
          <p>Para pedir a exclusão de qualquer informação enviada ao gabinete, fale com a equipe pelo WhatsApp informado na página de contato.</p>
        </div>
      </section>
    </>
  );
}

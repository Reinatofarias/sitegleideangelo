import { Botao } from "@/components/UI";

export default function NaoEncontrada() {
  return (
    <section className="container-site py-24 text-center">
      <h1 className="font-display text-5xl font-black text-roxo">Página não encontrada</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-tinta/75">O endereço pode ter mudado com o novo site. Volte para o início ou procure ajuda direto no acolhimento.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Botao href="/">Ir para o início</Botao>
        <Botao href="/acolhimento" variante="contorno">Acolhimento</Botao>
      </div>
    </section>
  );
}

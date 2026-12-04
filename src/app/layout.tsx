import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cabecalho, FaixaAjuda } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { Rastreamento } from "@/components/Rastreamento";
import { BotaoWhatsFlutuante } from "@/components/UI";
import { site } from "@/data/site";
import "./globals.css";

const outfit = localFont({ src: "../fonts/outfit.woff2", variable: "--font-outfit", weight: "100 900", display: "swap" });
const source = localFont({
  src: [
    { path: "../fonts/source-sans-3.woff2", style: "normal", weight: "200 900" },
    { path: "../fonts/source-sans-3-italic.woff2", style: "italic", weight: "200 900" },
  ],
  variable: "--font-source",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Delegada Gleide Ângelo | Deputada Estadual de Pernambuco",
    template: "%s | Delegada Gleide Ângelo",
  },
  description:
    "Site oficial da Delegada Gleide Ângelo, deputada estadual mais votada da história de Pernambuco. Leis, acolhimento a mulheres em situação de violência, dados e notícias do mandato.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Delegada Gleide Ângelo",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Delegada Gleide Ângelo" }],
  },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = { themeColor: "#5e0171" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${source.variable}`}>
      <body className="min-h-dvh text-[17px] leading-relaxed">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-amarelo focus:px-4 focus:py-2 focus:font-bold">
          Pular para o conteúdo
        </a>
        <FaixaAjuda />
        <Cabecalho />
        <main id="conteudo">{children}</main>
        <Rodape />
        <BotaoWhatsFlutuante />
        <Rastreamento />
      </body>
    </html>
  );
}

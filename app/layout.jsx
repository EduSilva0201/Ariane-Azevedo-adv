
import "./style.css";
import "./hero.css";
import "./accessibility.css";
import Accessibility from "./accessibility";
import escritorio from "../lib/escritorio.json";
import { allowIndexing, sharingImage, siteUrl } from "./deployment.mjs";

const title = "Ariane Pastana Advocacia e Consultoria Jurídica";
const description = "Ariane Pastana, advogada OAB/GO 75.192. Orientação previdenciária, familiar, consumerista, criminal e militar. Atendimento on-line em todo o Brasil.";

export const metadata = {
  title,
  description,
  icons: "/monograma.svg",
  metadataBase: siteUrl,
  robots: { index: allowIndexing, follow: allowIndexing },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title,
    description,
    ...(siteUrl ? { images: [{ url: sharingImage, width: 1440, height: 960, alt: "Ariane Pastana sentada com um livro, em um ambiente azul-marinho" }] } : {}),
  },
};

export const viewport = { themeColor: "#0d192b", viewportFit: "cover" };

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(escritorio) }} />
      </head>
      <body>{children}<Accessibility /></body>
    </html>
  );
}

import "./style.css";
import "./hero.css";
import escritorio from "../lib/escritorio.json";
export const metadata = {title: "Ariane Pastana Advocacia e Consultoria Jurídica | Goiânia e Brasília", icons: "/monograma.svg"};
export default function Layout({ children }) {
  return <html lang="pt-BR"><head>
<meta name="description" content="Ariane Pastana, advogada OAB/GO 75.192. Advocacia e consultoria jurídica em Goiânia, Brasília e online. INSS, BPC/LOAS, fraudes bancárias, família e defesa criminal." />
  <meta name="theme-color" content="#0b192f" />
  <meta property="og:title" content="Ariane Pastana Advocacia e Consultoria Jurídica" />
  <meta property="og:description" content="Advocacia contenciosa, consultoria jurídica e direitos fundamentais. Atendimento em Goiânia, Brasília e online." />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  
<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(escritorio)}} />
</head><body>{children}</body></html>;
}

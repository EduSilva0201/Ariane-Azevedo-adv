import Link from "next/link";
import { defenseArticles } from "../../lib/defense-articles.mjs";

export const metadata = {
  title: "Artigos jurídicos | Ariane Pastana",
};

export default function Articles() {
  return (
    <main className="shell section-space defense-articles">
      <Link href="/#artigos">Voltar à página inicial</Link>
      <h1>Artigos jurídicos</h1>
      {defenseArticles.map(({ id, title, summary, byline, sections }) => (
        <article key={id} id={id}>
          <h2>{title}</h2>
          <p><strong>{summary}</strong></p>
          <p>{byline}</p>
          {sections.map(({ heading, text, items, orderedItems }) => {
            if (heading) return <h3 key={heading}>{heading}</h3>;
            if (items) return <ul key={items[0]}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
            if (orderedItems) return <ol key={orderedItems[0]}>{orderedItems.map((item) => <li key={item}>{item}</li>)}</ol>;
            return <p className="article-paragraph" key={text}>{text}</p>;
          })}
        </article>
      ))}
    </main>
  );
}

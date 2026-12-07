import Link from "next/link";
import { connection } from "next/server";
import { adminEnabled, getPublishedContent } from "../../lib/site-content.mjs";

export const metadata = {
  title: "Artigos jurídicos | Ariane Pastana",
};

export default async function Articles() {
  if (adminEnabled) await connection();
  const { articles } = (await getPublishedContent()).content;
  return (
    <main className="shell section-space defense-articles">
      <Link href="/#artigos">Voltar à página inicial</Link>
      <h1>Artigos jurídicos</h1>
      {articles.map(({ id, title, summary, byline, sections }) => (
        <article key={id} id={id}>
          <h2>{title}</h2>
          <p><strong>{summary}</strong></p>
          <p>{byline}</p>
          {sections.map(({ heading, text, items, orderedItems }, index) => {
            if (heading) return <h3 key={index}>{heading}</h3>;
            if (items) return <ul key={index}>{items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>;
            if (orderedItems) return <ol key={index}>{orderedItems.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ol>;
            return <p className="article-paragraph" key={index}>{text}</p>;
          })}
        </article>
      ))}
    </main>
  );
}

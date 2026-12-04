import Link from "next/link";
import { defenseArticles, fictionNotice } from "../../lib/defense-articles.mjs";

export const metadata = {
  title: "Artigos jurídicos | Ariane Pastana",
  robots: { index: false },
};

export default function Articles() {
  return (
    <main className="shell section-space defense-articles">
      <Link href="/#artigos">Voltar à página inicial</Link>
      <h1>Artigos jurídicos</h1>
      {defenseArticles.map(({ id, title, summary, byline, fictional, sections, paragraphs }) => (
        <article key={id} id={id}>
          <h2>{title}</h2>
          {fictional && <p>{fictionNotice}</p>}
          {byline && <><p><strong>{summary}</strong></p><p>{byline}</p></>}
          {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {sections?.map(({ heading, text, items, orderedItems }) => {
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

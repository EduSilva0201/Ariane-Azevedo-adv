import WhatsAppAnchor from "./whatsapp-anchor";
import { connection } from "next/server";
import { adminEnabled, getPublishedContent } from "../lib/site-content.mjs";
import Faq from "./faq";
import { whatsappLink } from "../lib/contact.mjs";
import Navigation from "./navigation";
import Hero from "./hero";
import Script from "next/script";
import Link from "next/link";
import { defenseArticles } from "../lib/defense-articles.mjs";

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.19.3-.76.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 2a9.9 9.9 0 0 0-8.57 14.86L2.08 22l5.27-1.38A9.9 9.9 0 1 0 12.05 2zm0 18.14a8.22 8.22 0 0 1-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.25 8.25 0 1 1 6.99 3.87z" />
    </svg>
  );
}

export default async function Home() {
  if (adminEnabled) await connection();
  const { text, images, faq } = (await getPublishedContent()).content;
  return (
    <>
<div className="site-scroll">
<Navigation />
<main id="principal" tabIndex={-1}>
<Hero content={text} image={images.hero} />
    <section className="shell section-space help-section" id="como-posso-ajudar" aria-labelledby="ajuda-titulo">
      <h2 id="ajuda-titulo">{text["como-posso-ajudar"]["title"]} {" "}<em>{text["como-posso-ajudar"]["emphasis"]}</em></h2>
      <div className="help-grid">
          <a className="help-card" href="#beneficio-negado"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></svg><small>{text["como-posso-ajudar"]["category1"]}</small><span>{text["como-posso-ajudar"]["situation1"]}</span></a>
          <a className="help-card" href="#bpc"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="6" r="2"/><path d="M5 10h14m-7 0v5m0 0-4 6m4-6 4 6"/></svg><small>{text["como-posso-ajudar"]["category2"]}</small><span>{text["como-posso-ajudar"]["situation2"]}</span></a>
          <a className="help-card" href="#salario-maternidade"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></svg><small>{text["como-posso-ajudar"]["category3"]}</small><span>{text["como-posso-ajudar"]["situation3"]}</span></a>
          <a className="help-card" href="#consumidor"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/></svg><small>{text["como-posso-ajudar"]["category4"]}</small><span>{text["como-posso-ajudar"]["situation4"]}</span></a>
          <a className="help-card" href="#familia"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 6a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/></svg><small>{text["como-posso-ajudar"]["category5"]}</small><span>{text["como-posso-ajudar"]["situation5"]}</span></a>
          <a className="help-card" href="#criminal"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 5 4 8 7 10 3-2 7-5 7-10V6z"/></svg><small>{text["como-posso-ajudar"]["category6"]}</small><span>{text["como-posso-ajudar"]["situation6"]}</span></a>
      </div>
      <details className="more-situations">
        <summary>Ver outras situações</summary>
        <div className="help-grid">
          <a className="help-card" href="#auxilio-acidente"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></svg><small>{text["como-posso-ajudar"]["category7"]}</small><span>{text["como-posso-ajudar"]["situation7"]}</span></a>
          <a className="help-card" href="#civil"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10m-9 10v-5h4v5"/></svg><small>{text["como-posso-ajudar"]["category8"]}</small><span>{text["como-posso-ajudar"]["situation8"]}</span></a>
          <a className="help-card" href="#consultoria"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8 9h8m-8 4h5"/></svg><small>{text["como-posso-ajudar"]["category10"]}</small><span>{text["como-posso-ajudar"]["situation10"]}</span></a>
        </div>
      </details>
    </section>
    <section className="shell section-space" id="atuacao" aria-labelledby="atuacao-titulo">
      <h2 id="atuacao-titulo">{text["atuacao"]["title"]} {" "}<em>{text["atuacao"]["emphasis"]}</em></h2>
      <div className="area-grid">
        <article className="area-card" id="previdenciario">
          <h3>{text["area-previdenciario"]["h3-1"]}</h3>
          <p>{text["area-previdenciario"]["p-1"]}</p>
          <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
            <ul><li id="bpc" tabIndex={-1}>{text["area-previdenciario"]["li-1"]}</li><li id="salario-maternidade" tabIndex={-1}>{text["area-previdenciario"]["li-2"]}</li><li>{text["area-previdenciario"]["li-3"]}</li><li id="auxilio-acidente" tabIndex={-1}>{text["area-previdenciario"]["li-4"]}</li><li>{text["area-previdenciario"]["li-5"]}</li><li id="beneficio-negado" tabIndex={-1}>{text["area-previdenciario"]["li-6"]}</li><li>{text["area-previdenciario"]["li-7"]}</li></ul>
            <p>{text["area-previdenciario"]["p-2"]}</p>
            <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
          </details>
          <WhatsAppAnchor className="area-contact" href={whatsappLink("Olá! Gostaria de informações sobre atendimento jurídico na área de previdenciário e assistencial.")}>Informações sobre esta área</WhatsAppAnchor>
        </article>
        <article className="area-card" id="consumidor">
          <h3>{text["area-consumidor"]["h3-1"]}</h3>
          <p>{text["area-consumidor"]["p-1"]}</p>
          <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
            <ul><li>{text["area-consumidor"]["li-1"]}</li><li>{text["area-consumidor"]["li-2"]}</li><li>{text["area-consumidor"]["li-3"]}</li><li>{text["area-consumidor"]["li-4"]}</li><li>{text["area-consumidor"]["li-5"]}</li><li>{text["area-consumidor"]["li-6"]}</li><li>{text["area-consumidor"]["li-7"]}</li></ul>
            <p>{text["area-consumidor"]["p-2"]}</p>
            <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
          </details>
          <WhatsAppAnchor className="area-contact" href={whatsappLink("Olá! Gostaria de informações sobre atendimento jurídico na área de consumidor e fraudes bancárias.")}>Informações sobre esta área</WhatsAppAnchor>
        </article>
        <article className="area-card" id="familia">
          <h3>{text["area-familia"]["h3-1"]}</h3>
          <p>{text["area-familia"]["p-1"]}</p>
          <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
            <ul><li>{text["area-familia"]["li-1"]}</li><li>{text["area-familia"]["li-2"]}</li><li>{text["area-familia"]["li-3"]}</li><li>{text["area-familia"]["li-4"]}</li><li>{text["area-familia"]["li-5"]}</li><li>{text["area-familia"]["li-6"]}</li></ul>
            <p>{text["area-familia"]["p-2"]}</p>
            <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
          </details>
          <WhatsAppAnchor className="area-contact" href={whatsappLink("Olá! Gostaria de informações sobre atendimento jurídico na área de família.")}>Informações sobre esta área</WhatsAppAnchor>
        </article>
        <article className="area-card" id="criminal">
          <h3>{text["area-criminal"]["h3-1"]}</h3>
          <p>{text["area-criminal"]["p-1"]}</p>
          <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
            <h4>{text["area-criminal"]["h4-1"]}</h4>
            <ul><li>{text["area-criminal"]["li-1"]}</li><li>{text["area-criminal"]["li-2"]}</li><li>{text["area-criminal"]["li-3"]}</li><li>{text["area-criminal"]["li-4"]}</li></ul>
            <h4>{text["area-criminal"]["h4-3"]}</h4>
            <ul><li>{text["area-criminal"]["li-6"]}</li><li>{text["area-criminal"]["li-7"]}</li></ul>
            <p>{text["area-criminal"]["p-2"]}</p>
            <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
          </details>
          <WhatsAppAnchor className="area-contact" href={whatsappLink("Olá! Gostaria de informações sobre Direito Criminal e Execução Penal.")}>Informações sobre esta área</WhatsAppAnchor>
        </article>
        <article className="area-card" id="militar">
          <h3>{text["area-militar"]["h3-1"]}</h3>
          <p>{text["area-militar"]["p-1"]}</p>
          <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
            <ul>
              <li>{text["area-militar"]["li-1"]}</li>
              <li>{text["area-militar"]["li-2"]}</li>
              <li>{text["area-militar"]["li-3"]}</li>
            </ul>
            <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
          </details>
          <WhatsAppAnchor className="area-contact" href={whatsappLink("Olá! Gostaria de informações sobre Direito Penal Militar e Defesa de Militares.")}>Informações sobre esta área</WhatsAppAnchor>
        </article>
        <article className="area-card" id="civil">
          <h3>{text["area-civil"]["h3-1"]}</h3>
          <p>{text["area-civil"]["p-1"]}</p>
          <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
            <ul><li>{text["area-civil"]["li-1"]}</li><li>{text["area-civil"]["li-2"]}</li><li>{text["area-civil"]["li-3"]}</li><li>{text["area-civil"]["li-4"]}</li><li>{text["area-civil"]["li-5"]}</li><li>{text["area-civil"]["li-6"]}</li></ul>
            <p>{text["area-civil"]["p-2"]}</p>
            <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
          </details>
          <WhatsAppAnchor className="area-contact" href={whatsappLink("Olá! Gostaria de informações sobre atendimento jurídico na área de civil e patrimonial.")}>Informações sobre esta área</WhatsAppAnchor>
        </article>
      </div>
    </section>
    <section className="about" id="sobre" aria-labelledby="sobre-titulo">
      <div className="shell section-space about-content">
        <div className="profile-copy">
          <h2 id="sobre-titulo">{text["sobre"]["title"]} {" "}<em>{text["sobre"]["emphasis"]}</em></h2>
          <p>{text["sobre"]["text1"]}</p>
          <ul className="profile-credentials">
            <li>{text["sobre"]["text2"]}</li>
            <li>{text["sobre"]["text3"]}</li>
          </ul>
        </div>
        <figure className="editorial-photo camara-photo">
          <img src={images.sobre.src} srcSet={images.sobre.srcSet} sizes="(max-width: 760px) min(calc(100vw - 2rem), 24rem), (min-width: 70rem) clamp(26rem, 28vw, 30rem), min(calc(44vw - 3.5rem), 29rem)" alt={images.sobre.alt} width={images.sobre.width || 800} height={images.sobre.height || 1066} loading="lazy" decoding="async" />
          <figcaption>{text["sobre"]["caption"]}</figcaption>
        </figure>
      </div>
    </section>
    <section className="shell section-space" id="artigos" aria-labelledby="artigos-titulo">
      <h2 id="artigos-titulo">Artigos jurídicos</h2>
      <div className="area-grid defense-cards">
        {defenseArticles.map(({ id, title, summary, cover = id }) => (
          <article className="area-card" key={id}>
            <img src={`/artigos/${cover}.webp`} alt="" width="960" height="540" loading="lazy" decoding="async" />
            <h3>{title}</h3>
            <p>{summary}</p>
            <Link className="area-contact" href={`/artigos#${id}`} aria-label={`Ler artigo sobre ${title.toLowerCase()}`}>Ler artigo</Link>
          </article>
        ))}
      </div>
    </section>
    <section className="practice-section" id="tribunais" aria-labelledby="tribunais-titulo">
      <div className="shell section-space">
      <h2 id="tribunais-titulo">{text["tribunais"]["field1"]}</h2>
      <div className="institution-grid">
        <article><h3>{text["tribunais"]["field2"]}</h3><p>{text["tribunais"]["field3"]}</p><details><summary>Ver detalhes</summary><p>{text["tribunais"]["field4"]}</p></details></article>
        <article><h3>{text["tribunais"]["field5"]}</h3><p>{text["tribunais"]["field6"]}</p><details><summary>Ver detalhes</summary><p>{text["tribunais"]["field7"]}</p></details></article>
        <article><h3>{text["tribunais"]["field8"]}</h3><p>{text["tribunais"]["field9"]}</p><details><summary>Ver detalhes</summary><p>{text["tribunais"]["field10"]}</p><p>{text["tribunais"]["field11"]}</p></details></article>
        <article><h3>{text["tribunais"]["field12"]}</h3><p>{text["tribunais"]["field13"]}</p><details><summary>Ver detalhes</summary><p>{text["tribunais"]["field14"]}</p></details></article>
      </div>
      </div>
    </section>
    <section className="shell editorial photo-editorial" id="consultoria" aria-labelledby="consultoria-titulo">
      <figure className="editorial-photo consultoria-photo"><img src={images.consultoria.src} srcSet={images.consultoria.srcSet} sizes="(max-width: 760px) min(calc(100vw - 2rem), 24rem), (min-width: 70rem) clamp(26rem, 28vw, 30rem), min(calc(44vw - 3.5rem), 29rem)" alt={images.consultoria.alt} width={images.consultoria.width || 800} height={images.consultoria.height || 1000} loading="lazy" decoding="async" /></figure>
      <div>
        <h2 id="consultoria-titulo">{text["consultoria"]["title"]} {" "}<em>{text["consultoria"]["emphasis"]}</em></h2>
        <ul className="detail-list">
          <li>{text["consultoria"]["text1"]}</li>
          <li>{text["consultoria"]["text2"]}</li>
          <li>{text["consultoria"]["text3"]}</li>
          <li>{text["consultoria"]["text4"]}</li>
        </ul>
        <details name="servicos"><summary>Ver serviços <span aria-hidden="true"></span></summary>
          <ul><li>{text["consultoria"]["text5"]}</li><li>{text["consultoria"]["text6"]}</li><li>{text["consultoria"]["text7"]}</li><li>{text["consultoria"]["text8"]}</li></ul>
          <a className="back-to-situations" href="#como-posso-ajudar">Voltar às situações</a>
        </details>
        <WhatsAppAnchor className="area-contact on-paper" href={whatsappLink("Olá! Gostaria de informações sobre atendimento em consultoria jurídica.")}>Informações sobre esta área</WhatsAppAnchor>
      </div>
    </section>
    <section className="about" id="atendimento" aria-labelledby="atendimento-titulo">
      <div className="shell editorial photo-editorial attendance">
        <div>
          <h2 id="atendimento-titulo">{text["atendimento"]["title"]} {" "}<em>{text["atendimento"]["emphasis"]}</em></h2>
          <ol className="steps">
            <li><strong>{text["atendimento"]["step1"]}</strong><p>{text["atendimento"]["stepText1"]}</p></li>
            <li><strong>{text["atendimento"]["step2"]}</strong><p>{text["atendimento"]["stepText2"]}</p></li>
            <li><strong>{text["atendimento"]["step3"]}</strong><p>{text["atendimento"]["stepText3"]}</p></li>
          </ol>
          <p>{text["atendimento"]["text4"]}</p>
          <WhatsAppAnchor className="button on-paper" href={whatsappLink()}>Informações sobre atendimento</WhatsAppAnchor>
        </div>
        <figure className="editorial-photo atendimento-photo"><img src={images.atendimento.src} srcSet={images.atendimento.srcSet} sizes="(max-width: 760px) min(calc(100vw - 2rem), 24rem), (min-width: 70rem) clamp(26rem, 28vw, 30rem), min(calc(44vw - 3.5rem), 29rem)" alt={images.atendimento.alt} width={images.atendimento.width || 720} height={images.atendimento.height || 941} loading="lazy" decoding="async" /></figure>
      </div>
    </section>
    <section className="shell section-space" id="perguntas" aria-labelledby="perguntas-titulo">
      <h2 id="perguntas-titulo">{text["perguntas"]["title"]}</h2>
      <Faq groups={faq} />
    </section>
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <div className="shell contact-inner">
        <div>
          <p className="eyebrow"><span></span> Contato</p>
          <h2 id="contato-titulo">{text["contato"]["title"]} {" "}<em>{text["contato"]["emphasis"]}</em></h2>
          <p className="locations">{text["contato"]["location"]}</p>
        </div>
        <div className="contact-links">
          <WhatsAppAnchor href={whatsappLink()} aria-label="WhatsApp profissional" title="WhatsApp profissional">
            <WhatsAppIcon />
          </WhatsAppAnchor>
          <a href={"https://www.instagram.com/arianepastana.adv?knvt=MWc1MDNzNTVqbjJwZg%3D%3D&utm_source=qr"} aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="mailto:arianeazevedo456@gmail.com" aria-label="Enviar e-mail para Ariane Pastana" title="E-mail">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
          <a href="https://youtube.com/@ariane_pastana_advogada?si=mi-RBpju4I2H3aYB" aria-label="YouTube" title="YouTube">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
              <path fillRule="evenodd" d="M6 4.5h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4Zm4 4v7l6-3.5-6-3.5Z" />
            </svg>
          </a>
          <a href="https://www.facebook.com/share/19ZjHMaHPj/?mibextid=wwXIfr" aria-label="Facebook" title="Facebook">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M14 22v-9h3l.5-3H14V8.1c0-.9.3-1.6 1.7-1.6h1.9V3.8a25 25 0 0 0-2.6-.2c-2.6 0-4.4 1.6-4.4 4.5V10h-3v3h3v9H14Z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  </main>
  <footer className="shell footer">
    <div>
      <strong>© {new Date().getFullYear()} Ariane Valéria de Amorim Pastana de Azevedo | {text["inicio"]["registration"]}</strong>
    </div>
    <div className="footer-links">
      <nav aria-label="Navegação do rodapé">
        <a href="/privacidade/">Política de privacidade</a>
        <a href="/termos-de-uso/">Termos de uso</a>
        <a href="#inicio">Voltar ao início</a>
      </nav>
      <p className="developer-credit">
        Desenvolvido por <a className="developer-mark" href="mailto:silvaeduardo.devfs@gmail.com" aria-label="Enviar e-mail para Eduardo Silva"><span aria-hidden="true">ES</span></a>
      </p>
    </div>
  </footer>
  </div>

  <aside aria-label="Canal de atendimento">
    <WhatsAppAnchor className="whatsapp-float" href={whatsappLink()} aria-label="WhatsApp — informações sobre atendimento"><WhatsAppIcon /></WhatsAppAnchor>
  </aside>
  <Script src="/site.js" />
    </>
  );
}

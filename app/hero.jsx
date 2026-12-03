export default function Hero() {
  return (
    <>

    <section className="hero" id="inicio" aria-labelledby="nome">
      <div className="hero-stage">
        <div className="hero-copy">
          <h1 id="nome">Ariane <span>Pastana</span></h1>
          <p className="hero-brand">Advocacia e Consultoria Jurídica</p>
          <p className="hero-description">Orientação jurídica para quem precisa lidar com o INSS, resolver questões de família ou defender seus direitos.</p>
          <div className="hero-actions">
            <a className="button hero-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico." aria-label="Solicitar atendimento pelo WhatsApp">
              Solicitar atendimento
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
            <a className="action-link" href="#atuacao">Conheça as áreas de atuação <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="hero-figure">
          <img className="portrait" src="/retratos/ariane-hero-editorial.jpg" alt="Ariane Pastana sentada com um livro, em um ambiente azul-marinho" width="1440" height="960" fetchPriority="high" />
        </figure>
      </div>
      <div className="hero-caption shell"><span>Goiânia/GO · Brasília/DF · Online em todo o Brasil</span><span>OAB/GO 75.192</span></div>
      <dl className="shell highlights" aria-label="Formação e atuação">
        <div><dt>FGV</dt><dd>MBA em Gestão Empresarial</dd></div>
        <div><dt>STF · STM</dt><dd>Atuação em tribunais superiores</dd></div>
        <div><dt>CIDH</dt><dd>Sistema Interamericano de Direitos Humanos</dd></div>
        <div><dt>Tribunais</dt><dd>Justiça estadual e federal</dd></div>
      </dl>
    </section>
    </>
  );
}

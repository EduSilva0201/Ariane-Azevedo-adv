export default function Hero() {
  return (
    <>

    <section className="hero" id="inicio" aria-labelledby="nome">
      <div className="hero-stage">
        <div className="hero-copy">
          <h1 id="nome">Ariane <em>Azevedo</em></h1>
          <p className="hero-brand">Advocacia e Consultoria Jurídica</p>
          <p className="hero-description">Orientação jurídica para quem precisa lidar com o INSS, resolver questões de família ou defender seus direitos.</p>
          <div className="hero-actions"><a className="button shiny-highlight" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico."><svg className="button-trace" aria-hidden="true" focusable="false"><rect pathLength="100" rx="24"/></svg>Fale pelo WhatsApp</a><a href="#atuacao">Conheça as áreas de atuação</a></div>
        </div>
        <figure className="hero-figure">
          <img className="portrait" src="/retratos/ariane-hero-editorial.jpg" alt="Ariane Azevedo sentada com um livro, em um ambiente azul-marinho" width="1440" height="960" fetchPriority="high" />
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

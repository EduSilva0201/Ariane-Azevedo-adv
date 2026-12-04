export default function Navigation() {
  return (
    <>

  <a className="skip" href="#principal">Ir para o conteúdo</a>
  <header className="header shell">
    <a className="brand" href="#inicio">
      <img className="monogram" src="/monograma.svg" alt="" width="54" height="33" />
      <span>Ariane Pastana <small>Advocacia e Consultoria Jurídica</small></span>
    </a>
    <nav className="desktop-nav" aria-label="Navegação principal">
      <a href="#inicio">Início</a><a href="#atuacao">Áreas</a><a href="#sobre">Sobre</a><a href="/artigos/">Artigos</a><a href="#atendimento">Atendimento</a><a href="#perguntas">Dúvidas</a><a className="nav-contact" href="#contato">Contato</a>
    </nav>
    <details className="mobile-menu">
      <summary>Menu <span aria-hidden="true"></span></summary>
      <nav aria-label="Navegação principal">
        <a href="#inicio">Início</a><a href="#atuacao">Áreas</a><a href="#sobre">Sobre</a><a href="/artigos/">Artigos</a><a href="#atendimento">Atendimento</a><a href="#perguntas">Dúvidas</a><a className="nav-contact" href="#contato">Contato</a>
      </nav>
    </details>
  </header>
  
    </>
  );
}

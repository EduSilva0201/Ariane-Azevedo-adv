export default function Navigation() {
  return (
    <>

  <a className="skip" href="#principal">Ir para o conteúdo</a>
  <header className="header shell">
    <a className="brand" href="#inicio">
      <img className="monogram" src="/monograma.svg" alt="" width="54" height="33" />
      <span>Ariane Azevedo <small>Advocacia e Consultoria Jurídica</small></span>
    </a>
    <nav className="desktop-nav" aria-label="Navegação principal">
      <a href="#inicio">Início</a><a href="#atuacao">Áreas de atuação</a><a href="#sobre">Sobre</a><a href="#tribunais">Tribunais</a><a href="#consultoria">Consultoria</a><a href="#perguntas">Dúvidas</a><a className="nav-contact" href="#contato">Contato</a>
    </nav>
    <details className="mobile-menu">
      <summary>Menu <span aria-hidden="true"></span></summary>
      <nav aria-label="Navegação principal">
        <a href="#inicio">Início</a><a href="#atuacao">Áreas de atuação</a><a href="#sobre">Sobre</a><a href="#tribunais">Tribunais</a><a href="#consultoria">Consultoria</a><a href="#perguntas">Dúvidas</a><a className="nav-contact" href="#contato">Contato</a>
      </nav>
    </details>
  </header>
  
    </>
  );
}

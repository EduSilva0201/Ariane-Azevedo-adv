import Navigation from "./navigation";
import Hero from "./hero";
import Script from "next/script";

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.19.3-.76.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 2a9.9 9.9 0 0 0-8.57 14.86L2.08 22l5.27-1.38A9.9 9.9 0 1 0 12.05 2zm0 18.14a8.22 8.22 0 0 1-4.2-1.15l-.3-.18-3.13.82.84-3.05-.2-.31a8.25 8.25 0 1 1 6.99 3.87z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
<Navigation />
<main id="principal">
<Hero />
    <section className="shell section-space help-section" id="como-posso-ajudar" aria-labelledby="ajuda-titulo">
      <h2 id="ajuda-titulo">Como posso <em>ajudar você?</em></h2>
      <div className="help-grid">
        <a className="help-card" href="#previdenciario"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></svg><small>Previdenciário</small><span>Meu benefício foi negado pelo INSS.</span></a>
        <a className="help-card" href="#previdenciario"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="6" r="2"/><path d="M5 10h14m-7 0v5m0 0-4 6m4-6 4 6"/></svg><small>Assistencial</small><span>Meu filho tem autismo. Ele pode ter direito ao BPC?</span></a>
        <a className="help-card" href="#previdenciario"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></svg><small>Previdenciário</small><span>Sofri um acidente e fiquei com sequelas.</span></a>
        <a className="help-card" href="#previdenciario"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></svg><small>Previdenciário</small><span>Estou grávida e quero entender o salário-maternidade.</span></a>
        <a className="help-card" href="#consumidor"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/></svg><small>Consumidor</small><span>Sofri um golpe ou fizeram um empréstimo em meu nome.</span></a>
        <a className="help-card" href="#familia"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 6a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/></svg><small>Família</small><span>Preciso resolver pensão, guarda ou divórcio.</span></a>
        <a className="help-card" href="#civil"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10m-9 10v-5h4v5"/></svg><small>Civil e patrimonial</small><span>Meu imóvel está ameaçado de penhora.</span></a>
        <a className="help-card" href="#criminal"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 5 4 8 7 10 3-2 7-5 7-10V6z"/></svg><small>Criminal e militar</small><span>Tenho um familiar preso ou sou militar e preciso de orientação.</span></a>
        <a className="help-card" href="#trabalhista"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 13h18"/></svg><small>Trabalhista</small><span>Tenho uma dúvida sobre minha jornada ou meus direitos no trabalho.</span></a>
        <a className="help-card" href="#consultoria"><svg className="help-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8 9h8m-8 4h5"/></svg><small>Consultoria</small><span>Preciso de uma consulta ou análise de documentos.</span></a>
      </div>
    </section>
    <section className="shell section-space" id="atuacao" aria-labelledby="atuacao-titulo">
      <h2 id="atuacao-titulo">Áreas de <em>atuação.</em></h2>
      <div className="area-grid">
        <article className="area-card" id="previdenciario">
          <h3>Previdenciário e assistencial</h3>
          <p>A orientação jurídica ajuda a identificar os requisitos de um benefício, analisar uma negativa do INSS e avaliar alternativas administrativas ou judiciais.</p>
          <details><summary>Serviços e orientações <span aria-hidden="true"></span></summary>
            <ul><li>BPC/LOAS para idosos e pessoas com deficiência, inclusive autismo, conforme requisitos</li><li>Salário-maternidade para gestantes e mães, conforme requisitos</li><li>Auxílio por incapacidade temporária e restabelecimento</li><li>Auxílio-acidente para quem ficou com sequelas que reduzem a capacidade de trabalho</li><li>Aposentadorias e benefício por incapacidade permanente</li><li>Benefícios negados, suspensos ou cessados, recursos e perícias</li><li>Habilitação de familiares para receber valores devidos a segurado falecido, quando cabível</li></ul>
            <p>O diagnóstico, por si só, não garante o benefício. Cada situação exige análise dos critérios legais e dos documentos médicos.</p>
            <a className="area-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico%20na%20%C3%A1rea%20de%20previdenci%C3%A1rio%20e%20assistencial.">Conversar sobre esta área</a>
          </details>
        </article>
        <article className="area-card" id="consumidor">
          <h3>Consumidor e fraudes bancárias</h3>
          <p>Análise de fraudes, cobranças e falhas de serviço para identificar responsabilidades e as medidas juridicamente possíveis.</p>
          <details><summary>Serviços e orientações <span aria-hidden="true"></span></summary>
            <ul><li>Golpes via Pix, aplicativos e plataformas digitais</li><li>Empréstimos não contratados e consignados indevidos</li><li>Descontos, cobranças e negativação indevida</li><li>Problemas com compras, entregas, faculdades e prestação de serviços</li><li>Restituição e danos materiais ou morais, quando cabíveis</li><li>Acordos, recursos e cumprimento de sentença</li></ul>
            <p>A recuperação de valores depende das provas e das circunstâncias de cada caso.</p>
            <a className="area-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico%20na%20%C3%A1rea%20de%20consumidor%20e%20fraudes%20banc%C3%A1rias.">Conversar sobre esta área</a>
          </details>
        </article>
        <article className="area-card" id="familia">
          <h3>Família</h3>
          <p>Orientação em conflitos familiares, com atenção às necessidades das crianças e adolescentes e à realidade de cada família.</p>
          <details><summary>Serviços e orientações <span aria-hidden="true"></span></summary>
            <ul><li>Divórcio consensual ou litigioso</li><li>Pensão alimentícia, fixação, revisão e cobrança</li><li>Guarda, convivência familiar e regulamentação de visitas</li><li>Reconhecimento e investigação de paternidade</li><li>Alienação parental</li><li>Acordos familiares e medidas urgentes, quando cabíveis</li></ul>
            <p>A revisão da pensão depende de mudança nas necessidades de quem recebe ou nas possibilidades de quem paga.</p>
            <a className="area-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico%20na%20%C3%A1rea%20de%20fam%C3%ADlia.">Conversar sobre esta área</a>
          </details>
        </article>
        <article className="area-card" id="civil">
          <h3>Civil e patrimonial</h3>
          <p>Análise de conflitos contratuais, dívidas e medidas judiciais relacionadas ao patrimônio.</p>
          <details><summary>Serviços e orientações <span aria-hidden="true"></span></summary>
            <ul><li>Contratos, notificações e cobranças</li><li>Responsabilidade civil e indenizações</li><li>Defesa em execução e cumprimento de sentença, inclusive arbitral</li><li>Impenhorabilidade do bem de família e defesa da moradia</li><li>Pesquisa patrimonial por meios judiciais</li><li>Juizados Especiais Cíveis e negociação de acordos</li></ul>
            <p>A proteção do imóvel depende das circunstâncias do caso e das exceções previstas em lei.</p>
            <a className="area-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico%20na%20%C3%A1rea%20de%20civil%20e%20patrimonial.">Conversar sobre esta área</a>
          </details>
        </article>
        <article className="area-card" id="criminal">
          <h3>Criminal, militar e execução penal</h3>
          <p>Defesa técnica e orientação em processos criminais e penais militares, com atenção às garantias constitucionais e aos direitos durante o cumprimento da pena.</p>
          <details><summary>Serviços e orientações <span aria-hidden="true"></span></summary>
            <ul><li>Análise de processos, provas e decisões</li><li>Habeas corpus, recursos, memoriais e revisão criminal</li><li>Dosimetria, nulidades e garantias processuais</li><li>Defesa em processos perante a Justiça Militar</li><li>Cálculo da pena, progressão de regime, remição e parcelamento de multa</li><li>Direitos das pessoas privadas de liberdade, visitas e orientação aos familiares</li></ul>
            <p>Os benefícios na execução da pena dependem dos requisitos legais e da situação processual.</p>
            <a className="area-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico%20na%20%C3%A1rea%20de%20criminal%2C%20militar%20e%20execu%C3%A7%C3%A3o%20penal.">Conversar sobre esta área</a>
          </details>
        </article>
        <article className="area-card" id="trabalhista">
          <h3>Trabalhista</h3>
          <p>Orientação a empregados, inclusive de empresas públicas, sobre direitos trabalhistas e alternativas administrativas antes da ação judicial.</p>
          <details><summary>Serviços e orientações <span aria-hidden="true"></span></summary>
            <ul><li>Jornada de trabalho, horário especial e redução de jornada</li><li>Requerimentos administrativos ao empregador</li><li>Verbas rescisórias e direitos na demissão</li><li>Análise de documentos e cálculo inicial de direitos</li><li>Ações trabalhistas e acordos</li></ul>
            <p>Muitas questões podem ser resolvidas por pedido administrativo, sem necessidade de processo. Cada caso exige análise individual.</p>
            <a className="area-contact" href="https://wa.me/5521992861940?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20atendimento%20jur%C3%ADdico%20na%20%C3%A1rea%20de%20trabalhista.">Conversar sobre esta área</a>
          </details>
        </article>
      </div>
    </section>
    <section className="about" id="sobre" aria-labelledby="sobre-titulo">
      <div className="shell editorial">
        <figure className="profile-photo"><img src="/retratos/ariane-perfil-em-pe.jpg" alt="Ariane Pastana em pé, de blazer escuro, em um ambiente com iluminação quente" width="800" height="1422" loading="lazy" decoding="async" /></figure>
        <div>
          <h2 id="sobre-titulo">Conheça a <em>Dra. Ariane Pastana.</em></h2>
          <p>Sou Ariane Valéria de Amorim Pastana de Azevedo, advogada inscrita na OAB/GO sob o nº 75.192, graduada em Direito pela Universidade Salgado de Oliveira e com MBA em Gestão Empresarial pela Fundação Getulio Vargas (FGV).</p>
          <p>Minha atuação reúne advocacia contenciosa e consultiva, com experiência em demandas previdenciárias, consumeristas, familiares, cíveis, trabalhistas, criminais e militares. Tenho experiência jurídica perante o Supremo Tribunal Federal (STF), o Superior Tribunal Militar (STM) e a Comissão Interamericana de Direitos Humanos (CIDH), além da atuação na Justiça Estadual e Federal.</p>
          <p>Exerço a função de Secretária-Geral da Comissão Especial de Ação Social e Cidadania da OAB/GO. Minha formação em gestão e os períodos de estudo nos Estados Unidos e na Espanha ampliam minha visão profissional e o cuidado com cada atendimento.</p>
          <p>Acredito em uma advocacia que explica, orienta e atua com responsabilidade. Cada pessoa merece compreender as alternativas jurídicas disponíveis e os riscos envolvidos antes de tomar uma decisão.</p>
          <ul className="profile-credentials" aria-label="Credenciais profissionais"><li>OAB/GO 75.192</li><li>MBA pela FGV</li><li>Atuação nacional</li></ul>
        </div>
      </div>
    </section>
    <section className="practice-section" id="tribunais" aria-labelledby="tribunais-titulo">
      <div className="shell section-space">
        <h2 id="tribunais-titulo">Tribunais e Direitos Humanos</h2>
        <p className="section-lead">Atuação jurídica em diferentes instâncias, com elaboração de peças, análise de decisões e defesa de garantias processuais.</p>
        <div className="institution-grid">
          <article><h3>Supremo Tribunal Federal <span>STF</span></h3><p>Matéria criminal e constitucional, habeas corpus, memoriais, agravos, mandado de segurança, revisão criminal e execução penal.</p></article>
          <article><h3>Superior Tribunal Militar <span>STM</span></h3><p>Defesa escrita em matéria penal militar.</p></article>
          <article><h3>Comissão Interamericana de Direitos Humanos <span>CIDH</span></h3><p>Petições, memoriais de admissibilidade, pedidos de medidas cautelares e análise da Convenção Americana sobre Direitos Humanos.</p></article>
          <article><h3>Justiça Estadual e Federal</h3><p>Demandas cíveis, familiares, consumeristas e previdenciárias, recursos e cumprimento de sentença. Advocacia dativa mediante nomeação judicial.</p></article>
        </div>
        <p className="section-lead">A atuação no Sistema Interamericano exige análise de admissibilidade, incluindo o esgotamento dos recursos internos, e das circunstâncias de cada demanda. A CIDH não funciona como uma instância recursal comum.</p>
      </div>
    </section>
    <section className="shell section-space" id="formacao" aria-labelledby="formacao-titulo">
      <h2 id="formacao-titulo">Formação e experiência internacional</h2>
      <dl className="credentials">
        <div><dt>Graduação em Direito</dt><dd>Universidade Salgado de Oliveira</dd></div>
        <div><dt>MBA em Gestão Empresarial</dt><dd>Fundação Getulio Vargas (FGV)</dd></div>
        <div className="international"><dt>Experiência internacional</dt><dd>Estados Unidos e Espanha</dd><dd>Períodos de estudo que complementam sua formação e visão multidisciplinar.</dd></div>
      </dl>
    </section>
    <section className="about" id="oab" aria-labelledby="oab-titulo">
      <div className="shell editorial photo-editorial">
        <div>
          <h2 id="oab-titulo">Atuação na OAB</h2>
          <p className="oab-role"><strong>Secretária-Geral</strong><br />Comissão Especial de Ação Social e Cidadania da OAB/GO</p>
          <p>Atua em iniciativas de responsabilidade social, cidadania e acesso à justiça.</p>
        </div>
        <figure className="editorial-photo camara-photo">
          <img src="/retratos/ariane-camara-goiania.jpg" alt="Ariane Pastana em frente à Câmara Municipal de Goiânia" width="800" height="1066" loading="lazy" decoding="async" />
          <figcaption>Câmara Municipal de Goiânia</figcaption>
        </figure>
      </div>
    </section>
    <section className="shell editorial photo-editorial" id="consultoria" aria-labelledby="consultoria-titulo">
      <figure className="editorial-photo consultoria-photo">
        <img src="/retratos/ariane-consultoria-tablet.jpg" alt="Ariane Pastana sentada com um tablet" width="800" height="1000" loading="lazy" decoding="async" />
      </figure>
      <div>
        <h2 id="consultoria-titulo">Consultoria <em>jurídica.</em></h2>
        <p>Nem toda questão precisa começar com um processo. A consulta jurídica permite compreender direitos, obrigações, riscos e alternativas antes de tomar decisões.</p>
        <ul className="detail-list">
          <li>Análise de documentos, contratos e processos</li><li>Orientação preventiva, pareceres e avaliação de riscos</li><li>Negociação de acordos e notificações extrajudiciais</li><li>Requerimentos administrativos, inclusive pedidos de isenção de IPVA</li>
        </ul>
      </div>
    </section>
    <section className="about" id="atendimento" aria-labelledby="atendimento-titulo">
      <div className="shell editorial photo-editorial">
        <div>
          <h2 id="atendimento-titulo">Como funciona <em>o atendimento.</em></h2>
          <figure className="editorial-photo atendimento-photo">
            <img src="/retratos/ariane-atendimento.jpg" alt="Ariane Pastana à mesa com um notebook" width="720" height="941" loading="lazy" decoding="async" />
          </figure>
        </div>
        <ol className="steps"><li><strong>Primeiro contato</strong><p>Você conta brevemente qual é sua dúvida pelo WhatsApp.</p></li><li><strong>Consulta</strong><p>Análise da situação e dos documentos necessários.</p></li><li><strong>Orientação</strong><p>Explicação das alternativas, dos riscos e dos próximos passos.</p></li><li><strong>Contratação</strong><p>Formalização dos serviços e dos honorários em contrato.</p></li><li><strong>Acompanhamento</strong><p>Comunicação sobre os atos relevantes da demanda contratada.</p></li></ol>
      </div>
    </section>
    <section className="shell section-space" id="perguntas" aria-labelledby="perguntas-titulo">
      <h2 id="perguntas-titulo">Perguntas frequentes</h2>
      <div className="practice-list">
        <details><summary>Preciso morar em Goiânia ou Brasília?<span aria-hidden="true"></span></summary><p>Não. O atendimento também pode ser online, observadas as regras profissionais e as particularidades de cada caso.</p></details>
        <details><summary>Meu benefício foi negado. Posso recorrer?<span aria-hidden="true"></span></summary><p>Dependendo do caso, pode caber recurso administrativo ou ação judicial. Guarde a carta de indeferimento e os documentos médicos.</p></details>
        <details><summary>Estou grávida. Tenho direito ao salário-maternidade?<span aria-hidden="true"></span></summary><p>É preciso verificar sua situação junto à Previdência e os requisitos aplicáveis.</p></details>
        <details><summary>Meu filho tem autismo. Pode receber o BPC?<span aria-hidden="true"></span></summary><p>Pode, se preencher os requisitos legais do benefício, que incluem critérios de renda familiar e avaliação da deficiência.</p></details>
        <details><summary>Sofri um acidente. Tenho direito a algum benefício?<span aria-hidden="true"></span></summary><p>Se ficaram sequelas que reduzem sua capacidade de trabalho, pode haver direito ao auxílio-acidente. É necessário analisar documentos e a qualidade de segurado.</p></details>
        <details><summary>Sofri um golpe. Vou receber meu dinheiro de volta?<span aria-hidden="true"></span></summary><p>A restituição depende da análise das provas e da responsabilidade dos envolvidos. Registre boletim de ocorrência e guarde comprovantes e conversas.</p></details>
        <details><summary>Posso mudar o valor da pensão?<span aria-hidden="true"></span></summary><p>A revisão pode ser cabível quando houver mudança relevante nas necessidades de quem recebe ou nas possibilidades de quem paga.</p></details>
        <details><summary>Como agendo uma consulta?<span aria-hidden="true"></span></summary><p>Entre em contato pelo WhatsApp para informações sobre horários, modalidades e honorários.</p></details>
      </div>
    </section>
    <section className="contact" id="contato" aria-labelledby="contato-titulo">
      <div className="shell contact-inner">
        <div>
          <p className="eyebrow"><span></span> Contato</p>
          <h2 id="contato-titulo">Entre em <em>contato.</em></h2>
          <p className="locations">Atendimento em <a href="https://www.google.com/maps/search/?api=1&amp;query=Goi%C3%A2nia%2C%20GO">Goiânia/GO</a>, <a href="https://www.google.com/maps/search/?api=1&amp;query=Bras%C3%ADlia%2C%20DF">Brasília/DF</a> e online em todo o Brasil.</p>
        </div>
        <div className="contact-links">
          <a href="mailto:arianeazevedo.contato@gmail.com" aria-label="Enviar e-mail para arianeazevedo.contato@gmail.com" title="arianeazevedo.contato@gmail.com">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
          <a href="https://wa.me/5521992861940" aria-label="WhatsApp" title="WhatsApp">
            <WhatsAppIcon />
          </a>
          <a href="https://www.instagram.com/arianeazevedo.adv/" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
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
  <footer className="shell footer"><div><span>Ariane Pastana Advocacia e Consultoria Jurídica · OAB/GO 75.192</span><p>As informações deste site têm caráter informativo e não substituem consulta jurídica individualizada.</p></div><a href="/privacidade/">Privacidade</a><a href="#inicio">Voltar ao início</a></footer>

  <a className="whatsapp-float" href="https://wa.me/5521992861940" aria-label="Fale pelo WhatsApp">
    <WhatsAppIcon size={32} />
  </a>
  <Script src="/site.js" />
    </>
  );
}

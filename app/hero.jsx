"use client";

import WhatsAppAnchor from "./whatsapp-anchor";

import { useCallback, useEffect, useState } from "react";
import { whatsappLink } from "../lib/contact.mjs";

export default function Hero({ content, image }) {
  const [showOffice, setShowOffice] = useState(false);
  const [officeReady, setOfficeReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const officeImageRef = useCallback((image) => {
    if (image?.complete && image.naturalWidth > 0) setOfficeReady(true);
  }, []);

  useEffect(() => {
    if (!officeReady || paused) return;

    const timer = window.setInterval(() => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setShowOffice((current) => !current);
      }
    }, showOffice ? 11000 : 8000);

    return () => window.clearInterval(timer);
  }, [officeReady, paused, showOffice]);

  return (
    <section className="hero" id="inicio" aria-labelledby="nome" data-office={showOffice}>
      <div className="hero-stage">
        <div className="hero-copy">
          <div className="hero-titles">
            <div className="hero-opening-copy">
              <h1 id="nome">{content["inicio"]["firstName"]}{" "}<span>{content["inicio"]["lastName"]}</span></h1>
              <p className="hero-brand" aria-hidden={showOffice}>{content["inicio"]["subtitle"]}</p>
              <p className="hero-description" aria-hidden={showOffice}>{content["inicio"]["description"]}</p>
              <p className="hero-intro" aria-hidden={showOffice}>{content["inicio"]["practice"]}</p>
            </div>
            <div className="hero-office-copy" aria-hidden={!showOffice}>
              <p className="hero-office-title">Advocacia com propósito.</p>
              <p className="hero-description">
                Cada atendimento começa com uma conversa para entender sua situação.
              </p>
              <p className="hero-intro">
                Na consulta, você pode esclarecer dúvidas e conversar sobre os documentos, os riscos e os caminhos possíveis para o seu caso.
              </p>
            </div>
          </div>
          <div className="hero-actions">
            <WhatsAppAnchor className="button hero-contact" href={whatsappLink()}>
              {content["inicio"]["contact"]}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </WhatsAppAnchor>
            <a className="action-link" href="#atuacao">{content["inicio"]["areas"]}{" "}<span aria-hidden="true">↓</span></a>
          </div>
          <button
            className="hero-scene-toggle"
            type="button"
            disabled={!officeReady}
            onClick={() => {
              setPaused(true);
              setShowOffice((current) => !current);
            }}
          >
            {showOffice ? "Ver foto de abertura" : "Ver foto no escritório"}
          </button>
          {officeReady && (
            <button className="hero-scene-toggle hero-pause" type="button" onClick={() => setPaused((current) => !current)}>
              {paused ? "Retomar" : "Pausar"}
            </button>
          )}
        </div>
        <figure className="hero-figure">
          <img className="portrait" src={image.src} srcSet={image.srcSet} alt={image.alt} width={image.width || 1440} height={image.height || 960} fetchPriority="high" aria-hidden={showOffice} />
          <img
            className="portrait hero-office-portrait"
            ref={officeImageRef}
            src="/retratos/ariane-hero-escritorio-foto.jpeg"
            alt="Ariane Pastana sentada à mesa do escritório, com um notebook aberto"
            width="1536"
            height="1024"
            fetchPriority="low"
            aria-hidden={!showOffice}
            onLoad={() => setOfficeReady(true)}
          />
        </figure>
      </div>
      <div className="hero-caption shell"><span>{content["inicio"]["coverage"]}</span><span>{content["inicio"]["registration"]}</span></div>
    </section>
  );
}

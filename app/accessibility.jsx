"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const storageKey = "ariane:accessibility:v1";
const options = {
  zoom: "Ampliar conteúdo",
  contrast: "Alto contraste",
  links: "Destacar links",
  spacing: "Aumentar espaçamento do texto",
  motion: "Reduzir animações",
};

function readPreferences(value) {
  try {
    return JSON.parse(value) || {};
  } catch {
    return {};
  }
}

function AccessibilityControls() {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [preferences, setPreferences] = useState({});
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      setPreferences(readPreferences(localStorage.getItem(storageKey)));
    } catch {}
    function sync(event) {
      if (event.key === storageKey) setPreferences(readPreferences(event.newValue));
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    const { classList } = document.documentElement;
    const names = Object.keys(options);
    for (const name of names) classList.toggle("a11y-" + name, preferences[name] === true);
    return () => classList.remove(...names.map(name => "a11y-" + name));
  }, [preferences]);

  function save(next, message = "") {
    setPreferences(next);
    setStatus(message);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  }

  return (
    <>
      <button type="button" className="a11y-trigger" ref={trigger} aria-label="Opções de acessibilidade"
        title="Opções de acessibilidade" aria-haspopup="dialog" aria-controls="a11y-panel" aria-expanded={open}
        onClick={() => { dialog.current.showModal(); setOpen(true); setStatus(""); }}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="6.5" r="1.3" fill="currentColor" stroke="none" />
          <path d="M6.5 9.5 12 11l5.5-1.5M12 11v4m0-2-3 5m3-5 3 5" />
        </svg>
      </button>
      <dialog id="a11y-panel" className="a11y-panel" ref={dialog} aria-labelledby="a11y-title"
        onClose={() => { setOpen(false); trigger.current.focus(); }}>
        <header>
          <h2 id="a11y-title">Acessibilidade</h2>
          <button type="button" aria-label="Fechar acessibilidade" onClick={() => dialog.current.close()}>×</button>
        </header>
        <div className="a11y-options">
          {Object.entries(options).map(([name, label]) => (
            <button key={name} type="button" aria-pressed={preferences[name] === true}
              onClick={() => save({ ...preferences, [name]: preferences[name] !== true })}>
              {label}<span aria-hidden="true">✓</span>
            </button>
          ))}
        </div>
        <p>Para tradução em Libras, use o botão VLibras na lateral da página.</p>
        <button type="button" onClick={() => save({}, "Preferências restauradas.")}>Restaurar preferências</button>
        <p className="a11y-status" role="status">{status}</p>
      </dialog>
      <Script src="https://vlibras.gov.br/app/vlibras-plugin.js" strategy="afterInteractive" />
    </>
  );
}

export default function Accessibility() {
  const pathname = usePathname();
  return /^\/admin(?:\/|$)/.test(pathname) ? null : <AccessibilityControls />;
}

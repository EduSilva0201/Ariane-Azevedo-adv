
"use client";

import { useEffect, useState } from "react";
import sections from "../../lib/site-fields.json";

const endpoint = "/api/admin/";
const imageLabels = {
  hero: "Primeira tela",
  sobre: "Sobre",
  consultoria: "Consultoria",
  atendimento: "Atendimento",
};
const tabs = [
  { id: "overview", label: "Visão geral" },
  { id: "text", label: "Textos", description: "Edite os títulos e textos das seções do site." },
  { id: "images", label: "Fotografias", description: "Visualize e substitua as fotos do site." },
  { id: "faq", label: "Perguntas frequentes", description: "Organize as perguntas e respostas por assunto." },
  { id: "articles", label: "Artigos", description: "Edite o título, o resumo, a autoria e o conteúdo dos artigos." },
];

const icons = {
  overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  text: "M5 4h14 M12 4v16 M8 20h8 M5 4v3 M19 4v3",
  images: "M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M15 8h.01",
  faq: "M20 4H4v12h4l4 4v-4h8z M10 8a2 2 0 1 1 3 1.7c-.6.3-1 .7-1 1.3 M12 13h.01",
  articles: "M6 3h9l4 4v14H6z M15 3v5h4 M9 12h7 M9 16h7",
  external: "M13 5h6v6 M19 5l-8 8 M10 5H5v14h14v-5",
  logout: "M10 4H5v16h5 M9 12h11m-4-4 4 4-4 4",
  arrow: "M5 12h14m-5-5 5 5-5 5",
};

function AdminIcon({ name }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

async function request(options = {}) {
  const response = await fetch(endpoint, { cache: "no-store", ...options });
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error), { status: response.status });
  return data;
}

function action(name, password) {
  return request({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: name, password }),
  });
}

function TextFields({ text, onChange }) {
  return (
    <div className="admin-collections">
      {Object.entries(sections).map(([id, section]) => (
        <details className="admin-group" key={id}>
          <summary>{section.title}</summary>
          <div className="admin-field-list">
            {Object.entries(section.fields).map(([key, label]) => (
              <label key={key}>
                {label}
                <textarea value={text[id][key]} rows={text[id][key].length > 120 ? 4 : 2} maxLength={3000}
                  onChange={event => onChange(id, key, event.target.value)} />
              </label>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

function ImageField({ id, image, upload, reset, onAlt, onUpload, onReset }) {
  const [preview, setPreview] = useState(null);
  useEffect(() => {
    if (!upload) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(upload);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [upload]);

  return (
    <article className="admin-image-card">
      <div className="admin-image">
        <img src={preview || image.src} alt={image.alt} />
      </div>
      <div className="admin-field-list">
        <h3>{imageLabels[id]}</h3>
        <label>Descrição da imagem
          <input value={image.alt} maxLength={250} onChange={event => onAlt(id, event.target.value)} />
        </label>
        <label>Substituir foto
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={event => {
              const file = event.target.files?.[0];
              if (file) onUpload(id, file);
              event.target.value = "";
            }} />
        </label>
        {upload && <p className="admin-file-name">{upload.name}</p>}
        {reset && <p>O site voltará a usar a foto original ao publicar.</p>}
        {upload ? <button type="button" onClick={() => onUpload(id, null)}>Descartar substituição</button> :
          image.src.startsWith("/media/") && (
            <button type="button" aria-pressed={!!reset} onClick={() => onReset(id)}>
              {reset ? "Manter foto publicada" : "Usar foto original do site"}
            </button>
          )}
      </div>
    </article>
  );
}

function FaqFields({ groups, onChange }) {
  return (
    <div className="admin-collections">
      {groups.map((group, groupIndex) => (
        <details className="admin-group" key={groupIndex}>
          <summary>{group.title || "Grupo de perguntas"} ({group.items.length})</summary>
          <div className="admin-field-list">
            <label>Nome do grupo
              <input value={group.title} maxLength={120} onChange={event => onChange(groupIndex, { ...group, title: event.target.value })} />
            </label>
            {group.items.map((item, index) => {
              function edit(key, value) {
                onChange(groupIndex, { ...group, items: group.items.map((entry, i) => i === index ? { ...entry, [key]: value } : entry) });
              }
              return (
                <fieldset key={index}>
                  <legend>Pergunta {index + 1}</legend>
                  <label>Pergunta<input value={item.question} maxLength={250} onChange={event => edit("question", event.target.value)} /></label>
                  <label>Resposta<textarea value={item.answer} rows={4} maxLength={3000} onChange={event => edit("answer", event.target.value)} /></label>
                  <button type="button" onClick={() => onChange(groupIndex, { ...group, items: group.items.filter((_, i) => i !== index) })}>
                    Remover pergunta {index + 1}
                  </button>
                </fieldset>
              );
            })}
            <button type="button" disabled={group.items.length >= 30}
              onClick={() => onChange(groupIndex, { ...group, items: [...group.items, { question: "", answer: "" }] })}>
              Adicionar pergunta
            </button>
          </div>
        </details>
      ))}
    </div>
  );
}

const articleFields = [
  { key: "title", label: "Título", limit: 250 },
  { key: "summary", label: "Resumo", limit: 1000 },
  { key: "byline", label: "Autoria", limit: 250 },
];

const blockLabels = {
  text: "Parágrafo",
  heading: "Subtítulo",
  items: "Lista com marcadores",
  orderedItems: "Lista numerada",
};

function ArticleFields({ articles, onChange }) {
  return (
    <div className="admin-collections">
      {articles.map(article => {
        function update(fields) {
          onChange(article.id, fields);
        }
        return (
          <details className="admin-group" key={article.id}>
            <summary>{article.title || "Artigo sem título"}</summary>
            <div className="admin-field-list">
              {articleFields.map(({ key, label, limit }) => (
                <label key={key}>{label}
                  <textarea value={article[key]} rows={2} maxLength={limit}
                    onChange={event => update({ [key]: event.target.value })} />
                </label>
              ))}
              {article.sections.map((block, index) => {
                const [[type, value]] = Object.entries(block);
                const isList = Array.isArray(value);
                return (
                  <fieldset key={index}>
                    <legend>{blockLabels[type]}</legend>
                    <label>{isList ? "Um item por linha" : blockLabels[type]}
                      <textarea value={isList ? value.join("\n") : value} rows={type === "heading" ? 2 : 4}
                        maxLength={type === "heading" ? 250 : type === "text" ? 5000 : undefined}
                        onChange={event => {
                          const next = event.target.value;
                          update({ sections: article.sections.map((entry, i) =>
                            i === index ? { [type]: isList ? next.split("\n") : next } : entry) });
                        }} />
                    </label>
                    <button type="button" disabled={article.sections.length === 1}
                      onClick={() => update({ sections: article.sections.filter((_, i) => i !== index) })}>
                      Remover bloco
                    </button>
                  </fieldset>
                );
              })}
              <div className="admin-actions">
                {Object.entries(blockLabels).map(([type, label]) => (
                  <button key={type} type="button" disabled={article.sections.length >= 120}
                    onClick={() => update({
                      sections: [...article.sections, { [type]: type === "items" || type === "orderedItems" ? [""] : "" }],
                    })}>
                    Adicionar {label.toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}

export default function Editor() {
  const [snapshot, setSnapshot] = useState(null);
  const [draft, setDraft] = useState(null);
  const [uploads, setUploads] = useState({});
  const [resets, setResets] = useState({});
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function apply(next) {
    setSnapshot(next);
    setDraft(next?.content ?? null);
    setUploads({});
    setResets({});
    setSessionExpired(false);
    if (!next) setTab("overview");
  }

  useEffect(() => {
    let active = true;
    request().then(next => {
      if (active) apply(next);
    }).catch(failure => {
      if (active && failure.status !== 401) setError(failure.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const dirty = !!draft && (draft !== snapshot.content || Object.values(uploads).some(Boolean) || Object.values(resets).some(Boolean));
  useEffect(() => {
    if (!dirty) return;
    const warn = event => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function perform(operation, message = "") {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await operation();
      setNotice(message);
    } catch (failure) {
      if (snapshot && failure.status === 401) setSessionExpired(true);
      setError(failure.message || "Não foi possível conectar ao painel.");
    } finally {
      setBusy(false);
    }
  }

  function publish() {
    return perform(async () => {
      const form = new FormData();
      form.set("content", JSON.stringify(draft));
      form.set("revision", snapshot.revision);
      for (const key of Object.keys(draft.images)) {
        if (uploads[key]) form.set("image-" + key, uploads[key]);
        if (resets[key]) form.set("reset-" + key, "1");
      }
      apply(await request({ method: "POST", body: form }));
    }, "Alterações publicadas. Já estão disponíveis no site.");
  }

  if (loading) return <main className="admin-shell admin-login"><p role="status">Carregando painel…</p></main>;

  if (!snapshot) return (
    <main className="admin-shell admin-login">
      <a href="/">Voltar ao site</a>
      <form onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const password = new FormData(form).get("password");
        perform(async () => {
          apply(await action("login", password));
          form.reset();
        });
      }}>
        <span className="admin-emblem"><img src="/monograma.svg" alt="" width="38" /></span>
        <h1>Painel administrativo</h1>
        <label>Senha<input name="password" type="password" autoComplete="current-password" required maxLength={256} /></label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <button className="admin-primary" disabled={busy}>{busy ? "Entrando…" : "Entrar"}</button>
      </form>
    </main>
  );

  const activeTab = tabs.find(({ id }) => id === tab);
  const counts = {
    text: `${Object.keys(sections).length} seções`,
    images: `${Object.keys(draft.images).length} fotografias`,
    faq: `${draft.faq.reduce((total, group) => total + group.items.length, 0)} perguntas`,
    articles: `${draft.articles.length} artigos`,
  };
  const publicationDate = snapshot.publishedAt
    ? new Date(snapshot.publishedAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })
    : "Conteúdo original do site";

  return (
    <div className="admin-shell admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-emblem"><img src="/monograma.svg" alt="" width="32" /></span>
          <div><strong>Ariane Pastana</strong><small>Painel administrativo</small></div>
        </div>
        <nav className="admin-nav" aria-label="Administração">
          {tabs.map(({ id, label }) => (
            <button type="button" key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>
              <AdminIcon name={id} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="admin-actions">
          <button type="button" disabled={busy} onClick={() => {
            if (dirty && !window.confirm("Sair e descartar as alterações que ainda não foram publicadas?")) return;
            perform(async () => { await action("logout"); apply(null); });
          }}><AdminIcon name="logout" />Sair</button>
        </div>
      </aside>
      <main className="admin-workspace">
      <div className="admin-topbar">
        <span>Conteúdo do site</span>
        <a href="/" target="_blank" rel="noreferrer">Ver site <AdminIcon name="external" /></a>
      </div>
      <header className="admin-header">
        <h1>{activeTab.label}</h1>
        {activeTab.description && <p>{activeTab.description}</p>}
      </header>
      {tab === "overview" && (
        <>
        <div className="admin-publication">
          <div><strong>Última publicação</strong><p>{publicationDate}</p></div>
          <span className="admin-state" data-dirty={dirty}>{dirty ? "Alterações pendentes" : "Conteúdo publicado"}</span>
        </div>
        <div className="admin-overview">
          {tabs.filter(({ description }) => description).map(({ id, label, description }) => (
            <button key={id} type="button" onClick={() => setTab(id)}>
              <span className="admin-card-top"><span className="admin-tile-icon"><AdminIcon name={id} /></span><AdminIcon name="arrow" /></span>
              <strong>{label}</strong>
              <span>{description}</span>
              <span className="admin-card-count">{counts[id]}</span>
            </button>
          ))}
        </div>
        </>
      )}
      <fieldset className="admin-editor" disabled={busy}>
        <legend className="admin-sr-only">Editar conteúdo</legend>
        {tab === "text" && <TextFields text={draft.text} onChange={(id, key, value) => {
          setDraft(current => ({ ...current, text: { ...current.text, [id]: { ...current.text[id], [key]: value } } }));
        }} />}
        {tab === "images" && (
          <div className="admin-images">
            {Object.entries(draft.images).map(([id, image]) => (
              <ImageField key={id} id={id} image={image} upload={uploads[id]} reset={resets[id]}
                onAlt={(key, alt) => setDraft(current => ({ ...current, images: { ...current.images, [key]: { ...current.images[key], alt } } }))}
                onUpload={(key, file) => {
                  if (file?.size > 6 * 1024 * 1024) {
                    setError("Selecione uma imagem de até 6 MB.");
                    return;
                  }
                  setError("");
                  setUploads(current => ({ ...current, [key]: file }));
                  setResets(current => ({ ...current, [key]: false }));
                }}
                onReset={key => setResets(current => ({ ...current, [key]: !current[key] }))} />
            ))}
          </div>
        )}
        {tab === "faq" && <FaqFields groups={draft.faq} onChange={(index, group) => {
          setDraft(current => ({ ...current, faq: current.faq.map((entry, i) => i === index ? group : entry) }));
        }} />}
        {tab === "articles" && <ArticleFields articles={draft.articles} onChange={(id, fields) => {
          setDraft(current => ({
            ...current,
            articles: current.articles.map(article => article.id === id ? { ...article, ...fields } : article),
          }));
        }} />}
      </fieldset>
      <div className="admin-publish">
        <div>
          {error ? <p className="admin-error" role="alert">{error}</p> :
            <p role="status">{notice || (dirty ? "Há alterações ainda não publicadas." : "Nenhuma alteração pendente.")}</p>}
        </div>
        {sessionExpired ? <form className="admin-actions" onSubmit={event => {
          event.preventDefault();
          const form = event.currentTarget;
          const password = new FormData(form).get("password");
          perform(async () => {
            await action("login", password);
            form.reset();
            setSessionExpired(false);
          }, "Sessão renovada. Você já pode publicar suas alterações.");
        }}>
          <label>Senha<input name="password" type="password" autoComplete="current-password" required maxLength={256} /></label>
          <button className="admin-primary" disabled={busy}>Entrar novamente</button>
        </form> : <button className="admin-primary" type="button" disabled={!dirty || busy} onClick={publish}>
          {busy ? "Processando…" : "Publicar alterações"}
        </button>}
      </div>
      </main>
    </div>
  );
}

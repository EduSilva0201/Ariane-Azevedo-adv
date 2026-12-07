
import { createHash, randomUUID } from "node:crypto";
import { mkdir, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import defaults from "./site-defaults.json" with { type: "json" };
import { contentFile, dataDir, getPublishedContent, imageKeys, mediaDir } from "./site-content.mjs";

export const imageLimit = 6 * 1024 * 1024;
export const publishLimit = imageKeys.length * imageLimit + 4 * 1024 * 1024;
let writes = Promise.resolve();

export class PublishError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

function validatedText(input, limit, label) {
  if (typeof input !== "string" || !input.trim() || input.length > limit) {
    throw new PublishError("Preencha " + label + " com até " + limit + " caracteres.");
  }
  return input.trim();
}

function validateArticle(draft, { id, cover }) {
  if (draft?.id !== id || !Array.isArray(draft.sections) || !draft.sections.length || draft.sections.length > 120) {
    throw new PublishError("Cada artigo precisa ter de 1 a 120 blocos de conteúdo.");
  }
  const sections = draft.sections.map(section => {
    const keys = Object.keys(section ?? {});
    const [key] = keys;
    if (keys.length === 1 && (key === "heading" || key === "text")) {
      return { [key]: validatedText(section[key], key === "heading" ? 250 : 5000, "o bloco do artigo") };
    }
    if (keys.length === 1 && (key === "items" || key === "orderedItems")
      && Array.isArray(section[key]) && section[key].length > 0 && section[key].length <= 30) {
      return { [key]: section[key].map(item => validatedText(item, 3000, "o item da lista")) };
    }
    throw new PublishError("Confira os blocos do artigo. Cada lista pode ter de 1 a 30 itens.");
  });
  return {
    id,
    ...(cover && { cover }),
    title: validatedText(draft.title, 250, "o título do artigo"),
    summary: validatedText(draft.summary, 1000, "o resumo do artigo"),
    byline: validatedText(draft.byline, 250, "a autoria do artigo"),
    sections,
  };
}

function getFields(form) {
  let draft;
  try {
    draft = JSON.parse(form.get("content"));
  } catch {
    throw new PublishError("Não foi possível ler o conteúdo enviado.");
  }
  const entries = Object.entries(defaults.text).map(([section, fields]) => [section,
    Object.fromEntries(Object.keys(fields).map(key => [key,
      validatedText(draft?.text?.[section]?.[key], 3000, "todos os campos de texto")
    ])),
  ]);
  if (!Array.isArray(draft?.faq) || draft.faq.length !== defaults.faq.length) {
    throw new PublishError("Confira os grupos de perguntas.");
  }
  const faq = draft.faq.map(group => {
    if (!Array.isArray(group?.items) || group.items.length > 30) {
      throw new PublishError("Cada grupo pode ter até 30 perguntas.");
    }
    return {
      title: validatedText(group.title, 120, "o nome do grupo"),
      items: group.items.map(item => ({
        question: validatedText(item?.question, 250, "a pergunta"),
        answer: validatedText(item?.answer, 3000, "a resposta"),
      })),
    };
  });
  return { text: Object.fromEntries(entries), faq, draft };
}

async function atomicWrite(destination, value) {
  const temp = destination + "." + randomUUID() + ".tmp";
  try {
    await writeFile(temp, value, { flag: "wx", mode: 0o600 });
    await rename(temp, destination);
  } finally {
    await unlink(temp).catch(error => {
      if (error.code !== "ENOENT") throw error;
    });
  }
}

async function prepareImage(file) {
  if (typeof file === "string" || file.size < 1 || file.size > imageLimit) {
    throw new PublishError("Selecione uma imagem de até 6 MB.");
  }
  try {
    const original = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 24_000_000 });
    const metadata = await original.metadata();
    if (!["jpeg", "png", "webp", "avif", "heif"].includes(metadata.format) || metadata.pages > 1) {
      throw new Error("Unsupported image");
    }
    return await original.rotate().resize({ width: 1600, height: 1800, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 86 }).toBuffer({ resolveWithObject: true });
  } catch {
    throw new PublishError("A imagem precisa ser JPG, PNG, WebP ou AVIF e ter até 24 megapixels.");
  }
}

async function publish(form) {
  const current = await getPublishedContent();
  if (form.get("revision") !== current.revision) {
    throw new PublishError("Já existe uma publicação mais recente. Reabra o painel antes de publicar novamente.", 409);
  }
  const { text, faq, draft } = getFields(form);
  if (!Array.isArray(draft.articles) || draft.articles.length !== current.content.articles.length) {
    throw new PublishError("Reabra o painel para carregar os artigos antes de publicar.");
  }
  const articles = current.content.articles.map((article, index) => validateArticle(draft.articles[index], article));
  const images = {};
  const pending = [];
  for (const key of imageKeys) {
    const alt = validatedText(draft.images?.[key]?.alt, 250, "a descrição da imagem");
    const source = form.has("reset-" + key) ? defaults.images[key] : current.content.images[key];
    images[key] = { ...source, alt };
    const file = form.get("image-" + key);
    if (!file) continue;
    const { data, info } = await prepareImage(file);
    const name = createHash("sha256").update(data).digest("hex") + ".webp";
    pending.push({ name, data });
    images[key] = { src: "/media/" + name + "/", alt, width: info.width, height: info.height };
  }
  if (pending.length) {
    await mkdir(mediaDir, { mode: 0o700, recursive: true });
    for (const image of pending) await atomicWrite(path.join(mediaDir, image.name), image.data);
  }
  await mkdir(dataDir, { mode: 0o700, recursive: true });
  const next = { revision: randomUUID(), publishedAt: new Date().toISOString(), content: { text, faq, images, articles } };
  await atomicWrite(contentFile, JSON.stringify(next, null, 2) + "\n");
  return next;
}

export function publishContent(form) {
  const result = writes.then(() => publish(form));
  writes = result.catch(() => {});
  return result;
}

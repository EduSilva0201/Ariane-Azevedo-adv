
import { NextResponse } from "next/server";
import { authorized, checkPassword, getAdminConfig, session } from "../../../lib/admin-auth.mjs";
import { PublishError, publishContent, publishLimit } from "../../../lib/admin-publish.mjs";
import { getPublishedContent } from "../../../lib/site-content.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(value, status = 200) {
  return NextResponse.json(value, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

async function boundedBody(request, limit) {
  const advertised = request.headers.get("content-length");
  const invalidSize = () => new PublishError("O tamanho do envio é inválido ou excede o limite.", 413);
  if (!request.body || (advertised !== null && (!/^\d+$/.test(advertised) || Number(advertised) > limit))) {
    throw invalidSize();
  }
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel().catch(() => {});
      throw invalidSize();
    }
    chunks.push(value);
  }
  if (!size) throw invalidSize();
  return new Response(Buffer.concat(chunks, size), {
    headers: { "Content-Type": request.headers.get("content-type") },
  });
}

export async function GET(request) {
  const config = getAdminConfig();
  if (!config) return json({ error: "Painel indisponível." }, 503);
  if (!authorized(request, config)) return json({ error: "Entre para continuar." }, 401);
  try {
    return json(await getPublishedContent());
  } catch (error) {
    console.error("Falha ao ler o conteúdo publicado.", error);
    return json({ error: "Não foi possível carregar o conteúdo." }, 500);
  }
}

export async function POST(request) {
  const config = getAdminConfig();
  if (!config) return json({ error: "Painel indisponível." }, 503);
  if (request.headers.get("origin") !== config.origin) {
    return json({ error: "Abra o painel pelo endereço configurado." }, 403);
  }

  const contentType = request.headers.get("content-type") || "";
  const upload = contentType.startsWith("multipart/form-data;");
  const signedIn = authorized(request, config);
  if (upload && !signedIn) return json({ error: "Sua sessão expirou. Entre novamente." }, 401);
  if (!upload && !contentType.startsWith("application/json")) return json({ error: "Formato inválido." }, 415);

  try {
    const body = await boundedBody(request, upload ? publishLimit : 4096);
    if (upload) return json(await publishContent(await body.formData()));
    const { action, password } = (await body.json()) ?? {};
    if (action === "logout") return session(json({ ok: true }), config, false);
    if (action !== "login") return json({ error: "Operação inválida." }, 400);
    const status = checkPassword(password, config);
    if (status !== 200) {
      return json({ error: status === 429 ? "Muitas tentativas. Aguarde cinco minutos e tente novamente." : "Senha incorreta." }, status);
    }
    return session(json(await getPublishedContent()), config, true);
  } catch (error) {
    if (error instanceof PublishError) return json({ error: error.message }, error.status);
    if (error instanceof SyntaxError) return json({ error: "Envio inválido." }, 400);
    console.error("Falha na operação do painel.", error);
    return json({ error: "Não foi possível concluir a operação. Tente novamente." }, 500);
  }
}

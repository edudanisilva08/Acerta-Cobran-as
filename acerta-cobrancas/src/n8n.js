import { CONFIG } from "./config.js";

// Lê a resposta do Chat Trigger: JSON {"output": "..."} ou, no modo
// streaming, linhas JSON com {"type":"item","content":"..."}.
function extractReply(raw) {
  let data;
  try { data = JSON.parse(raw); } catch { data = null; }

  if (Array.isArray(data)) data = data[0];
  if (data && typeof data === "object") {
    const v = data.output ?? data.text ?? data.message;
    if (typeof v === "string" && v.trim()) return v.trim();
  }

  let out = "";
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    try {
      const ev = JSON.parse(line);
      if (ev && ev.type === "item" && typeof ev.content === "string") out += ev.content;
    } catch { /* ignora linhas que não são JSON */ }
  }
  return out.trim();
}

export async function sendToN8n(text, sessionId) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CONFIG.TIMEOUT_MS);
  try {
    const res = await fetch(CONFIG.N8N_CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "sendMessage", sessionId, chatInput: text }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const reply = extractReply(await res.text());
    if (!reply) throw new Error("Resposta vazia");
    return reply;
  } finally {
    clearTimeout(timer);
  }
}

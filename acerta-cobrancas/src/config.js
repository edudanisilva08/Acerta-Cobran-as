// CONFIGURAÇÃO — preencha estes campos para integrar.
export const CONFIG = {
  // URL de PRODUÇÃO do nó "Chat Trigger" do n8n (termina em /chat).
  // Exemplo: "https://SEU-N8N.exemplo.com/webhook/ID-DO-WEBHOOK/chat"
  N8N_CHAT_URL: "",

  // Nome de usuário do bot (ou conta) no Telegram, com ou sem @.
  // Exemplo: "AcertaCobrancasBot"
  TELEGRAM_USUARIO: "",
  // Opcional: parâmetro enviado ao bot quando a pessoa toca em "Iniciar".
  // Exemplo: "site". Deixe vazio se não for usar.
  TELEGRAM_START: "",

  // Primeira mensagem exibida ao abrir o chat do site.
  SAUDACAO: "Olá! Aqui é a Acerta Cobranças. Para começar, qual é o seu CPF?",

  // Tempo máximo de espera pela resposta do n8n.
  TIMEOUT_MS: 60000,
};

const user = String(CONFIG.TELEGRAM_USUARIO || "")
  .replace(/^@/, "")
  .replace(/[^A-Za-z0-9_]/g, "");

export const TELEGRAM_URL = user
  ? "https://t.me/" + user +
    (CONFIG.TELEGRAM_START ? "?start=" + encodeURIComponent(CONFIG.TELEGRAM_START) : "")
  : "#";

if (!user) console.warn("[Acerta] CONFIG.TELEGRAM_USUARIO está vazio: os botões de Telegram ainda não têm destino.");
if (!CONFIG.N8N_CHAT_URL) console.warn("[Acerta] CONFIG.N8N_CHAT_URL está vazio: o chat do site ainda não está ligado ao n8n.");

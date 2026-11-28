// CONFIGURAÇÃO — preencha estes campos para integrar.
export const CONFIG = {
  // URL de PRODUÇÃO do Webhook no n8n.
  N8N_CHAT_URL:
    import.meta.env.VITE_N8N_CHAT_URL || "https://v2.studio.yup.ai/yc-webhook-test/acerta-chat",

  // Primeira mensagem exibida ao abrir o chat do site.
  SAUDACAO: "Olá! Aqui é a Acerta Cobranças. Para começar, qual é o seu CPF?",

  // Tempo máximo de espera pela resposta do n8n.
  TIMEOUT_MS: 60000,
};

if (!CONFIG.N8N_CHAT_URL) {
  console.warn("[Acerta] N8N_CHAT_URL está vazio: o chat do site ainda não está ligado ao n8n.");
}

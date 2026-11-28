export const CONFIG = {
  N8N_CHAT_URL:
    import.meta.env.VITE_N8N_CHAT_URL || "https://v2.studio.yup.ai/yc-webhook-test/acerta-chat",
  SAUDACAO: "Olá! Aqui é a Acerta Cobranças. Para começar, qual é o seu CPF?",
  TIMEOUT_MS: 60000,
};
```[cite: 4]

### 2. Ajuste o `FALLBACK` no `src/components/Chat.jsx`

Troque a linha que ainda fala em Telegram por uma mensagem do próprio site:

```javascript
const FALLBACK =
  "Não consegui responder agora. Tente de novo em instantes ou entre em contato pelo site.";
```[cite: 2]

### 3. Faça o push no GitHub e acompanhe a Vercel

* Salve os arquivos e envie o commit para o repositório no GitHub.
* Vá na aba **Deployments** da Vercel e veja se o build terminou verde sem erro do Rollup.
* Abra `[https://acerta-cobrancas.vercel.app/](https://acerta-cobrancas.vercel.app/)`, clique em **Conversar agora** e teste enviar uma mensagem[cite: 2, 3].

Você já tem a URL do webhook do n8n pronta? Se quiser colar aqui como está o seu nó de **Webhook** e **Respond to Webhook** no n8n, já confiro se o formato da resposta bate com o `src/n8n.js`[cite: 5].

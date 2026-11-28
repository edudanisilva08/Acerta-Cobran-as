import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CONFIG } from "../config.js";
import { sendToN8n } from "../n8n.js";
import RichText from "./RichText.jsx";
import { AvatarIcon, CloseIcon, SendIcon } from "./icons.jsx";

const FALLBACK = "Não consegui responder agora. Tente de novo em instantes ou fale com a gente pelo Telegram.";

// Uma conversa nova a cada carga da página. O n8n usa este id para a memória.
const SESSION_ID =
  window.crypto && crypto.randomUUID
    ? crypto.randomUUID()
    : "s-" + Date.now() + "-" + Math.random().toString(16).slice(2);

export default function Chat({ open, onClose }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);

  const logRef = useRef(null);
  const inputRef = useRef(null);
  const nextId = useRef(0);
  const started = useRef(false);

  const push = (role, content) =>
    setMessages((m) => [...m, { id: nextId.current++, role, text: content }]);

  // Saudação na primeira abertura + foco no campo
  useEffect(() => {
    if (!open) return;
    if (!started.current) {
      started.current = true;
      push("bot", CONFIG.SAUDACAO);
    }
    inputRef.current?.focus();
  }, [open]);

  // Esc fecha
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Rola até a última mensagem
  useLayoutEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  // Altura automática do campo
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [text]);

  async function submit() {
    const value = text.trim();
    if (!value || busy) return;

    push("user", value);
    setText("");
    setBusy(true);

    if (!CONFIG.N8N_CHAT_URL) {
      push("bot", FALLBACK);
      setBusy(false);
      return;
    }

    setTyping(true);
    try {
      const reply = await sendToN8n(value, SESSION_ID);
      push("bot", reply);
    } catch (err) {
      console.error("[Acerta] Falha ao falar com o n8n:", err);
      push("bot", FALLBACK);
    } finally {
      setTyping(false);
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <section className="chat" role="dialog" aria-labelledby="chat-title" hidden={!open}>
      <div className="chat-head">
        <div className="avatar"><AvatarIcon /></div>
        <div className="grow">
          <div className="chat-title" id="chat-title">Acerta Cobranças</div>
          <div className="chat-sub">Atendimento a qualquer hora</div>
        </div>
        <button className="chat-close" type="button" aria-label="Fechar conversa" onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      <div className="chat-log" ref={logRef} role="log" aria-live="polite" aria-label="Mensagens da conversa">
        {messages.map((m) => (
          <div key={m.id} className={"bubble " + m.role}>
            {m.role === "bot" ? <RichText text={m.text} /> : m.text}
          </div>
        ))}
        {typing && (
          <div className="bubble bot typing" aria-label="Digitando">
            <i /><i /><i />
          </div>
        )}
      </div>

      <form
        className="chat-form"
        autoComplete="off"
        onSubmit={(e) => { e.preventDefault(); submit(); }}
      >
        <textarea
          className="chat-input"
          ref={inputRef}
          rows={1}
          placeholder="Escreva sua mensagem"
          aria-label="Sua mensagem"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button className="chat-send" type="submit" aria-label="Enviar mensagem" disabled={busy}>
          <SendIcon />
        </button>
      </form>
      <div className="chat-foot">Seus dados são tratados conforme a LGPD.</div>
    </section>
  );
}

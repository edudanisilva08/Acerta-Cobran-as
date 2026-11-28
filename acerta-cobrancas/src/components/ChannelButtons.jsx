import { TELEGRAM_URL } from "../config.js";
import { TelegramIcon, ChatIcon } from "./icons.jsx";

export default function ChannelButtons({ onOpenChat }) {
  return (
    <div className="btn-row">
      <a className="btn btn-tg" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
        <TelegramIcon />
        Falar pelo Telegram
      </a>
      <button className="btn btn-chat" type="button" onClick={(e) => onOpenChat(e.currentTarget)}>
        <ChatIcon />
        Conversar aqui no site
      </button>
    </div>
  );
}

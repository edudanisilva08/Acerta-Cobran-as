import { ChatIcon } from "./icons.jsx";

export default function ChannelButtons({ onOpenChat }) {
  return (
    <div className="btn-row">
      <button className="btn btn-chat" type="button" onClick={(e) => onOpenChat(e.currentTarget)}>
        <ChatIcon />
        Conversar aqui no site
      </button>
    </div>
  );
}

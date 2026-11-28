import ChannelButtons from "./ChannelButtons.jsx";

export default function Contact({ onOpenChat }) {
  return (
    <section className="wrap section contact" id="contato">
      <div className="contact-main">
        <h2>Fale com a gente</h2>
        <p>Escolha o canal. O atendimento funciona a qualquer hora.</p>
        <ChannelButtons onOpenChat={onOpenChat} />
      </div>
      
    </section>
  );
}

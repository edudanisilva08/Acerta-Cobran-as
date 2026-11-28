import { useCallback, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Steps from "./components/Steps.jsx";
import Payment from "./components/Payment.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Chat from "./components/Chat.jsx";
import { ChatIcon } from "./components/icons.jsx";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const launcherRef = useRef(null);
  const lastOpener = useRef(null);

  const openChat = useCallback((opener) => {
    lastOpener.current = opener || launcherRef.current;
    setChatOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setChatOpen(false);
    // devolve o foco a quem abriu o chat (ou ao botão flutuante)
    const el = lastOpener.current;
    const target = el && el !== launcherRef.current && document.body.contains(el) ? el : launcherRef.current;
    setTimeout(() => target?.focus(), 0);
  }, []);

  return (
    <>
      <Header />
      <main id="topo">
        <Hero onOpenChat={openChat} />
        <Steps />
        <Payment />
        <Faq />
        <Contact onOpenChat={openChat} />
      </main>
      <Footer />

      <button
        className="launcher"
        ref={launcherRef}
        type="button"
        hidden={chatOpen}
        onClick={(e) => openChat(e.currentTarget)}
      >
        <ChatIcon size={22} color="currentColor" />
        Conversar agora
      </button>

      <Chat open={chatOpen} onClose={closeChat} />
    </>
  );
}

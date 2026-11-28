import ChannelButtons from "./ChannelButtons.jsx";
import { CheckIcon } from "./icons.jsx";

const ITENS = ["CPF do titular da conta", "Data de nascimento do titular"];

export default function Hero({ onOpenChat }) {
  return (
    <section className="wrap hero">
      <div className="hero-copy">
        <h1>Negocie sua <span className="hl">conta de água em atraso</span></h1>
        <p className="lead">
          A Acerta Cobranças atende em nome da Águas da Serra e da Vale Verde Saneamento. Você confirma sua identidade, vê as condições da sua conta e combina o pagamento, a qualquer hora.
        </p>
        <ChannelButtons onOpenChat={onOpenChat} />
        <p className="hero-note">O atendimento é o mesmo nos dois canais.</p>
      </div>

      <aside className="panel hero-panel" aria-labelledby="em-maos">
        <h2 id="em-maos">Tenha em mãos</h2>
        <ul className="check-list">
          {ITENS.map((t) => (
            <li key={t}><CheckIcon />{t}</li>
          ))}
        </ul>
        <p className="panel-note">
          Nenhum valor ou detalhe da conta é mostrado antes dessa confirmação. Seus dados são tratados conforme a LGPD.
        </p>
      </aside>
    </section>
  );
}

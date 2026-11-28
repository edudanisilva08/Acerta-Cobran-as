const PASSOS = [
  ["Informe o CPF", "Pelo Telegram ou pelo chat do site. O CPF serve para localizar o seu cadastro."],
  ["Confirme que é o titular", "Pedimos a data de nascimento ou os primeiros dígitos do CPF. Sem essa confirmação, nenhuma informação da conta é mostrada."],
  ["Veja as condições e feche o acordo", "Mostramos as condições da empresa credora da sua conta. Se você aceitar, o acordo fica registrado."],
];

export default function Steps() {
  return (
    <section className="wrap section" id="como-funciona">
      <h2>Como funciona</h2>
      <p className="section-intro">O atendimento tem três etapas, sempre nesta ordem.</p>
      <ol className="steps">
        {PASSOS.map(([titulo, texto], i) => (
          <li key={titulo}>
            <span className="step-num" aria-hidden="true">{i + 1}</span>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </li>
        ))}
      </ol>
      <p className="steps-note">Tem conta com as duas empresas? Cada uma é atendida em uma conversa separada.</p>
    </section>
  );
}

const PERGUNTAS = [
  ["Quem é a Acerta Cobranças?", "Somos uma assessoria de cobrança. Atuamos em nome das empresas credoras Águas da Serra e Vale Verde Saneamento, para ajudar você a regularizar contas de água em atraso."],
  ["Por que pedem CPF e data de nascimento?", "O CPF localiza o seu cadastro. A data de nascimento, ou parte do CPF, confirma que quem está no atendimento é o titular. Enquanto a identidade não for confirmada, nenhum valor, empresa ou detalhe da dívida é mostrado."],
  ["Tenho contas com mais de uma empresa. O que acontece?", "Cada empresa é atendida em uma conversa separada. Em cada conversa você vê somente a conta da empresa que originou aquele contato."],
  ["Já paguei essa conta. E agora?", "Avise no atendimento. O caso é registrado e encaminhado a um atendente, que confere o pagamento e retorna para você."],
  ["Quero falar com uma pessoa ou contestar a cobrança.", "Peça no atendimento. O caso é registrado e passa para um atendente, com o resumo do que já foi conversado. Se for uma contestação, o atendente assume o caso."],
  ["Como é o tratamento durante o atendimento?", "Respeitoso. Não fazemos ameaças, não constrangemos e não pressionamos ninguém, conforme o Código de Defesa do Consumidor."],
];

export default function Faq() {
  return (
    <section className="wrap section faq" id="duvidas">
      <div className="faq-intro">
        <h2>Dúvidas</h2>
        <p>Não achou sua pergunta? Escreva no atendimento e um atendente responde.</p>
      </div>
      <div className="faq-list">
        {PERGUNTAS.map(([pergunta, resposta]) => (
          <details key={pergunta}>
            <summary>{pergunta}</summary>
            <p>{resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

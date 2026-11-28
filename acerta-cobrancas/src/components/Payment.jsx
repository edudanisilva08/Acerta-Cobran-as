const LINHAS = [
  ["Águas da Serra", "Parcelamento, com entrada mínima e número máximo de parcelas definidos pela empresa."],
  ["Vale Verde Saneamento", "Somente à vista, com desconto."],
];

export default function Payment() {
  return (
    <section className="wrap section" id="pagamento">
      <h2>Formas de pagamento</h2>
      <p className="section-intro">As condições mudam conforme a empresa credora da conta.</p>
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th scope="col">Empresa</th>
              <th scope="col">Como pode pagar</th>
            </tr>
          </thead>
          <tbody>
            {LINHAS.map(([empresa, como]) => (
              <tr key={empresa}>
                <td>{empresa}</td>
                <td>{como}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="table-note">Valores, descontos e prazos aparecem no atendimento, depois da confirmação de identidade.</p>
    </section>
  );
}

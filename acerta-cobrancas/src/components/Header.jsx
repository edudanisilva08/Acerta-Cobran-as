import { LogoIcon } from "./icons.jsx";

const LINKS = [
  ["#como-funciona", "Como funciona"],
  ["#pagamento", "Pagamento"],
  ["#duvidas", "Dúvidas"],
  ["#contato", "Contato"],
];

export default function Header() {
  return (
    <div className="wrap">
      <header className="site-header">
        <a className="brand" href="#topo" aria-label="Acerta Cobranças, início">
          <LogoIcon />
          <span className="brand-name">Acerta <span>Cobranças</span></span>
        </a>
        <nav className="nav" aria-label="Seções da página">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </header>
    </div>
  );
}

import { Fragment } from "react";

// Texto simples, **negrito** e links. Nunca insere HTML.
const RE = /(\*\*[^*\n]+\*\*|https?:\/\/[^\s<>"']+)/g;

function parse(text) {
  const nodes = [];
  let last = 0;
  let m;
  RE.lastIndex = 0;
  while ((m = RE.exec(text)) !== null) {
    const token = m[0];
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (token.startsWith("**")) {
      nodes.push(<strong key={m.index}>{token.slice(2, -2)}</strong>);
      last = m.index + token.length;
    } else {
      const url = token.replace(/[.,;:!?)\]]+$/, "");
      nodes.push(
        <a key={m.index} href={url} target="_blank" rel="noopener noreferrer">{url}</a>
      );
      last = m.index + url.length;
      RE.lastIndex = last;
    }
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function RichText({ text }) {
  return parse(text).map((n, i) => <Fragment key={i}>{n}</Fragment>);
}

import { ConnectButton, useAiConnect } from '@tensorpass/aiconnect-react';
import { describeConnection } from '../config/tensorpass';

export function ScrollNav() {
  const { state } = useAiConnect();
  const summary = describeConnection(state);

  return (
    <header className="tp-nav">
      <a className="tp-nav__brand" href="#abertura" aria-label="Voltar ao início">
        <span className="tp-nav__dot" data-tone={summary.tone} aria-hidden="true" />
        <span className="tp-nav__wordmark">TensorPass</span>
        <span className="tp-nav__sub">AI Connect</span>
      </a>

      <nav className="tp-nav__links" aria-label="Seções principais">
        <a href="#arquitetura">Arquitetura</a>
        <a href="#provedores">Provedores</a>
        <a href="#laboratorio">Chat ao vivo</a>
        <a href="#integracao">Integração</a>
      </nav>

      <div className="tp-nav__action">
        <ConnectButton className="tp-nav-connect" />
      </div>
    </header>
  );
}

import { useEffect, useRef } from 'react';
import { AiChatInline, AiChatPopup, ConnectButton, useAiConnect } from '@tensorpass/aiconnect-react';
import type { AiModuleHandle } from '@tensorpass/aiconnect-react';
import { CodeBlock } from './components/CodeBlock';
import { ScrollNav } from './components/ScrollNav';
import { SignalAperture } from './components/SignalAperture';
import {
  CHAT_SUGGESTIONS,
  CHAT_SYSTEM_PROMPT,
  CHAT_TOOL_LABELS,
  DEPLOY_DOMAIN,
  TENSORPASS_SITE_KEY,
  WELL_KNOWN_LINE,
  demoTools,
  describeConnection,
} from './config/tensorpass';

const PROVIDERS = [
  {
    name: 'ChatGPT',
    via: 'AI Wallet',
    description: 'Usa a assinatura que o visitante já paga, no desktop ou no app móvel.',
    accent: 'cyan',
  },
  {
    name: 'Claude',
    via: 'AI Wallet',
    description: 'Respostas em streaming direto para a interface, sem passar pelo seu servidor.',
    accent: 'ink',
  },
  {
    name: 'Gemini',
    via: 'AI Wallet',
    description: 'A mesma interface do SDK atende qualquer provedor configurado na carteira.',
    accent: 'cyan',
  },
  {
    name: 'Grok',
    via: 'AI Wallet',
    description: 'Alternância transparente feita pelo próprio visitante na janela de conexão.',
    accent: 'ink',
  },
  {
    name: 'OpenRouter',
    via: 'Carteira ou Web',
    description: 'Login direto no navegador, usando os créditos do próprio visitante.',
    accent: 'cyan',
  },
  {
    name: 'Respostas grátis',
    via: 'Site key pública',
    description: '3 respostas em 24h por site sem exigir instalação ou cadastro prévio.',
    accent: 'ink',
  },
];

const CODE_INSTALL = `npm install @tensorpass/aiconnect @tensorpass/aiconnect-react`;

const CODE_PROVIDER = `import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY,
});

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <AiConnectProvider client={client} locale="en">
      {children}
    </AiConnectProvider>
  );
}`;

const CODE_CHAT = `import { AiChatInline } from '@tensorpass/aiconnect-react';

<AiChatInline
  system="Responda perguntas sobre este site em português."
  tools={demoTools}
  suggestions={[
    'Como o AI Connect funciona sem chave no servidor?',
    'Quais contas de IA os visitantes podem usar?',
  ]}
  credit
/>`;

const CODE_WELL_KNOWN = `# public/.well-known/tensorpass-site.txt
${WELL_KNOWN_LINE}`;

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const chatRef = useRef<AiModuleHandle | null>(null);
  const { state } = useAiConnect();
  const status = describeConnection(state);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !window.ScrollCraft) return;
    const instance = window.ScrollCraft.mount(el, { lerp: 0.16 });
    return () => {
      instance?.destroy?.();
    };
  }, []);

  const askInLiveChat = (question: string) => {
    const target = document.getElementById('laboratorio');
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      chatRef.current?.ask(question);
    }, 380);
  };

  return (
    <div ref={rootRef} className="tp-app">
      <div data-sc-progress aria-hidden="true" />
      <div className="sc-grain" aria-hidden="true" />
      <ScrollNav />

      <main>
        {/* ATO 1: Hero dimensional em camadas (parallax + SignalAperture) */}
        <section
          id="abertura"
          data-sc-act="pin"
          data-sc-span="1.85"
          data-sc-drift="#07090d"
          className="tp-hero"
        >
          <div data-sc-stage className="tp-hero__stage">
            <div className="tp-hero__backdrop" data-sc-parallax="-0.14" aria-hidden="true" />
            <div className="tp-hero__aperture" data-sc-parallax="0.08">
              <SignalAperture state={state} variant="hero" className="tp-aperture-canvas" />
            </div>
            <div className="tp-hero__foreground-grid" data-sc-parallax="0.2" aria-hidden="true" />
            <div className="sc-scrim sc-scrim--lead" aria-hidden="true" />

            <div className="tp-hero__content">
              <div className="tp-hero__status" data-tone={status.tone}>
                <span className="tp-hero__status-dot" aria-hidden="true" />
                <span>{status.badge}</span>
              </div>

              <h1 className="sc-display sc-display--xl tp-hero__title">
                A inteligência do seu site na conta do visitante.
              </h1>

              <p className="sc-lede tp-hero__lede">
                Sem custo por resposta. Sem chave de API no servidor. Um chat real integrado com{' '}
                <code>@tensorpass/aiconnect-react</code> pronto para testar agora.
              </p>

              <div className="tp-hero__actions">
                <a className="tp-btn tp-btn--primary" href="#laboratorio">
                  Testar o chat ao vivo
                </a>
                <a className="tp-btn tp-btn--ghost" href="#integracao">
                  Ver integração oficial
                </a>
              </div>
            </div>

            <aside className="tp-hero__hud" aria-label="Estado da conexão AI Connect">
              <span className="tp-hud__label">Estado em tempo real</span>
              <strong className="tp-hud__title">{status.title}</strong>
              <p className="tp-hud__detail">{status.detail}</p>
              <span className="tp-hud__key">{TENSORPASS_SITE_KEY}</span>
            </aside>
          </div>
        </section>

        {/* ATO 2: Tensão (pin + tipografia cinética linha a linha) */}
        <section
          data-sc-act="pin"
          data-sc-span="2.35"
          data-sc-drift="#0b0e14"
          className="tp-tension"
        >
          <div data-sc-stage className="tp-tension__stage">
            <div className="tp-tension__horizon" aria-hidden="true" />

            <div className="sc-copy sc-copy--center tp-tension__copy" data-sc-cue="0.06 0.48 0.25 0.28">
              <h2 className="sc-display sc-display--lg" data-sc-kinetic="lines">
                Colocar uma chave de API no seu servidor transforma cada visita em risco de custo.
              </h2>
            </div>

            <div className="sc-copy sc-copy--center tp-tension__copy" data-sc-cue="0.46 0.94 0.26 0.2">
              <h2 className="sc-display sc-display--lg" data-sc-kinetic="lines">
                Rate-limit, abuso e faturas imprevisíveis não deveriam travar uma boa ideia.
              </h2>
            </div>
          </div>
        </section>

        {/* ATO 3: Virada (reveal iris + composição assimétrica) */}
        <section
          id="arquitetura"
          data-sc-act="pin"
          data-sc-span="1.9"
          data-sc-drift="#080c12"
          className="tp-turn"
        >
          <div data-sc-stage className="tp-turn__stage">
            <div className="tp-turn__grid">
              <div className="tp-turn__text" data-sc-cue="0.08 0.96 0.2 0.15">
                <h2 className="sc-display sc-display--md">
                  Inverta a direção da credencial.
                </h2>
                <p className="sc-body tp-turn__body">
                  Em vez de o seu backend pagar por cada token, o SDK envia a pergunta para a AI Wallet ou para a conta web escolhida pelo visitante. A resposta volta em streaming direto para esta página.
                </p>

                <dl className="tp-flow-steps">
                  <div>
                    <dt>1. Página</dt>
                    <dd>Expõe o chat e as ferramentas via <code>AiConnectProvider</code> e <code>ToolSource</code>.</dd>
                  </div>
                  <div>
                    <dt>2. Carteira ou Conta Web</dt>
                    <dd>Mantém a credencial protegida fora do código do site e autoriza o domínio.</dd>
                  </div>
                  <div>
                    <dt>3. Resposta em Streaming</dt>
                    <dd>O modelo lê o contexto autorizado e devolve a resposta diretamente ao navegador.</dd>
                  </div>
                </dl>
              </div>

              <div
                className="tp-turn__diagram"
                data-sc-reveal="iris"
                data-sc-reveal-at="0.08 0.58"
                aria-label="Diagrama da arquitetura Zero-Key"
              >
                <div className="tp-arch-node">
                  <span>Seu site</span>
                  <strong>rf-morais.github.io/tensorpass-demo</strong>
                  <small>Site key pública (tpk_*)</small>
                </div>
                <div className="tp-arch-link" aria-hidden="true">
                  <span className="tp-arch-link__line" />
                  <span className="tp-arch-link__tag">Sem chave privada</span>
                </div>
                <div className="tp-arch-node tp-arch-node--accent">
                  <span>AI Wallet / Conta Web</span>
                  <strong>Credencial do visitante</strong>
                  <small>Aprova e assina cada requisição</small>
                </div>
                <div className="tp-arch-link" aria-hidden="true">
                  <span className="tp-arch-link__line" />
                  <span className="tp-arch-link__tag">Streaming direto</span>
                </div>
                <div className="tp-arch-node">
                  <span>Provedor de IA</span>
                  <strong>ChatGPT · Claude · Gemini · OpenRouter</strong>
                  <small>Consome apenas o plano do próprio visitante</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ATO 4: Substância (trilho horizontal pan + tilt sutil no desktop) */}
        <section
          id="provedores"
          data-sc-act="pan"
          data-sc-span="2.4"
          data-sc-drift="#090b10"
          className="tp-providers"
        >
          <div data-sc-stage className="tp-providers__stage">
            <div className="tp-providers__header">
              <h2 className="sc-display sc-display--md">
                Uma integração. Todos os caminhos de entrada.
              </h2>
              <p className="sc-body">
                Funciona com extensões de desktop, app móvel, login web e respostas gratuitas habilitadas pela site key.
              </p>
            </div>

            <div className="tp-providers__viewport">
              <div data-sc-pan="0.08" className="tp-rail">
                {PROVIDERS.map((item) => (
                  <article
                    key={item.name}
                    className={`tp-provider-card tp-provider-card--${item.accent}`}
                    data-sc-tilt="5"
                  >
                    <span className="tp-provider-card__via">{item.via}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ATO 5: O PICO — Laboratório Vivo AI Connect */}
        <section
          id="laboratorio"
          data-sc-act="flow"
          data-sc-drift="#070a10"
          data-sc-spotlight
          className="tp-peak"
        >
          <div className="tp-peak__bg" aria-hidden="true">
            <SignalAperture state={state} variant="stage" className="tp-aperture-canvas" />
          </div>

          <div className="sc-wrap tp-peak__inner">
            <div className="tp-peak__header" data-sc-in>
              <span className="tp-label">Laboratório ao vivo</span>
              <h2 className="sc-display sc-display--lg">
                Converse com o AI Connect agora.
              </h2>
              <p className="sc-body">
                Este é o módulo oficial <code>AiChatInline</code> rodando com a site key{' '}
                <code>{TENSORPASS_SITE_KEY}</code>. Sem carteira instalada, você já tem respostas gratuitas em 24h ou pode conectar sua própria conta.
              </p>
            </div>

            <div className="tp-peak__workspace" data-sc-in>
              <div className="tp-peak__chat-shell">
                <AiChatInline
                  ref={chatRef}
                  system={CHAT_SYSTEM_PROMPT}
                  tools={demoTools}
                  title="Assistente TensorPass"
                  intro="Pergunte sobre a arquitetura, os provedores ou peça o código de integração."
                  placeholder="Digite sua pergunta em português..."
                  suggestions={CHAT_SUGGESTIONS}
                  toolLabels={CHAT_TOOL_LABELS}
                  credit
                  footer={
                    <span className="tp-chat-footer-note">
                      Chat real via SDK · Ferramentas locais de demonstração
                    </span>
                  }
                />
              </div>

              <aside className="tp-peak__aside">
                <div className="tp-status-panel" data-tone={status.tone}>
                  <span className="tp-status-panel__label">Conexão atual</span>
                  <strong>{status.title}</strong>
                  <p>{status.detail}</p>
                  <div className="tp-status-panel__cta">
                    <ConnectButton />
                  </div>
                </div>

                <div className="tp-prompts-panel">
                  <span className="tp-prompts-panel__label">Disparos rápidos</span>
                  <div className="tp-prompts-panel__list">
                    {CHAT_SUGGESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        className="tp-prompt-chip"
                        onClick={() => askInLiveChat(question)}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="tp-boundary-note">
                  <strong>Transparência da demonstração</strong>
                  <p>
                    A conexão, o streaming e as respostas gratuitas vêm diretamente do SDK oficial{' '}
                    <code>@tensorpass/aiconnect</code>. As 3 ferramentas consultadas pelo chat rodam em memória no navegador apenas para ilustrar tool calling sem depender de servidor externo.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ATO 6: Resolução (integração oficial + verificação well-known + magnet CTA) */}
        <section
          id="integracao"
          data-sc-act="flow"
          data-sc-drift="#080a0f"
          className="tp-integration"
        >
          <div className="sc-wrap">
            <div className="tp-integration__head" data-sc-in>
              <h2 className="sc-display sc-display--md">
                Pronto para publicar e verificar no Explore.
              </h2>
              <p className="sc-body">
                A integração segue exatamente o repositório oficial{' '}
                <a href="https://github.com/tensorpass/aiconnect" target="_blank" rel="noreferrer">
                  tensorpass/aiconnect
                </a>
                . O arquivo de propriedade do domínio já está incluído em{' '}
                <code>public/.well-known/tensorpass-site.txt</code> para{' '}
                <a href={DEPLOY_DOMAIN} target="_blank" rel="noreferrer">
                  {DEPLOY_DOMAIN}
                </a>
                .
              </p>
            </div>

            <div className="tp-code-grid" data-sc-stagger="80">
              <CodeBlock
                title="1. Instalação"
                caption="React 19+ / Vite"
                code={CODE_INSTALL}
                language="bash"
              />
              <CodeBlock
                title="2. Verificação de domínio"
                caption="public/.well-known/tensorpass-site.txt"
                code={CODE_WELL_KNOWN}
                language="text"
              />
              <CodeBlock
                title="3. Provider oficial"
                caption="src/main.tsx"
                code={CODE_PROVIDER}
                language="tsx"
              />
              <CodeBlock
                title="4. Chat integrado"
                caption="src/App.tsx"
                code={CODE_CHAT}
                language="tsx"
              />
            </div>

            <div className="tp-close-plate" data-sc-in>
              <div>
                <h3 className="sc-display sc-display--md">
                  Sua próxima interface de IA não precisa de uma fatura por pergunta.
                </h3>
                <p className="sc-body">
                  Volte ao laboratório para testar o fluxo completo ou consulte a documentação oficial da TensorPass.
                </p>
              </div>
              <div className="tp-close-plate__actions">
                <a className="tp-btn tp-btn--primary" href="#laboratorio" data-sc-magnet="0.24">
                  Voltar ao chat ao vivo
                </a>
                <a
                  className="tp-btn tp-btn--ghost"
                  href="https://tensorpass.app/docs"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ler documentação
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="tp-footer">
        <div className="sc-wrap tp-footer__inner">
          <div>
            <strong>TensorPass AI Connect · Demonstração</strong>
            <span>Preparado para {DEPLOY_DOMAIN}</span>
          </div>
          <div className="tp-footer__links">
            <a href="https://tensorpass.app" target="_blank" rel="noreferrer">
              tensorpass.app
            </a>
            <a href="https://tensorpass.app/docs" target="_blank" rel="noreferrer">
              Docs
            </a>
            <a href="https://github.com/tensorpass/aiconnect" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={`${import.meta.env.BASE_URL}.well-known/tensorpass-site.txt`} target="_blank" rel="noreferrer">
              .well-known
            </a>
          </div>
        </div>
      </footer>

      {/* Popup flutuante oficial opcional para acessar o chat de qualquer ponto do scroll */}
      <AiChatPopup
        system={CHAT_SYSTEM_PROMPT}
        tools={demoTools}
        title="TensorPass AI Connect"
        placeholder="Pergunte algo rápido..."
        suggestions={CHAT_SUGGESTIONS}
        toolLabels={CHAT_TOOL_LABELS}
        launcherLabel="Abrir AI Connect"
        credit
      />
    </div>
  );
}

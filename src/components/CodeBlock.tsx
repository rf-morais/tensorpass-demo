import { useState } from 'react';

interface CodeBlockProps {
  title: string;
  caption?: string;
  code: string;
  language?: string;
}

export function CodeBlock({ title, caption, code, language = 'tsx' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="tp-code-card">
      <header className="tp-code-card__head">
        <div>
          <span className="tp-code-card__title">{title}</span>
          {caption ? <span className="tp-code-card__caption">{caption}</span> : null}
        </div>
        <button
          type="button"
          className="tp-copy-btn"
          onClick={handleCopy}
          aria-label={`Copiar código de ${title}`}
        >
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </header>
      <pre className="tp-code-card__pre" data-lang={language}>
        <code>{code}</code>
      </pre>
    </article>
  );
}

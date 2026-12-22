import { AiConnect } from '@tensorpass/aiconnect';
import type { ConnectionState, ToolSource } from '@tensorpass/aiconnect';

// Chave pública oficial (tpk_*) fornecida para este site.
// Lê primeiro de VITE_TENSORPASS_SITE_KEY (.env.local / painel da Netlify),
// com fallback explícito para a mesma chave pública para garantir funcionamento em qualquer build.
export const TENSORPASS_SITE_KEY =
  import.meta.env.VITE_TENSORPASS_SITE_KEY?.trim() || 'tpk_6wSRA7UkUTVWoPgqnnslbwtA';

export const DEPLOY_DOMAIN = 'https://rf-morais.github.io/tensorpass-demo';
export const WELL_KNOWN_LINE = `tensorpass-key=${TENSORPASS_SITE_KEY}`;

export const aiConnectClient = new AiConnect({
  siteKey: TENSORPASS_SITE_KEY,
});

export const CHAT_SYSTEM_PROMPT = `Você é o assistente técnico integrado à demonstração oficial do TensorPass AI Connect no site rf-morais.github.io/tensorpass-demo.
Responda sempre em português do Brasil, de forma clara, direta e objetiva.
Use as ferramentas locais disponíveis (get_site_overview, get_supported_providers, get_integration_snippet) sempre que o visitante perguntar sobre arquitetura, provedores suportados, custos, privacidade, site key ou como integrar o SDK em React.
Deixe transparente que as ferramentas locais fornecem dados estáticos desta demonstração no navegador, sem backend próprio.`;

export const CHAT_SUGGESTIONS = [
  'Como o AI Connect funciona sem chave no servidor?',
  'Quais contas de IA os visitantes podem usar?',
  'Me mostre o código de integração em React 19.',
  'Como funciona a verificação no Explore da TensorPass?',
];

export const CHAT_TOOL_LABELS: Record<string, string> = {
  get_site_overview: 'Consultando arquitetura da demonstração',
  get_supported_providers: 'Listando provedores suportados',
  get_integration_snippet: 'Carregando snippet oficial React 19',
};

const SITE_FACTS = {
  site: 'TensorPass AI Connect · Demonstração ao Vivo',
  domain: DEPLOY_DOMAIN,
  siteKeyPrefix: 'tpk_6wSRA7UkUTVWoPgqnnslbwtA',
  verificationFile: '/.well-known/tensorpass-site.txt',
  verificationContent: WELL_KNOWN_LINE,
  stack: ['React 19', 'Vite', 'TypeScript', '@tensorpass/aiconnect', '@tensorpass/aiconnect-react'],
  keyBenefits: [
    'O site não paga por resposta da IA e não armazena chaves de provedores.',
    'As credenciais ficam na carteira do visitante (AI Wallet) ou na conta web escolhida.',
    'Com a site key pública, visitantes sem carteira recebem 3 respostas gratuitas em 24h por site.',
    'A verificação em /.well-known/tensorpass-site.txt habilita a listagem no Explore da TensorPass.',
  ],
  demoBoundary:
    'O chat é real via @tensorpass/aiconnect-react. As ferramentas (get_site_overview, get_supported_providers, get_integration_snippet) são locais em memória no navegador, criadas para demonstrar tool calling sem exigir um servidor MCP externo.',
};

const PROVIDERS_DATA = [
  {
    name: 'ChatGPT',
    via: 'AI Wallet (extensão desktop ou app TensorPass no iOS/Android)',
    note: 'Usa a assinatura que o visitante já paga.',
  },
  {
    name: 'Claude',
    via: 'AI Wallet',
    note: 'Credencial permanece protegida na carteira do visitante.',
  },
  {
    name: 'Gemini',
    via: 'AI Wallet',
    note: 'Respostas chegam em streaming direto para a interface do site.',
  },
  {
    name: 'Grok',
    via: 'AI Wallet',
    note: 'Integrado pela mesma interface padrão do SDK.',
  },
  {
    name: 'OpenRouter',
    via: 'AI Wallet ou login web direto no navegador',
    note: 'Funciona mesmo sem a extensão instalada, usando créditos do visitante.',
  },
  {
    name: 'TensorPass Plan',
    via: 'Login web com site key pública',
    note: 'Habilitado automaticamente quando o site informa uma siteKey tpk_*.',
  },
  {
    name: 'Respostas gratuitas',
    via: 'Site key pública (sem instalar nada e sem login)',
    note: '3 respostas em 24 horas por visitante e por site antes de convidar para conectar.',
  },
];

const SNIPPETS: Record<string, string> = {
  install: 'npm install @tensorpass/aiconnect @tensorpass/aiconnect-react',
  provider: `import { AiConnect } from '@tensorpass/aiconnect';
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
}`,
  inline: `import { AiChatInline } from '@tensorpass/aiconnect-react';

<AiChatInline
  system="Você ajuda visitantes deste site."
  suggestions={['Como isso funciona?']}
  credit
/>`,
  wellknown: `# public/.well-known/tensorpass-site.txt
${WELL_KNOWN_LINE}`,
};

// ToolSource local demonstrativo seguindo exatamente o contrato oficial de @tensorpass/aiconnect.
export const demoTools: ToolSource = {
  async listTools() {
    return [
      {
        name: 'get_site_overview',
        description:
          'Retorna a arquitetura real desta demonstração, a stack usada, o arquivo de verificação e o limite entre SDK real e demo local.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'get_supported_providers',
        description:
          'Lista as contas e caminhos de acesso suportados pelo TensorPass AI Connect (ChatGPT, Claude, Gemini, Grok, OpenRouter, TensorPass e respostas gratuitas).',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'get_integration_snippet',
        description:
          'Retorna o código oficial de integração do TensorPass AI Connect para um tópico específico.',
        inputSchema: {
          type: 'object',
          properties: {
            topic: {
              type: 'string',
              enum: ['install', 'provider', 'inline', 'wellknown'],
              description: 'Qual trecho de código consultar: install, provider, inline ou wellknown.',
            },
          },
          required: ['topic'],
        },
      },
    ];
  },
  async callTool(name: string, args: Record<string, unknown>) {
    if (name === 'get_site_overview') {
      return JSON.stringify(SITE_FACTS, null, 2);
    }
    if (name === 'get_supported_providers') {
      return JSON.stringify({ providers: PROVIDERS_DATA }, null, 2);
    }
    if (name === 'get_integration_snippet') {
      const topic = typeof args.topic === 'string' ? args.topic : 'provider';
      const code = SNIPPETS[topic] ?? SNIPPETS.provider;
      return JSON.stringify({ topic, code }, null, 2);
    }
    throw new Error(`Ferramenta desconhecida: ${name}`);
  },
};

export interface ConnectionSummary {
  badge: string;
  title: string;
  detail: string;
  tone: 'idle' | 'active' | 'busy' | 'warn';
}

export function describeConnection(state: ConnectionState): ConnectionSummary {
  switch (state.status) {
    case 'checking':
      return {
        badge: 'Verificando ambiente',
        title: 'Procurando AI Wallet',
        detail: 'Checando extensão no navegador ou sessão web salva.',
        tone: 'busy',
      };
    case 'connected': {
      const accountName = state.account || 'Conta conectada';
      return {
        badge: 'Conectado ao vivo',
        title: accountName,
        detail: 'As respostas do chat rodam diretamente na sua conta de IA.',
        tone: 'active',
      };
    }
    case 'signingIn':
    case 'connecting':
      return {
        badge: 'Aguardando aprovação',
        title: 'Finalizando conexão',
        detail: 'Confirme na janela da carteira ou do provedor selecionado.',
        tone: 'busy',
      };
    case 'noWallet': {
      const free = 'free' in state ? state.free : undefined;
      if (free && 'left' in free && typeof free.left === 'number' && free.left > 0) {
        return {
          badge: `${free.left} resposta${free.left === 1 ? '' : 's'} grátis em 24h`,
          title: 'Pronto para testar sem login',
          detail: 'Use as respostas gratuitas via site key ou conecte sua própria conta.',
          tone: 'active',
        };
      }
      return {
        badge: 'Sem carteira detectada',
        title: 'Conecte uma conta para continuar',
        detail: 'Instale a AI Wallet, entre com OpenRouter ou use o plano TensorPass.',
        tone: 'idle',
      };
    }
    case 'disconnected':
      return {
        badge: 'AI Wallet detectada',
        title: 'Pronta para conectar',
        detail: 'Clique para autorizar este site na sua carteira de IA.',
        tone: 'idle',
      };
    case 'error':
      return {
        badge: 'Atenção na conexão',
        title: 'Falha ao conectar',
        detail: state.message || 'Tente novamente para restaurar a conexão.',
        tone: 'warn',
      };
    default:
      return {
        badge: 'AI Connect ativo',
        title: 'Pronto para uso',
        detail: 'Site key pública configurada neste ambiente.',
        tone: 'idle',
      };
  }
}

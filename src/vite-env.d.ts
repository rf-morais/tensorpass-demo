/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TENSORPASS_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface ScrollCraftInstance {
  destroy?: () => void;
  layout?: () => void;
  read?: () => void;
}

interface ScrollCraftGlobal {
  mount: (root?: HTMLElement | string | Document, opts?: { lerp?: number }) => ScrollCraftInstance;
}

declare global {
  interface Window {
    ScrollCraft?: ScrollCraftGlobal;
  }
}

export {};

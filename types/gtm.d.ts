// Global type augmentation for GTM dataLayer and GA4 gtag
// This must live in a .d.ts file (not a "use client" module)
// so it is treated as ambient and doesn't conflict with itself.
declare global {
  interface Window {
    dataLayer: Record<string, any>[];
    gtag: (...args: any[]) => void;
  }
}

export {};

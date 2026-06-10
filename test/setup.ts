import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

window.matchMedia = window.matchMedia || ((query: string) => ({
  matches: false, media: query, onchange: null,
  addEventListener: vi.fn(), removeEventListener: vi.fn(),
  addListener: vi.fn(), removeListener: vi.fn(), dispatchEvent: vi.fn(),
})) as unknown as typeof window.matchMedia;

window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
window.HTMLMediaElement.prototype.pause = vi.fn();
globalThis.IntersectionObserver = class {
  observe = vi.fn(); unobserve = vi.fn(); disconnect = vi.fn();
} as unknown as typeof IntersectionObserver;

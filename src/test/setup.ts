import "@testing-library/jest-dom/vitest";
import type {} from "vitest/jsdom";

// Use browser storage from jsdom even when Node provides its own global.
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  writable: true,
  value: jsdom.window.localStorage
});

if (!window.PointerEvent) {
  window.PointerEvent = MouseEvent as unknown as typeof PointerEvent;
}

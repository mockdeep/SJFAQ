/// <reference types="vitest/globals" />

beforeEach(() => {
  document.body.textContent = "";

  expect.hasAssertions();

  Object.defineProperty(navigator, "serviceWorker", {
    configurable: true,
    value: { register: vi.fn<() => Promise<void>>() },
  });
});

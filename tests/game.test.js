"use strict";

const fs = require("fs");
const vm = require("vm");
const SnakeEngine = require("../snake/js/engine");
const source = fs.readFileSync(require.resolve("../snake/js/game"), "utf8");

test.each([0, 350])("opens one window when fullscreen is rejected after %i ms", async (delay) => {
  vi.useFakeTimers();
  try {
    const { setTimeout, clearTimeout } = globalThis;
    const create = vi.fn();
    const target = {
      requestFullscreen: () =>
        new Promise((_, reject) => setTimeout(() => reject(new Error("Denied")), delay))
    };
    const browser = {
      SnakeEngine,
      document: { getElementById: () => target },
      chrome: {
        runtime: { getURL: () => "chrome-extension://test/main.html" },
        windows: { create }
      },
      setTimeout,
      clearTimeout
    };
    vm.runInNewContext(source, browser);
    browser.toggleFullscreen();
    await vi.runAllTimersAsync();
    expect(create).toHaveBeenCalledTimes(1);
  } finally {
    vi.useRealTimers();
  }
});

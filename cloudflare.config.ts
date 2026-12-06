/**
 * The Holy Bible — Cloudflare Workers + Workers Static Assets + D1 Configuration
 * Zero local node_modules required (uses globally installed `cf` CLI).
 *
 * Build & deploy:
 *   node scripts/build-cloudflare.mjs
 *   cf deploy --prebuilt
 */
export default {
  accountId: "64f8b22a80379bb6122475ad1375ba93",
  worker: {
    name: "the-holy-bible",
    compatibilityDate: "2026-09-30",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./worker/index.js",
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
      runWorkerFirst: ["/api/*"],
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        headSamplingRate: 1,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.1,
      },
    },
    env: {
      ASSETS: {
        type: "assets",
      },
      DB: {
        type: "d1",
        name: "holy-bible-db",
        id: "e46d1143-7419-4974-b2e8-9467decc5e3f",
      },
    },
  },
};

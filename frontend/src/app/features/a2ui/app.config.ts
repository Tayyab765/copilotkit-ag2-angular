// src/app/app.config.ts on the A2UI page: the provideCopilotKit call is verbatim apart from the CHANGED line.
// https://docs.copilotkit.ai/angular/ag2/generative-ui/a2ui
// HARNESS: src/main.ts applies it at the app root on the A2UI demo URL only, so the other pages' agents
// don't get this catalog.
import { ApplicationConfig } from "@angular/core"; // ADDED: the page shows only the provideCopilotKit call
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: no import on the page
import { productCatalog } from "./product-catalog"; // ADDED: `productCatalog` is never defined on the page (FINDINGS.md #8)

export const appConfig: ApplicationConfig = { // ADDED: see above
  providers: [ // ADDED: see above
provideCopilotKit({
  runtimeUrl: "http://localhost:8410/api/copilotkit", // CHANGED: doc says "/api/copilotkit" (relative, ng serve has no proxy); runtime on 8410
  a2ui: {
    catalog: productCatalog,
    recovery: { showAfterMs: 2_000, showAfterAttempts: 2 },
  },
}),
  ], // ADDED: see above
}; // ADDED: see above

// Doc: https://docs.copilotkit.ai/ag2/generative-ui/components/theming, "What is this?", Angular tab
// (src/app/app.config.ts): the provideGenerativeUI call with `theme`, verbatim. The providers around it are the
// Standard catalog page's.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8412/api/copilotkit" }), // ADDED: AG2 runtime on 8412
    provideGenerativeUI({
      ui: standardUI,
      theme: {
        "--a2ui-color-accent": "#d97706",
        "--a2ui-font-family": "Inter, sans-serif",
        "--a2ui-radius-md": "10px",
      },
    }),
  ],
};

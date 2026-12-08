// Doc: https://docs.copilotkit.ai/ag2/generative-ui/components, "Try it", step 3 "Turn on generative UI",
// Angular tab (src/app/app.config.ts), verbatim.
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8412/api/copilotkit" }), // CHANGED: AG2 runtime on 8412 (ag2-server.ts; doc: the Try it built-in agent on 8200). Owner: use the AG2 agent, not the built-in agent; the page's own path "Already have CopilotKit running? Do step 3 only"
    provideGenerativeUI({ ui: standardUI }),
  ],
};

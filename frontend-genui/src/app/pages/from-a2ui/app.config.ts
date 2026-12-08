// Doc: https://docs.copilotkit.ai/ag2/generative-ui/components/from-a2ui, "Before and after", Angular
// tab, "After", verbatim.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { appUI } from "./app-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8412/api/copilotkit" }), // CHANGED: AG2 runtime on 8412 (doc: "/api/copilotkit")
    provideGenerativeUI({ ui: appUI }),
  ],
};

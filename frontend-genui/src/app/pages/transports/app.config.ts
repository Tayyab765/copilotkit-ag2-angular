// Doc: https://docs.copilotkit.ai/ag2/generative-ui/components/transports, "Tool transport", Angular
// tab: `provideGenerativeUI({ ui: standardUI }),`, verbatim. The providers around it are the Standard catalog
// page's. "Your agent must use the tools and the context entries of the run. The built-in agent does this. For a
// LangChain Python agent, add CopilotKitMiddleware": nothing is said for AG2. The quickstart AG2 agent
// (backend/agent_server.py) is unchanged: AG2's AGUIStream forwards the run's tools and context (client_context_prompt) itself.
import { ApplicationConfig } from "@angular/core"; // ADDED
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8412/api/copilotkit" }), // ADDED: AG2 runtime on 8412
    provideGenerativeUI({ ui: standardUI }),
  ],
};

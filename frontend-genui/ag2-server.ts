/**
 * ADDED: the runtime for every Components and surfaces page (Components, Surfaces, Catalogs, Standard catalog,
 * State and actions, Theming, Transports, Markdown mode, Adopt from A2UI). Owner's instruction: use the AG2
 * agent and runtime, not the Try it's built-in agent. The Components page allows it: "Already have CopilotKit
 * running? Do step 3 only. Your runtime needs no change ... Your agent must pass the run's tools and context to
 * its model" (AG2 is not named; only the built-in agent and LangChain are). So this is the harness's existing
 * AG2 runtime (frontend/server.ts: an HttpAgent on the quickstart AG2 agent, backend/agent_server.py, AGUIStream
 * at POST /default), with nothing added for generative UI. Its own process only because frontend/ pins an older
 * @copilotkit/runtime and enables the A2UI middleware; this one is the latest runtime a new reader installs.
 * Ports: 8412 (harness), AG2 agent 8411 (AG2 doc: 8000). Override with PORT / AGENT_URL.
 */
import { createServer } from "node:http";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { HttpAgent } from "@ag-ui/client";

const agentUrl = process.env["AGENT_URL"] ?? "http://localhost:8411/default"; // CHANGED: AG2 agent server, port 8411 (doc: 8000), route /default (doc: /chat)

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: agentUrl }), // the id <copilot-chat /> uses
  },
  runner: new InMemoryAgentRunner(),
});

const port = Number(process.env["PORT"] ?? 8412); // CHANGED: harness port 8412
createServer(createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true })).listen(port, () => {
  console.log(`AG2 Copilot Runtime listening at http://localhost:${port}/api/copilotkit (agent: ${agentUrl})`);
});

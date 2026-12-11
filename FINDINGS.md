# Findings: CopilotKit docs, AG2 + Angular

Open doc defects for https://docs.copilotkit.ai/angular/ag2 (Angular pages, plus the two framework-less Angular interrupt pages the HITL Overview links to), read from each page and built verbatim in this harness. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings. Nothing below has been probed in this harness yet: every page is `"probed": false` in `assignment.json`, and each **Expected:** line is what the page as published leads to, to be confirmed by the first probe run.

Stack: `@copilotkit/angular` 0.6.0, `@copilotkit/runtime` 1.85.0 (`@copilotkit/core` 1.85.0), `@ag-ui/client` 1.0.4, `@angular/core` 22.1.4 (committed lockfiles) · `ag2[ag-ui,openai]` 1.4.0 (ag-ui-protocol 1.0.0), FastAPI / uvicorn, model gpt-6-luna · Node 26.7.0, npm 11, Python 3.13 (uv) · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. Components and surfaces pages (`frontend-genui/`, AG2 sidebar, Angular tab): `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0, `@ag-ui/client` 1.0.5, `@angular/core` 22.3.2, AG2 runtime `frontend-genui/ag2-server.ts`, docs read and probed 2026-12-08. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Shared State](https://docs.copilotkit.ai/angular/ag2/shared-state)
**#1 The agent never sees state written with `agent.setState`, and no AG2 code shows how it would.**
- **Doc:** "Agent and application both read and write the value | `injectAgentStore` and `agent.setState`", with `WorkspaceComponent.setPriority()` calling `agent.setState({ ...current, priority })`. The page shows only the Angular side; no AG2 agent code reads the state.
- **Expected:** after "Mark high priority" the workspace shows `Priority: high`, but asked for the current priority the agent can't report it: the default AG2 agent's prompt never includes the client state, and the page never shows how to make an AG2 agent read it.

### [Sub-agents](https://docs.copilotkit.ai/angular/ag2/multi-agent/subagents)
**#2 The delegation log can't be built in Angular from the page, and the agent imports modules no page shows.**
- **Doc:** the Angular snippet (`features/agent-state/agent-state-feature.component.ts`) is a class fragment calling `readDelegations(this.agentStore().state())` and `registerRenderToolCall(subAgentRendererConfig(name))`; `readDelegations`, `subAgentRendererConfig`, `SubAgentName`, `this.agentId` and `this.feature` are never defined. The "Track delegations" step is React (`components/agent-panel.tsx`, `import { useAgent } from "@copilotkit/react-core/v2"`), and so is the Code tab's frontend. Both `src/agents/subagents.py` blocks (and the Code-tab file) do `from ._loop_cap import loop_cap` and `from ._state import publish_state`; neither module is shown.
- **Expected:** as pasted, the agent fails at import (`ModuleNotFoundError` for `._loop_cap`), and the Angular snippet does not compile (`readDelegations` and the rest undefined; kept in `doc-verbatim/multi-agent-subagents/`).
- **Harness:** `ADDED:` stand-ins `backend/src/agents/_loop_cap.py` / `_state.py` and a harness delegation log in `subagents-chat.component.ts` are what it takes before anything can show.

### [Open Generative UI](https://docs.copilotkit.ai/angular/ag2/generative-ui/open-generative-ui)
**#3 Only the frontend opt-in is shown; nothing makes the agent produce sandboxed UI.**
- **Doc:** `provideCopilotKit({ runtimeUrl: "/api/copilotkit", openGenerativeUI: { sandboxFunctions: [setDashboardFilter] } })`, and "Generated code runs in a sandboxed iframe". No runtime or AG2 agent step is shown (the Copilot Runtime guide lists Open Generative UI as a TypeScript-runtime option; this page never mentions it).
- **Expected:** with only the frontend opt-in, the agent answers in text (or writes HTML into its message); no sandbox iframe appears, so `setDashboardFilter` is never called.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/human-in-the-loop/useInterrupt) (in-content, linked from HITL Overview)
**#4 No AG2 agent that pauses is shown, so the interrupt UI never appears.**
- **Doc:** "When the backend agent pauses for input, `injectInterrupt` gives you a typed controller" and `injectInterrupt<ReviewRequest>("default")`. The page (reached from the AG2 HITL Overview) is framework-less and shows no backend; the `/angular/ag2` docs have no interrupt page.
- **Expected:** the quickstart's `default` agent never interrupts, so nothing appears.

### [Headless Interrupts](https://docs.copilotkit.ai/angular/human-in-the-loop/headless) (in-content, linked from HITL Overview)
**#5 The `ticketing` agent is never shown or registered, and no AG2 agent that interrupts is given.**
- **Doc:** "When the backend agent emits an AG-UI interrupt" and `injectAgentStore("ticketing")`.
- **Expected:** no `ticketing` agent exists; with it mapped to the quickstart agent (`CHANGED:` in `frontend/server.ts`) the page loads but nothing interrupts.

### [MCP Apps](https://docs.copilotkit.ai/angular/ag2/generative-ui/mcp-apps)
**#6 Only the frontend provider is shown; no MCP server or runtime setup is given, so no app can render.**
- **Doc:** "Add `provideMCPApps()` from `@copilotkit/angular/mcp-apps` when an MCP server returns an interactive app resource." The page shows only `provideMCPApps()`; which MCP server to run and the runtime's `mcpApps: { servers: [...] }` (shown on the Copilot Runtime guide with a placeholder `http://localhost:3108/mcp`) are left to the reader.
- **Expected:** with the page's setup the agent has no MCP server, so no app resource comes back and nothing renders; the agent answers in text.

### [Headless UI](https://docs.copilotkit.ai/angular/ag2/custom-look-and-feel/headless-ui)
**#7 The page's headless chat does not compile with `ng serve` on today's packages.**
- **Doc:** `await this.copilotKit.core.runAgent({ agent });` (agent from `injectAgentStore('default')`), with the quickstart's `npm install @copilotkit/angular @angular/cdk @copilotkit/runtime`.
- **Error:** `TS2739: Type 'AbstractAgent' is missing the following properties from type 'AbstractAgent': _threadId, _maxEnforcedEntries, maxEnforcedEntries` at the `runAgent` line (`headless-chat.component.ts:63`); "Application bundle generation failed" and `ng serve` never serves the app.
- Cause: `@copilotkit/angular` 0.6.0 pins `@ag-ui/client` 1.0.2, while `@copilotkit/core` (now 1.90.2) uses `@ag-ui/client` 1.0.5, so the agent type comes from two copies.
- Harness: the page runs in its own app (`frontend-headless/`, :4311, doc install line only, unpatched) so the compile error can't take the other pages down.

### [A2UI](https://docs.copilotkit.ai/angular/ag2/generative-ui/a2ui)
**#8 The catalog the page requires is never defined.**
- **Doc:** "A catalog is required: without one, A2UI stays off even when the runtime enables it", with `catalog: productCatalog,` in `provideCopilotKit`. `productCatalog` is never defined; the flight example's `fixedDefinitions` has no renderers (Card, Title, Airport, Arrow, AirlineBadge, PriceTag, Button) and is never turned into a catalog; its `z`, `dynamicString` and `A2UICatalogDefinitions` are not imported (`dynamicString` is not exported by `@copilotkit/angular`; in `@a2ui/web_core` it is a function, used here uncalled); the web-components catalog uses `AcmeBadge` and `PanelComponent`, never shown.
- **Result:** the page's files don't type-check (`Cannot find name 'productCatalog'`, `'dynamicString'`, `'AcmeBadge'`; `npx tsc -p doc-verbatim/a2ui/tsconfig.json` from `frontend/`), and `ng serve` type-checks. Even the web-components catalog, which has its imports, fails with zod 4 (`npm i zod` today): `@copilotkit/angular` expects zod 3 schemas (TS2740 on `z.object`). Without a catalog the runtime's `a2ui: {}` does nothing: probed 2026-12-08 (2 runs), no A2UI surface, the agent answers in text.
- Harness: the page's code is verbatim in `frontend/doc-verbatim/a2ui/` (its CSS in `src/styles.css`); the demo runs the root provider (the page's `recovery`, no catalog).

## Minor notes

- Quickstart: "Connect the selected agent backend" is only a callout. No AG2 agent and no Angular runtime server are on the page; the agent shape is on the AG2 quickstart (`run_ag_ui.py`, `new HttpAgent({ url: "http://localhost:8000/chat" })`) and the Node listener on the standalone Angular quickstart. The Copilot Runtime guide's "For Express, NestJS, or plain Node.js HTTP variants, see the quickstart" links back to this page. The install step never adds `@ag-ui/client` (needed for `HttpAgent`).
- Voice: the "Voice backend setup" link opens the generic /voice page, whose backend is a Next.js route only; `@copilotkit/voice` has no install step, and its `openai` 5 peer-requires zod 3 (ERESOLVE next to zod 4, needs `--legacy-peer-deps`). Transcription uses the package's default OpenAI transcription model, not the chat model.
- Threads Drawer, Headless Threads: the list needs a CopilotKit Intelligence runtime, which neither page mentions; `selectedThreadId` (Headless Threads) is never defined.
- Prebuilt Components: the page's `AppComponent` mounts `copilot-popup` and `copilot-sidebar` together; both launchers sit on the same spot. `agentId="support"` is used without saying it must be registered.
- Tool Call Rendering: the weather tool fetches `/api/weather`, which the page leaves to the reader.
- MCP Apps, Open Generative UI: `runtimeUrl: "/api/copilotkit"` assumes a same-origin runtime the Angular setup doesn't have.
- Frontend Tools: no imports; `BackgroundToolArgs` and `resolveGradient` are never defined.
- Components as Tools: no imports and no host component.
- Human-in-the-loop: the page never says where `ApprovalToolsService` is provided.
- WebMCP: `searchOrders` is never defined.
- WebMCP: "Expose every tool" (page rewritten 2026-12-11) shows the `webmcp: false` example as a React-style `useFrontendTool({...})` call on the Angular page; Angular has `registerFrontendTool`. `deleteOrder` is never defined.
- Multimodal Attachments: `SampleSpec` and `MediaAgentMessage` are never defined or imported.
- Sub-agents: links to `/angular/ag2/shared-state/streaming`, which redirects to Shared State (no streaming page).
- In-page and "Next steps" links drop `/ag2` (e.g. `/angular/prebuilt-components`).

- Components and surfaces pages (AG2 sidebar, Angular tab): "Your agent must pass the run's tools and context to its model" names only the built-in agent and LangChain (`CopilotKitMiddleware`); nothing is said for AG2. The quickstart AG2 agent works unchanged (`AGUIStream` forwards the run's tools and context). Tested on the Components page's "Do step 3 only" path with the AG2 agent, not the Try it's built-in agent (owner's instruction).
- Components, Standard catalog, Transports: with the page's Try it prompt ("Compare the Starter, Team, and Enterprise plans in a table") the AG2 agent asked for the plan details in text on 6 of 6 runs (the Try it's agent has the "render it with generative UI" system prompt; the "Do step 3 only" path doesn't mention one). With the plan figures in the prompt the table rendered on every run; the clips use that prompt (`CHANGED:` in `autorecorder/config/pages.config.ts`).
- Components and surfaces pages: Catalogs, Standard catalog, Markdown mode and Adopt from A2UI use `runtimeUrl: "/api/copilotkit"`, which Angular does not serve (the Try it uses `http://localhost:8200/api/copilotkit`); their providers are `providers: [...]` fragments, and Standard catalog uses `provideCopilotKit` without importing it.
- Surfaces: `shopUI` is imported from `./shop-ui` but shown only on the Catalogs page; `ProductRow`, `Product` and `MyFallback` are never defined; the `provideGenerativeUI({...});` snippet ends with `;`, which can't stand inside the providers array.
- State and actions: `shopUI` is split over two `createGenerativeUI` blocks (state + bind, functions + events) that must be merged into one; `CartStore` and the `z` / `createGenerativeUI` imports are never shown; `CartState` and `CartActions` are `@Component({ /* ... */ })` with no template.
- Adopt from A2UI: the `Airport` and `Arrow` renderers are never shown, and `z` is not imported.

## Build-only

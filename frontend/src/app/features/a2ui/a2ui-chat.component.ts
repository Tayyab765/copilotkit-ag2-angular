/**
 * A2UI demo. HARNESS: this chat runs under the page's provider (./app.config.ts, applied at the app
 * root by src/main.ts) with the page's `fixedDefinitions` (./a2ui-definitions.ts) and the runtime's `a2ui: {}`
 * (frontend/server.ts). The page never defines `productCatalog`; ./product-catalog.ts is the ADDED one.
 * The snippets exactly as published, including the optional web components one (`AcmeBadge` and
 * `PanelComponent` are never defined), are in frontend/doc-verbatim/a2ui/.
 * https://docs.copilotkit.ai/angular/ag2/generative-ui/a2ui
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-a2ui-chat',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class A2uiChatComponent {}

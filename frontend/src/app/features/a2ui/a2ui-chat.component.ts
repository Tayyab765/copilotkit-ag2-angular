/**
 * A2UI demo. The page's provider passes `a2ui: { catalog: productCatalog, recovery }`, but `productCatalog`
 * is never defined; `fixedDefinitions` has no renderers and is never turned into a catalog, `dynamicString`
 * is not exported by @copilotkit/angular (in @a2ui/web_core it is a function), and `AcmeBadge` /
 * `PanelComponent` are never shown. The page's files are kept verbatim in frontend/doc-verbatim/a2ui/
 * (outside src/, so `ng serve` keeps building); its styles.css block is in src/styles.css. This chat runs
 * on the root provider (the page's `recovery`, no catalog) with the runtime's `a2ui: {}`
 * (frontend/server.ts): without a catalog A2UI stays off. FINDINGS.md #8.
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

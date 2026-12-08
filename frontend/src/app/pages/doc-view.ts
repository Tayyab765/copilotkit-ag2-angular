/**
 * HARNESS: generic doc route for the guide pages (route data: title, docPath, demo,
 * sources). Shows the doc link, the demo link, the page's Try it (lib/try-it.ts) and the verbatim source files.
 */
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { SourceCode, TryIt } from '../components/ui';
import { TRY_IT } from '../lib/try-it';

@Component({
  selector: 'app-doc-view',
  imports: [RouterLink, SourceCode, TryIt],
  template: `
    <h1 class="mb-3 text-2xl font-bold">{{ data['title'] }}</h1>
    <div class="mb-6 flex gap-3 text-sm">
      <a [routerLink]="data['demo']" class="rounded-md bg-[var(--accent)] px-3 py-1.5 text-white">Open demo ↗</a>
      <a [href]="data['docPath'].startsWith('https://') ? data['docPath'] : 'https://docs.copilotkit.ai/angular/ag2/' + data['docPath']" target="_blank" rel="noreferrer" class="rounded-md border px-3 py-1.5">Doc page ↗</a>
    </div>
    @if (tryIt; as t) {
      <div class="mb-6">
        <ui-try-it>
          <p class="mt-1 text-slate-700">
            {{ t.steps ?? 'Open the demo and send:' }}
            @if (t.prompt) { <q class="font-medium">{{ t.prompt }}</q> }
          </p>
          <p class="mt-2 text-slate-700"><strong>Pass:</strong> {{ t.pass }} <strong>Fail:</strong> {{ t.fail }}</p>
          @if (t.finding) {
            <p class="mt-2 text-amber-900"><strong>Known issue:</strong> fails as published, FINDINGS.md {{ t.finding }}</p>
          }
        </ui-try-it>
      </div>
    }
    <div class="space-y-6">
      @for (src of data['sources']; track src) {
        <ui-source [path]="src" />
      }
    </div>
  `,
})
export default class DocView {
  private readonly route = inject(ActivatedRoute).snapshot;
  protected readonly data = this.route.data;
  protected readonly tryIt = TRY_IT['/' + (this.route.routeConfig?.path ?? '')];
}

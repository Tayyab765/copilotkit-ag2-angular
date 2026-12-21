/**
 * ADDED (whole file): `productCatalog`. The A2UI page passes `catalog: productCatalog` and says a
 * catalog is required, but never defines it, and shows no Angular component for the entries of
 * `fixedDefinitions`. Built from the page's own definitions with one minimal component per entry,
 * styled only by the page's class names (`.a2ui-flight-card`, `.a2ui-airline`). FINDINGS.md #8.
 */
import { Component, input } from "@angular/core";
import { CopilotA2UIChild, createAngularCatalog, type A2UIProps } from "@copilotkit/angular/a2ui";

import { fixedDefinitions } from "./a2ui-definitions";

type Defs = typeof fixedDefinitions;

@Component({
  selector: "app-a2ui-card",
  imports: [CopilotA2UIChild],
  template: `<div class="a2ui-flight-card"><copilot-a2ui-child [child]="props().child" /></div>`,
})
class CardComponent {
  readonly props = input.required<A2UIProps<Defs, "Card">>();
}

@Component({ selector: "app-a2ui-title", template: `<strong>{{ props().text }}</strong>` })
class TitleComponent {
  readonly props = input.required<A2UIProps<Defs, "Title">>();
}

@Component({ selector: "app-a2ui-airport", template: `<span>{{ props().code }}</span>` })
class AirportComponent {
  readonly props = input.required<A2UIProps<Defs, "Airport">>();
}

@Component({ selector: "app-a2ui-arrow", template: `<span aria-hidden="true">→</span>` })
class ArrowComponent {
  readonly props = input.required<A2UIProps<Defs, "Arrow">>();
}

@Component({
  selector: "app-a2ui-airline-badge",
  template: `<span class="a2ui-airline">{{ props().name }}</span>`,
})
class AirlineBadgeComponent {
  readonly props = input.required<A2UIProps<Defs, "AirlineBadge">>();
}

@Component({ selector: "app-a2ui-price-tag", template: `<span>{{ props().amount }}</span>` })
class PriceTagComponent {
  readonly props = input.required<A2UIProps<Defs, "PriceTag">>();
}

@Component({
  selector: "app-a2ui-button",
  imports: [CopilotA2UIChild],
  template: `<button type="button" (click)="run()"><copilot-a2ui-child [child]="props().child" /></button>`,
})
class ButtonComponent {
  readonly props = input.required<A2UIProps<Defs, "Button">>();
  protected run(): void {
    const action = this.props().action;
    if (typeof action === "function") action();
  }
}

export const productCatalog = createAngularCatalog(
  fixedDefinitions,
  {
    Card: CardComponent,
    Title: TitleComponent,
    Airport: AirportComponent,
    Arrow: ArrowComponent,
    AirlineBadge: AirlineBadgeComponent,
    PriceTag: PriceTagComponent,
    Button: ButtonComponent,
  },
  { includeBasicCatalog: true },
);

// features/a2ui/a2ui-definitions.ts on the A2UI page, verbatim below the ADDED lines.
// https://docs.copilotkit.ai/angular/ag2/generative-ui/a2ui
import { DynamicStringSchema, type A2UICatalogDefinitions } from "@copilotkit/angular/a2ui"; // ADDED: the snippet has no imports
import { z } from "../../../../node_modules/@copilotkit/angular/node_modules/zod"; // CHANGED: the page imports "zod"; the app has Zod 4, whose schemas A2UICatalogDefinitions rejects, so this is the Zod 3 copy @copilotkit/angular is typed on (FINDINGS.md #8)

const dynamicString = DynamicStringSchema; // ADDED: `dynamicString` is never defined on the page

export const fixedDefinitions = {
  Card: { props: z.object({ child: z.string() }) },
  Title: { props: z.object({ text: dynamicString }) },
  Airport: { props: z.object({ code: dynamicString }) },
  Arrow: { props: z.object({}) },
  AirlineBadge: { props: z.object({ name: dynamicString }) },
  PriceTag: { props: z.object({ amount: dynamicString }) },
  Button: {
    props: z.object({
      child: z.string(),
      variant: z.enum(["primary", "secondary", "ghost"]).optional(),
      action: z.unknown().optional(),
    }),
  },
} satisfies A2UICatalogDefinitions;

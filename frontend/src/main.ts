import { mergeApplicationConfig } from '@angular/core'; // HARNESS: see below
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { appConfig as a2uiConfig } from './app/features/a2ui/app.config'; // HARNESS: A2UI page provider

// HARNESS: the A2UI page sets its provider in the application config, and CopilotKit reads only the root
// provider (it is `providedIn: 'root'`; one on a route is ignored). On the A2UI demo URL the page's own
// app.config.ts is merged last, so its provideCopilotKit wins; every other URL keeps the shared one.
const isA2ui = location.pathname.startsWith('/a2ui/demo');

bootstrapApplication(App, isA2ui ? mergeApplicationConfig(appConfig, a2uiConfig) : appConfig)
  .catch((err) => console.error(err));

/**
 * HARNESS: the "Try it" box on every doc route (pages/doc-view.ts): what to do on the demo, and how a manual
 * tester tells pass from fail. The prompt is the one the recorder sends (autorecorder/config/pages.config.ts).
 * `finding` names the FINDINGS.md entry of a page that fails as published (status in assignment.json): its
 * Try it still says what the doc promises, so a tester sees the defect for themselves.
 */
export interface TryItSpec {
  /** What to do first, when it is more than "send this prompt". */
  steps?: string;
  /** The message to send; omitted when the page is driven without one. */
  prompt?: string;
  pass: string;
  fail: string;
  /** FINDINGS.md entry when the page fails as published. */
  finding?: string;
}

const CHECK_SERVERS = 'check the connection panel on the Introduction route; one of the servers is down.';

export const TRY_IT: Record<string, TryItSpec> = {
  '/shared-state': {
    steps: 'Open the demo, click "Mark high priority", then ask:',
    prompt: 'What is the priority set to right now?',
    pass: 'the agent answers "high", the value the button wrote with agent.setState.',
    fail: 'the agent does not know the priority.',
    finding: '#1: the agent never sees state written with agent.setState.',
  },
  '/agent-readonly': {
    steps: 'Open the demo, click "Use London time", then ask:',
    prompt: 'What is my name and timezone, and which record is selected?',
    pass: 'the reply names Ada, Europe/London and record-42 from the shared context.',
    fail: 'the agent says it has no such information.',
  },
  '/human-in-the-loop': {
    prompt: 'Use the requestApproval tool to ask me before deleting the staging database. Then quote exactly the JSON result the tool returned.',
    pass: 'an approval card appears in the chat; click Approve and the agent continues and quotes the result.',
    fail: 'no card appears, or the run does not continue after Approve.',
  },
  '/use-interrupt': {
    prompt: 'Please ship the v2 release.',
    pass: 'the interrupt UI appears above the chat; resolving it resumes the run.',
    fail: 'the agent answers in text and no interrupt UI appears.',
    finding: '#4: no AG2 agent that pauses is shown.',
  },
  '/headless-interrupts': {
    prompt: 'Please ship ticket TCK-42 to production.',
    pass: 'the headless interrupt controls appear; resolving them resumes the run.',
    fail: 'the agent answers in text and no interrupt controls appear.',
    finding: '#5: the ticketing agent is never shown or registered.',
  },
  '/webmcp': {
    prompt: 'Search my orders that have shipped.',
    pass: 'the agent calls searchOrders and lists the shipped orders.',
    fail: 'the agent answers without calling the tool.',
  },
  '/multi-agent-subagents': {
    prompt: 'Write a short blog post about solar panels: research it, draft it, then critique it.',
    pass: 'the supervisor delegates to the research, writing and critique sub-agents and the delegation log fills in.',
    fail: 'the delegation log stays empty.',
    finding: '#2: the delegation log cannot be built in Angular from the page.',
  },
  '/prebuilt-components': {
    prompt: 'Hi! Give me one quick tip for writing good bug reports.',
    pass: 'the inline chat replies; open the popup launcher and it replies too.',
    fail: `nothing streams: ${CHECK_SERVERS}`,
  },
  '/multimodal-attachments': {
    steps: 'Open the demo, attach a chart image with the attachment button, then ask:',
    prompt: 'What is the title of this chart, and which quarter has the highest value?',
    pass: 'the reply reads the chart: its title and the highest quarter.',
    fail: 'the attachment is not sent, or the agent says it cannot see an image.',
  },
  '/voice': {
    steps: 'Open the demo, click the microphone button and say:',
    prompt: 'What is the weather in Tokyo?',
    pass: 'the words are transcribed into the composer and the agent replies.',
    fail: 'no transcription appears (check the runtime\'s /transcribe in the runtime log).',
  },
  '/clf-css': {
    prompt: 'Hi! Give me one quick tip for naming variables.',
    pass: 'your bubble is blue (#2563eb) and the assistant bubble pale blue (#eff6ff), as the page styles them.',
    fail: 'the chat keeps the default colours.',
  },
  '/clf-slots': {
    prompt: 'Hi! Tell me a one-line fun fact about owls.',
    pass: 'the reply renders through the custom slot component, with its "Assistant" label.',
    fail: 'the reply renders in the default message view.',
  },
  '/clf-headless-ui': {
    steps: 'Open the demo, type in the hand-written textarea and click Send:',
    prompt: 'Hi! Tell me a one-line fun fact about the moon.',
    pass: 'the reply appears as an article under the form.',
    fail: 'the app does not build (ng serve on :4311), so nothing loads.',
    finding: '#7: the page\'s headless chat does not compile on today\'s packages.',
  },
  '/threads-drawer': {
    prompt: 'Hi! Give me a one-line tip for staying focused.',
    pass: 'the reply streams in and the drawer lists the conversation next to the chat.',
    fail: 'the drawer stays empty (it needs the Intelligence key in frontend/.env.intelligence).',
  },
  '/headless-threads': {
    prompt: 'Hi! Give me a one-line tip for learning a new language.',
    pass: 'the reply streams in and the injectThreads list shows the conversation.',
    fail: 'the list stays empty (it needs the Intelligence key in frontend/.env.intelligence).',
  },
  '/inspector': {
    prompt: 'Hi! Tell me a one-line fun fact about bees.',
    pass: 'the reply streams in and the inspector launcher sits bottom-left, where the page\'s CSS puts it; open it to see the run.',
    fail: 'no launcher appears.',
  },
  '/auth': {
    steps: 'Open the demo, send a message signed out, then sign in and send:',
    prompt: 'Hi! Are you there? Reply in one short sentence.',
    pass: 'signed out the runtime answers 401 and nothing comes back; signed in the agent replies.',
    fail: 'the agent replies while signed out, or never replies after signing in.',
  },
  '/frontend-tools': {
    prompt: 'Change the background to a sunset gradient please.',
    pass: 'the agent calls change_background and the gradient behind the chat changes.',
    fail: 'the background stays the same.',
  },
  '/gen-ui-tool-based': {
    prompt: 'Show me incident INC-4711 please, it is a sev1.',
    pass: 'the agent calls show_incident and the incident card renders in the chat with the id.',
    fail: 'the agent answers in text and no card renders.',
  },
  '/gen-ui-tool-rendering': {
    prompt: 'What is the weather in Paris right now?',
    pass: 'the weather card renders in the chat with the city and the tool result.',
    fail: 'no card renders, only text.',
  },
  '/a2ui': {
    prompt: 'Show me a flight from SFO to JFK on United for $320 using one of your catalog components.',
    pass: 'the chat renders the flight with a component from your catalog.',
    fail: 'no A2UI surface renders; the agent answers in text.',
    finding: '#8: the catalog the page requires (productCatalog) is never defined, so A2UI stays off.',
  },
  '/mcp-apps': {
    prompt: 'Open an interactive app from your MCP server for me.',
    pass: 'an MCP app renders in the chat.',
    fail: 'no app renders; the agent answers in text.',
    finding: '#6: no MCP server or runtime setup is given.',
  },
  '/open-generative-ui': {
    prompt: 'Generate a small interactive UI right here in the chat: three buttons All, Open and Closed. Clicking one should set the dashboard filter.',
    pass: 'a sandboxed UI renders in the chat, and clicking a button calls setDashboardFilter.',
    fail: 'no sandboxed UI renders.',
    finding: '#3: nothing makes the agent produce sandboxed UI.',
  },
  '/components': {
    prompt: 'Compare the Starter ($9/mo, 1 seat), Team ($29/mo, 10 seats) and Enterprise (custom price, unlimited seats) plans in a table',
    pass: 'the plans arrive as a standard Table rendered in the chat.',
    fail: 'the agent answers in text. (With the page\'s bare prompt the AG2 agent asks for the plan details: FINDINGS.md minor note.)',
  },
  '/components-surfaces': {
    prompt: 'Show me three cheap running shoes in the featured row: Road Lite $49, Trail Dash $59, Daily Pace $39 (image https://picsum.photos/seed/shoe/200).',
    pass: 'the shoes appear as product cards in the Featured Products row of the page, not in the chat.',
    fail: 'the cards land in the chat, or nothing renders.',
  },
  '/components-catalogs': {
    prompt: 'Show these running shoes as product cards in a product grid: Road Lite $49, Trail Dash $59, Daily Pace $39 (image https://picsum.photos/seed/shoe/200)',
    pass: 'the catalog\'s own ProductCard components render in the chat.',
    fail: 'the agent answers in text or with standard components only.',
  },
  '/components-standard-catalog': {
    prompt: 'Compare the Starter ($9/mo, 1 seat), Team ($29/mo, 10 seats) and Enterprise (custom price, unlimited seats) plans in a table',
    pass: 'the plans arrive as a standard Table rendered in the chat.',
    fail: 'the agent answers in text.',
  },
  '/components-state-actions': {
    prompt: 'Show me a product card for the Trail Runner shoe, product id trail-runner.',
    pass: 'the card shows the bound cart count; clicking "Add to cart" fills the cart and the count updates, with no new agent turn.',
    fail: 'the card does not render, or "Add to cart" changes nothing.',
  },
  '/components-theming': {
    prompt: 'Show a card with a one-line pitch for our Pro plan ($29/month) and an Upgrade button.',
    pass: 'the card renders with the theme\'s amber accent (#d97706) on the button.',
    fail: 'the card renders in the default colours, or not at all.',
  },
  '/components-transports': {
    prompt: 'Compare the Starter ($9/mo, 1 seat), Team ($29/mo, 10 seats) and Enterprise (custom price, unlimited seats) plans in a table',
    pass: 'the plans arrive as a standard Table rendered in the chat.',
    fail: 'the agent answers in text.',
  },
  '/components-markdown-mode': {
    prompt: 'Give me a plan estimator I can play with: a slider for the number of seats at $29 per seat per month, and the monthly price.',
    pass: 'the reply holds a live surface with a slider; moving it updates the price.',
    fail: 'the reply shows raw a2ui text or no slider.',
  },
  '/components-from-a2ui': {
    prompt: 'Show my flight from SFO (San Francisco) to JFK (New York) with Airport components and an Arrow between them.',
    pass: 'the flight renders with the two Airport components and an Arrow.',
    fail: 'the agent answers in text.',
  },
};

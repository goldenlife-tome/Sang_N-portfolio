# Optional interactive experiences

Read these as implementation specifications, not public case study prose. All demonstrations must be local, clearly fictional, accessible, and must not call live services. The 45%, 35%, 80% and other reported case metrics remain separate. No visitor information should be collected by these demos.

## 07 — Enterprise Power Platform Solution

OPTIONAL SIGNATURE EXPERIENCE — ENTERPRISE SCALE EXPLORER
Suggested website enhancement, not evidence of the actual production solution.
Purpose: Help nontechnical visitors understand the relationship between a user request, automated processing and structured business data.
Keep the reported outcome (1,500+ users supported) as an independent, static fact. Do not connect it mathematically to simulated run volumes, speeds, delays, performance or concurrency.

Interaction:
- Show three clear stages: Example request → Power Automate → Dataverse.
- Offer two illustrative scenarios: Normal run and Example failure/recovery.
- Add a Run example control and a Reset control. A normal run advances one synthetic request through the three stages. The failure example pauses at an illustrative validation or processing issue, explains the issue and offers a simulated recovery action.
- Optionally allow visitors to vary an illustrative population count (sample values 100, 500, 1,500). This changes only the visual density of decorative user nodes, not processing speed, throughput, concurrency, reliability or benchmark results. Label the control "Illustrative population".
- Display the status, stage and explanation as accessible text, not color alone.
- Use clearly fictional, non-sensitive sample record labels. Label the experience "Interactive conceptual demo — synthetic data; not a live system or benchmark".
- Do not call Power Platform, Dataverse, Microsoft APIs, real customer systems or private data. All demo behavior must be local and deterministic.
- Provide keyboard-accessible controls, reduced-motion support and a useful static explanation. Keep this optional demonstration below the factual case study content; performance and clarity take priority.
- Do not claim the actual project used the illustrated validation, recovery or processing implementation.

## 08 — Intelligent Invoice Automation

OPTIONAL CHART — NORMALIZED PROCESSING TIME
Before: 100% of baseline processing time (normalized).
After: 20% of baseline processing time (derived from the reported 80% reduction).
Calculation: 100% × (1 − 0.80) = 20%.
Show two horizontal bars sharing a common 0–100% scale. Label 100% and 20% explicitly; use navy/slate for before and teal for after. Caption: "Normalized illustration based on the reported 80% reduction; actual baseline and final processing durations were not provided." This is an arithmetic representation, not an independently measured benchmark.
The reported outcome refers to invoice processing time only. Do not interpret it as an 80% reduction in labor cost or headcount, 80% extraction accuracy or a measured increase in invoice throughput. Do not invent durations, invoice volumes, financial savings, sample sizes or measurement methodology.

## 08 — Intelligent Invoice Automation

OPTIONAL SIGNATURE EXPERIENCE — INVOICE AUTOMATION SIMULATOR
Suggested website enhancement, not evidence of the actual production workflow.
Purpose: Let portfolio visitors understand intelligent extraction, process orchestration, validation and exception handling in a small interactive example.
Use a fixed, clearly fictional sample invoice with synthetic values:
- Invoice reference: DEMO-001
- Supplier: Sample Supplier
- Total: 125.00 (illustrative value only; no claim about actual currency or financial data)
Keep the reported 80% reduction separate from the simulation.

Interaction:
- Initially show a sample invoice preview and a short explanation.
- Provide two scenarios: Valid sample invoice and Missing total (exception example).
- Run example moves the synthetic invoice into an extraction stage and displays the corresponding predefined fields.
- Continue to validation checks the synthetic total. For the valid scenario, mark the data as valid and allow a simulated connector delivery. For the missing-total scenario, pause at the exception-review stage and display a clear missing-field message. Allow entering the fixed synthetic value or choosing "Apply sample correction", then revalidate and continue.
- The final stage displays a simulated structured payload and a successful local demo status. Do not claim any data was sent to an actual service.
- Reset returns the simulation to the initial state.
- Generate the demo locally using deterministic sample values; do not connect to AI Builder, actual OCR, live APIs, an ERP system, private data, or any paid service. No external document upload is needed.
- Label the entire experience "Interactive conceptual demo — synthetic data, no live AI or external integration". Do not tie simulated steps or animation duration to the reported 80% outcome or claim that the example exactly represents the original implementation.
- Include text status feedback, keyboard accessibility, reduced-motion support and a static accessible explanation.
- Add only if it fits the final site scope without compromising performance or clarity.

## 09 — Power BI Performance Engineering

OPTIONAL CHART — BEFORE AND AFTER
Use a common horizontal scale from 0 to 12 seconds. The before bar ends at 12 seconds, labeled "12 seconds". For the after value, depict a hatched or dashed upper-bound area covering 0 to 2 seconds, labeled "Under 2 seconds (upper bound)" rather than a solid bar indicating a known after value. Clearly explain that the actual after time is not specified. If the chart component cannot communicate an upper bound, use two text metrics or a labeled comparison instead of a misleading exact-value bar.
Caption: "Reported dashboard loading time: 12 seconds before, under 2 seconds after. Exact post-optimization latency and benchmark methodology were not provided."
Do not invent a number such as 1.8 seconds as the actual result.

## 09 — Power BI Performance Engineering

OPTIONAL SIGNATURE EXPERIENCE — PERFORMANCE LAB
A suggested website enhancement, not an actual Power BI dashboard, benchmark or production-performance reproduction.
Purpose: Help visitors understand the difference between reported loading-time improvements and the investigation areas that can affect analytics responsiveness.

Part 1: Show the reported 12-second before value and under-2-second after value in a static comparison. Display the calculated over-83% reduction with its qualification.
Part 2: Provide a selectable diagnostic explorer with four options:
- Data sources: Explain potential source-query or data-retrieval overhead.
- Semantic model: Explain the importance of relationships, cardinality and storage.
- Calculations: Explain how complex measure logic can influence execution.
- Report visuals: Explain rendering and interaction costs.
When an option is selected, highlight the corresponding conceptual stage and display a concise general explanation. Do not assign numerical time savings, percentages or confirmed root causes to any stage. These are examples of possible investigative focus areas.

Part 3 (optional): Show an original small analytics mock-up with fictional dataset values and a manually initiated before/after loading illustration. Before can simulate a 12-second delay; after can simulate a specifically chosen 1.5-second delay or use a brief scaled comparison. Clearly label both animation durations as simulated, with 1.5 seconds (if used) never described as a production measurement. Prefer a short, skippable visualization to forcing visitors to wait. Provide a Reset/Skip animation control, visible text feedback, keyboard support, reduced-motion support and an accessible static comparison.
A simulated chart, delay or loading state must not be treated as a genuine live Power BI performance test or reproduce the specific confidential report. No actual Power BI integration, dataset upload, proprietary report UI, private customer information, paid service or external request is required.
Label the whole feature "Interactive diagnostic illustration — synthetic data; not a live benchmark". Keep it secondary to the reported factual result.

## 10 — Enterprise API Integration

OPTIONAL SIGNATURE EXPERIENCE — API MISSION CONTROL
A suggested portfolio demonstration, not a live Azure Functions deployment, an actual application integration, a financial transaction or a production workflow.
Purpose: Illustrate generic API message validation, transformation, simulated delivery and recovery, using safe fictional data.

Interaction:
- Let the visitor choose a synthetic source and destination from generic labels such as Sample ERP, Sample connected platform and Sample business application. Do not present selectable paths as actual Oracle ERP or Stripe API routes.
- Prevent identical source and destination, or display a clear prompt to choose distinct systems.
- Display a fictional inbound JSON message, for example:
  {"messageId":"DEMO-001","recordType":"sample-record","source":"Sample ERP","data":{"reference":"DEMO-REF","status":"ready"}}
- On Run example, progress through three local simulation stages: validate message, map to an illustrative outgoing representation, and simulate delivery.
- For the transformation, map reference and status to clearly fictional outgoing fields (for example recordReference and processingState); make the change visible in a second JSON panel. Do not claim the example uses actual platform schemas.
- Offer Normal delivery and Example temporary failure scenarios. In the latter, show a fictional temporary failure at delivery, then allow a local retry. Keep the response labeled as a simulated status, not a real HTTP response from a named service.
- A reset action clears the synthetic execution results and returns the visitor to the initial state.
- Report status, stage and explanatory text. No throughput, latency, uptime, success-rate or real transaction metrics.
- Label the experience "Interactive integration illustration — synthetic data, no live API calls".
- Do not collect credentials, API keys, real customer details, card information or payment data. Do not call actual Azure, Oracle, Stripe, Microsoft or other services. Do not include real API endpoints. Run all behavior locally using deterministic synthetic data.
- Provide keyboard-accessible controls, visible text status, a reduced-motion fallback and a readable static explanation. This demo is optional and secondary to the factual case study.

## 11 — Enterprise ALM & DevOps

OPTIONAL SIGNATURE EXPERIENCE — RELEASE CONTROL ROOM
Suggested optional local portfolio demo. It must not connect to any live pipeline, real customer systems or Azure DevOps account.
Purpose: Demonstrate a generic release readiness and regional coordination concept using fictional data.

Interaction:
- Display a fictional release label DEMO-RELEASE and clearly labeled simulated stages: preparation, validation, release coordination, illustrative regional deployment.
- Show generic Region A and Region B target cards. They do not represent actual deployment regions or counts.
- Provide Normal release and Example validation failure scenarios.
- In the normal scenario, Run or Advance progresses through local synthetic stages until the demo reaches illustrative regional targets.
- In the validation-failure scenario, stop the simulation at validation and do not mark any target deployed.
- Allow the visitor to simulate resolving the validation issue and revalidate explicitly before proceeding, or reset the demonstration.
- Show text status for each stage: Pending, Ready, Passed, Paused or Simulated complete as appropriate. Use neutral synthetic deployment indicators, not real production health measurements.
- Make the scenario and status clearly understandable without relying on color or animations.
- Label the experience "Interactive release illustration — fictional data, no live deployments".
- Do not display real deployment logs, regions, environment names, project names, branch names, secrets, credentials, organization identifiers or production endpoints. Do not include a 100% uptime gauge, invented success rates or downtime measurements.
- Run entirely locally using deterministic synthetic states, keyboard-accessible controls, and a reduced-motion fallback. The static case study remains fully readable without the demo.

## 12 — ASP.NET Core & REST API Engineering

OPTIONAL SIGNATURE EXPERIENCE — BACKEND API LAB
A suggested portfolio demonstration, not a live ASP.NET Core backend, an actual enterprise API or a production benchmark. The website can implement it as a deterministic local UI simulation without backend hosting.

Purpose: Illustrate the conceptual request lifecycle, validation, application processing, fictional data retrieval and structured response behavior.

Interaction:
- Display a fictional GET /api/demo/records/{id} request. This is a visual example route, not a real API endpoint.
- Let the visitor enter a sample ID or choose DEMO-001, DEMO-404 or INVALID.
- On Simulate request, use local deterministic logic and show readable stages: receive request, validate input, execute application logic, retrieve sample record, return JSON response.
- Require the fictional identifier format DEMO- followed by three digits. For DEMO-001, return a simulated 200 OK and a fictional JSON record:
  {"id":"DEMO-001","name":"Sample business record","status":"Active"}
- For a format-valid ID other than DEMO-001, return simulated 404 Not Found, with a fictional JSON error and record ID.
- For an invalid ID, mark validation rejected, skip application processing and retrieval, and return simulated 400 Bad Request:
  {"error":"Invalid record ID","message":"Expected format: DEMO-001"}
- Clearly distinguish passed, rejected, skipped and not-found states. Use both text and visual signals.
- Reset any prior result when the sample input changes. Offer a reset action or restore the default example ID.
- Render user input as text only. Do not interpret it as HTML, executable code, command, SQL or a real API segment. Make no network requests and do not send the sample input to a server.
- Label the experience "Interactive backend API illustration — fictional data, simulated responses, no live API calls".
- Do not add simulated latency values, throughput charts, real customer information, API tokens, live production routes, system logs, real benchmark outcomes or confidential infrastructure details. Keep the reported 35% improvement distinct from the demonstration.
- Provide keyboard-operable controls, visible status text, and a static explanatory fallback; animation is optional and must respect reduced-motion preferences.

## 13 — Enterprise AI & Agent Engineering

OPTIONAL SIGNATURE EXPERIENCE — AI AGENT STUDIO
An optional local portfolio demonstration, not a live Azure OpenAI model, not a Copilot Studio deployment, not a functioning enterprise integration and not actual agent reasoning. All responses and stage labels are predetermined and fictional.

Purpose: Illustrate how an enterprise agent might distinguish an informational request, a workflow action requiring human approval and a request lacking sufficient information.

Interaction:
- Allow the visitor to choose three fictional scenarios: Knowledge assistant, Workflow assistant, Missing information.
- Show the sample request, then a Run agent simulation button.
- Illustrate conceptual stages: Interpret request; Check available context; Prepare response or draft; Determine next action. Do not present fictional internal output as a real chain of thought or actual model trace.
- For Knowledge assistant, the sample request is "How do I request access to the sample workspace?", fictional context "Workspace access requires approval from the workspace owner.", and predetermined informational response "Submit an access request to the workspace owner with your business justification. Access is granted only after approval." This is a fictional policy, not real tenant policy.
- For Workflow assistant, the sample request is "Prepare a maintenance inspection request for sample asset A-101." Fictional context: asset A-101 exists in the demonstration records. Predetermined draft: "Asset A-101; category: routine inspection; status: pending human approval." The UI must visibly pause for human approval and offer Simulate approval or Reject. Approval changes only the local simulation state; it does not transmit, submit, create or update any record. A rejection clearly stops the simulated workflow.
- For Missing information, the sample request is "Please process my request." Show that required details are missing and ask for the type of request and relevant information. No draft or action proceeds.
- Display the fictional input, available context, predetermined output, action requirements and state in accessible text. Use text as well as color for status. Reset on scenario change and permit explicit reset.
- Label the experience "Enterprise AI workflow demonstration — fictional scenarios and predetermined outputs; no live AI calls or real actions".
- Use deterministic local state only. Do not ask for credentials, free-form sensitive information, real client details or document uploads. Do not send user inputs to a model or service. Do not make external requests; do not simulate a real production endpoint.
- Do not show invented confidence percentages, cost estimates, token usage, automation counts, live logs, actual model trace or a measured workflow result. Keep the reported 45% metric separate from the demonstration.
- The agent approval controls are illustrative, not evidence of an implemented approval system. Make all controls keyboard accessible, status changes clear, and animations optional with a reduced-motion fallback. The factual case study must remain readable without the demo.

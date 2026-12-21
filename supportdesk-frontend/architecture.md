# AI IT Support Desk — Architecture & Design

## Product architecture

- React + TypeScript + Vite frontend.
- Existing Spring Boot API remains the system of record for authentication, tickets, workflow, comments, dashboard metrics and email-triggering actions.
- FastAPI and the trained scikit-learn models remain behind the Spring Boot ticket-creation flow; the browser does not call the ML service directly.
- API base URL is configurable with `VITE_API_BASE_URL`, defaulting to `http://localhost:8080` for local development.
- JWT is stored in browser session storage for this local prototype and sent as a Bearer token for protected API requests.

## Design movement

### Chosen direction: Editorial operations console

A calm, high-trust support operations interface combining a warm paper-like canvas with a dark ink navigation rail, restrained cyan highlights and compact data-dense cards.

### Core principles

1. Make operational truth visible immediately: counts, workflow state and priority are always easy to scan.
2. Use hierarchy over decoration: one strong page title, clear sections and compact evidence-rich cards.
3. Make every action reversible or explicit: filters, workflow controls and ticket actions communicate state.
4. Keep the product human: concise language, useful empty states and subtle motion instead of noisy effects.

### Color philosophy

Ink navy anchors trust and focus. Warm ivory keeps the workspace approachable and reduces the sterile feel of generic admin software. Electric cyan is the signature action color for AI and workflow progress; amber and coral are reserved for attention and urgency.

### Layout paradigm

A fixed left rail establishes orientation, while the main workspace uses a wide editorial column with a narrow contextual insight column. Detail panels slide into the same workspace instead of sending the user through disconnected pages.

### Signature elements

- A small “AI triage” cyan marker appears beside model-derived category and priority values.
- Ticket cards use a left priority rule and a compact status lozenge to create a readable visual rhythm.
- The dashboard opens with a quiet “operational pulse” strip rather than a generic hero banner.

### Interaction and animation

Use 160–220ms ease-out transitions for cards, filters and overlays. Animate only state changes: counters fade upward once, ticket rows lift 2px on hover, and the detail drawer enters from the right. Avoid perpetual motion and decorative loaders.

### Typography

Use Plus Jakarta Sans for UI text and Space Grotesk for large numbers and section headings. Titles are compact and confident; body copy is 14–15px with generous line height. Labels are uppercase only for metadata and use letter spacing sparingly.

### Brand essence

AI IT Support Desk is the clear, intelligent command center for teams that resolve workplace technology issues. Personality: composed, sharp, dependable.

### Brand voice

- Headline: “Keep every issue moving.”
- Microcopy: “AI triage is ready. Your team decides what happens next.”

### Wordmark and logo

A compact “pulse bracket” mark: two offset rounded brackets surrounding a cyan dot, suggesting a ticket entering a guided workflow. The wordmark is “Support Desk” with “AI” set in the cyan signature color.

### Signature brand color

Signal cyan: `#36D7D9`.

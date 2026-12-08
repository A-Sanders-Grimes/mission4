# M4 · Garage Car Build & Spec Registry

React 19 + Vite application built with React Hook Form, Zod, and TanStack Query v5.

## How to Run
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`

## Why This Domain
Continuing the automotive theme from earlier work, I chose a Car Build & Spec Registry instead of a generic contact form so the form validates realistic vehicle data (model, year range, tuning spec tier, matching email confirmation, and build notes) while syncing entries through TanStack Query.

## AI Usage
I used Gemini as a coding assistant to help structure the Zod validation schema, accessible error attributes, and TanStack Query v5 query/mutation flow.
Example prompt: "Create a car build registration form in React Hook Form + Zod with TanStack Query v5 invalidation and Zod safeParse response validation."
I manually verified keyboard navigation, field validation messages, loading/error/success states, and the corrupt-payload toggle in the browser.
I reviewed and adapted the automotive copy and styling.

## Security Note
Session tokens should be stored in `HttpOnly`, `SameSite` cookies rather than `localStorage` so browser JavaScript (or any XSS script) cannot read them. Client-side Zod validation improves UX, while real validation and authorization must always be enforced on the server.

## Autopsy
1. I used a single Zod schema (`carBuildSchema`) with `zodResolver` for field rules, numeric year coercion, and `.refine()` email matching, and `remoteBuildsListSchema.safeParse` for runtime API response checks.
2. I paired `useMutation` with `queryClient.invalidateQueries({ queryKey: ["garage-builds"] })` so creating a build updates query cache state while providing clear `role="status"` and `role="alert"` feedback.
3. I added a corrupt-payload test toggle in `BuildLogList` to demonstrate `safeParse` catching invalid types before rendering.
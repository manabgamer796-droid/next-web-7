<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep NEXT WEB portfolio, team, service and pricing content in `src/data/` rather than visual components so non-design updates stay centralized and reusable.
- Use TanStack server functions for app-internal work and Lovable Cloud for persisted enquiries; do not introduce another backend or router.

- Service films use optimized loops of current real website captures, with visibility-driven playback and reduced-motion poster fallback to keep media accurate and lightweight.
- Portfolio cards open accessible image previews with uncropped 16:9 captures and preserve the original external project URL in each preview.

- Website and application development share data-driven page sections; application package ranges derive from numeric website ranges so the doubling rule cannot drift.
- Company narrative, contact destinations and the six-stage approach live in src/data/agency.ts for consistent reuse across pages.

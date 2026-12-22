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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The home page stays in src/routes/index.tsx without a header; /results is a separate case-study page. Reuse hand-drawn SVG doodles from src/components/landing/doodles.tsx so both pages share the owner's theme.
- The booking link is the CALENDLY constant at the top of src/routes/index.tsx. Why: one place to change it.
- Keep mechanism data in a browser-safe src/lib module; the single-page route renders it so the three-step count is testable.
- Reuse doodle SVGs for sketch frames and map connectors, with responsive positioning in global CSS; this keeps the diagrams readable without embedding text inside SVGs.
- Keep illustrative month appointments in a browser-safe data module and test the total; this prevents the displayed booking count drifting from the grid.
- Reference original proof and portrait images through Lovable asset pointers; the original host blocks cross-origin image rendering.
- Embed the public Cal.com booking page after FAQ using the shared booking URL; the hero month is illustrative and must not expose real appointments.

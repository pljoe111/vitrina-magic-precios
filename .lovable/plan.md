# Agent integrations (MCP) for Alchem — login-protected

Goal: let AI assistants (ChatGPT, Claude, Cursor, and Lovable chat) connect to Alchem and use its data through a small set of safe tools, after signing in.

## What you'll be able to ask an assistant

- "Show me the hot leads from the last 7 days"
- "How many leads came in this month, by classification?"
- "What's the price of Tirzepatide 60 mg, retail and wholesale?"
- "Is lot TZP-60-B260401 published, and does it have a certificate yet?"
- "Add lot MTC-10-B260402 as pending report"

## Sign-in is the part that needs a decision

Today the admin area is protected by one shared password (`alchem` + a password), not by real user accounts. An assistant connecting over MCP can't use a shared password — it needs a real login it can send you through.

So this plan adds a proper email + password login for you (and any teammate you invite), used only for the MCP connection and, optionally, later for the admin area. The shared admin password keeps working exactly as it does now; nothing about the existing admin screens changes.

Steps:
1. Turn on email login in the backend and create your account (I'll ask for the email address; you set the password on first sign-in).
2. Add a simple sign-in page and an approval screen that appears when an assistant asks to connect ("Connect Claude to your account — Approve / Deny").
3. Only accounts marked as staff get access to lead and batch tools. Everyone else sees only public data.

## Tools exposed

Read-only (safe):
- `list_products` — catalog with prices per size, retail and both wholesale tiers.
- `list_batches` — lot numbers, product, status, whether a certificate is attached.
- `list_leads` — recent leads with score and classification (staff only).
- `lead_stats` — counts by classification and time window (staff only).

Write (marked as changing data, so assistants confirm first):
- `create_batch` — add a lot number as "report pending" (staff only).

Prices always render with the MX$ prefix.

## Technical section

- Install `@lovable.dev/mcp-js` + `zod`; add `mcpPlugin()` from `@lovable.dev/mcp-js/stacks/supabase/vite` to `vite.config.ts`. It generates `supabase/functions/mcp/index.ts` at build time (never hand-edited).
- `src/lib/mcp/index.ts`: `defineMcp({ name: "alchem", title: "Alchem", auth: auth.oauth.issuer({ issuer: https://<project-ref>.supabase.co/auth/v1, acceptedAudiences: "authenticated" }) })`, issuer built from `import.meta.env.VITE_SUPABASE_PROJECT_ID`.
- One tool per file in `src/lib/mcp/tools/`; shared `src/lib/mcp/supabase.ts` factory (`supabaseForUser`, `supabaseAnon`) — no service-role key anywhere in MCP code.
- Authorization server: run `configure_oauth_server` (enables OAuth 2.1 + dynamic client registration) and migrate to asymmetric signing keys if needed.
- Consent route `/.lovable/oauth/consent` (`src/pages/OAuthConsent.tsx`) using `supabase.auth.oauth.getAuthorizationDetails/approve/deny`; new `/login` page must carry the `next` param through password sign-in so the connector returns correctly.
- Staff gate: `user_roles` table + `app_role` enum + `has_role()` security-definer function (roles never stored on a profile row). Leads/batches RLS policies gain `has_role(auth.uid(), 'admin')` for select/insert so `supabaseForUser` reads work under RLS; existing edge-function admin paths are untouched.
- Products tool reads `src/data/pricing.ts` / `src/data/products.ts` until the products table migration (still pending on the roadmap) lands, then switches to the table.
- Deploy the `mcp` function and run the manifest extractor after every MCP change; add the app to your Lovable workspace as a connector at the end.

## Not included

- Nothing public: no tool is callable without signing in.
- The pending products-to-database migration stays a separate task.

# comments-replier

Personal Instagram comments replier: answers comments that match a keyword and optionally sends a private reply.

NestJS (Fastify), MongoDB and the Meta Graph API. The dashboard lives in `comments-replier-frontend`.

## Setup

Requires Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

Production: `npm run build && npm start`.

## API

All routes are prefixed with `/api`.

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| GET | `/accounts` | `x-api-key` | Connected accounts |
| POST | `/accounts/connect` | `x-api-key` | Connects an account from a Facebook short-lived token |
| GET | `/posts?igUserId=` | `x-api-key` | 12 most recent posts |
| GET | `/rules?igUserId=` | `x-api-key` | Rules of an account |
| POST | `/rules` | `x-api-key` | Creates a rule |
| PATCH | `/rules/:id` | `x-api-key` | Updates a rule. An empty `dmMessage` removes it |
| DELETE | `/rules/:id` | `x-api-key` | Deletes a rule |
| GET | `/webhooks/instagram` | verify token | Meta subscription handshake |
| POST | `/webhooks/instagram` | `X-Hub-Signature-256` | Comment events |
| GET | `/cron/refresh-tokens` | `Authorization: Bearer <CRON_SECRET>` | Renews tokens expiring within 15 days |

## Rule matching

- The keyword matches a whole word, ignoring case. `*` matches any comment.
- Only one rule answers each comment. A rule for a specific post wins over a global one, and a keyword wins over `*`.
- Comments written by the account itself are ignored, and each comment is answered once.

## Meta app

- Permissions: `instagram_basic`, `instagram_manage_comments`, `instagram_manage_messages`, `pages_show_list`, `pages_read_engagement`, `pages_manage_metadata`.
- Webhooks > Instagram: callback `https://<your-domain>/api/webhooks/instagram`, verify token `WEBHOOK_VERIFY_TOKEN`, field `comments`.
- The app must be Live. According to Meta's documentation, `comments` notifications also require Advanced Access.

## Token renewal

`vercel.json` schedules the cron weekly. On other hosts, call the route with an external scheduler. The response lists accounts under `needsReconnect` when Meta does not extend the expiration; sign in again for those in the dashboard.

# Security Specification — Flavorist Fast Food Setup Sale

## Data Invariants
1. Public visitors may ONLY create new documents in `/messages/{messageId}` with exact keys `['name', 'message', 'source', 'createdAt']`.
2. `name` must be a non-empty string (`1..100` chars); `message` must be a non-empty string (`1..2000` chars); `source` must equal `'website'`; `createdAt` must equal `request.time`.
3. Visitor messages are immutable after submission (`allow update: if false;`).
4. Only verified administrators (`email_verified == true` and email in the configured admin allowlist, or UID present in `/admins/{uid}`) may `get`, `list`, or `delete` documents in `/messages`.
5. `/admins/{adminUid}` is read-only for the matching signed-in UID and non-writable by all clients (zero self-promotion).
6. All unmatched paths deny read and write by default.

## Dirty Dozen Adversarial Payloads
1. Unauthenticated `list` on `/messages` -> DENIED
2. Authenticated non-admin `list` on `/messages` -> DENIED
3. Authenticated spoofed admin email with `email_verified: false` -> DENIED
4. Unauthenticated `get` on `/messages/{id}` -> DENIED
5. Unauthenticated `delete` on `/messages/{id}` -> DENIED
6. `create` on `/messages/{id}` with extra shadow field `{ isAdmin: true }` -> DENIED
7. `create` on `/messages/{id}` with empty `name: ""` or `name` > 100 chars -> DENIED
8. `create` on `/messages/{id}` with `message` > 2000 chars or non-string -> DENIED
9. `create` on `/messages/{id}` with spoofed `source: "admin"` -> DENIED
10. `create` on `/messages/{id}` with backdated client timestamp `createdAt` != `request.time` -> DENIED
11. `create` on `/messages/{invalid/id}` with oversized or invalid ID characters -> DENIED
12. `create` on `/admins/{attackerUid}` to self-grant admin role -> DENIED

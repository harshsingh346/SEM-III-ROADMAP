# Security Specification — Sem III Roadmap (Firestore)

## 1. Data Invariants

1. **Identity & Ownership**:
   - Every `/userProgress/{userId}` document can only be created, read, updated, or deleted by the authenticated, email-verified user whose `request.auth.uid == userId`.
   - `ownerId` and `createdAt` are immutable on `/userProgress/{userId}`.
   - `email` in `/userProgress/{userId}` MUST match `request.auth.token.email` and is never exposed in `/leaderboard/{userId}`.
2. **No Blanket Listing / PII Isolation**:
   - `allow list` on `/userProgress/{userId}` is **denied** (`if false`). No user can enumerate other users' emails or private progress.
   - `/leaderboard/{userId}` contains **zero PII** (no `email`, phone, address). `allow list` explicitly checks `resource.data.isPublic == true && resource.data.completedCount >= 0 && resource.data.completedCount <= 150`.
3. **Anti-Spoofing & Atomicity Guarantee (`getAfter`)**:
   - Every `create` or `update` on `/leaderboard/{userId}` MUST verify via `getAfter(/databases/$(database)/documents/userProgress/$(userId))` that `completedCount` in the leaderboard equals `completedCount` in the user's private progress doc (which itself equals `completedIds.size()`).
   - Users cannot inflate their leaderboard rank without updating their own topic checklist atomically in the same batch.
4. **Strict Payload Boundaries**:
   - Path IDs match `^[a-zA-Z0-9_\-]+$` and length `<= 128`.
   - `completedIds` is a `list` with `.size() <= 150`, and when non-empty `completedIds[0] is string`.
   - `completedCount == completedIds.size()`.
   - `displayName` length `1..60`; `photoURL` length `<= 500` and either `""` or starts with `https://`.
   - All timestamps must equal `request.time`.
   - No shadow/extra fields are allowed on `create` (`hasAll` + `hasOnly`) or `update` (`affectedKeys().hasOnly(...)`).
5. **Email Verification**:
   - All writes require `request.auth != null && request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Be Denied)

1. **Unauthenticated read of private progress**: `GET /userProgress/alice` with `auth = null` -> `PERMISSION_DENIED`.
2. **Cross-user PII read**: `GET /userProgress/alice` as `bob` -> `PERMISSION_DENIED`.
3. **List/scrape user emails**: `LIST /userProgress` as `bob` -> `PERMISSION_DENIED`.
4. **Owner spoofing on create**: `CREATE /userProgress/bob` with `{ ownerId: "alice", ... }` -> `PERMISSION_DENIED`.
5. **Unverified email write**: `CREATE /userProgress/bob` with `email_verified: false` -> `PERMISSION_DENIED`.
6. **Shadow field injection**: `CREATE /userProgress/bob` adding `{ isAdmin: true }` -> `PERMISSION_DENIED`.
7. **Email spoofing in private doc**: `CREATE /userProgress/bob` with `{ email: "alice@gmail.com" }` while token email is `"bob@gmail.com"` -> `PERMISSION_DENIED`.
8. **Fake leaderboard score without matching progress**: `WRITE /leaderboard/bob` with `{ completedCount: 107 }` while `/userProgress/bob` has `completedCount: 3` -> `PERMISSION_DENIED`.
9. **Leaderboard score mismatch on completedIds**: `CREATE /userProgress/bob` with `{ completedIds: ["coa-1"], completedCount: 99 }` -> `PERMISSION_DENIED`.
10. **Array flooding / DoW attack**: `UPDATE /userProgress/bob` with `completedIds` containing 500 entries -> `PERMISSION_DENIED`.
11. **Timestamp spoofing**: `UPDATE /userProgress/bob` with `updatedAt: Timestamp(2099-01-01)` instead of `request.time` -> `PERMISSION_DENIED`.
12. **Mutating immutable `createdAt` or `ownerId` / poisoning `photoURL` with `javascript:`**: `UPDATE /userProgress/bob` changing `createdAt`, or `UPDATE /leaderboard/bob` with `photoURL: "javascript:alert(1)"` -> `PERMISSION_DENIED`.

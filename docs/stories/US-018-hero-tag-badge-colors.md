# US-018 Hero role and years as colored tag badges

## Status

implemented — awaiting visual review

## Lane

tiny

## Product Contract

`TagBadge` accepts `color`: `neutral` (default), `sky-soft`, `sky`, or `sky-strong`.
All non-neutral tones stay inside the sky accent system so more than two badges
can be told apart without a second hue.

Hero renders two pills from profile data: `role` (`sky`) and
`yearsOfExperience` (`sky-strong`). Tech-stack badges stay `neutral`.

## Relevant Product Docs

- `docs/product/design-system.md`
- `docs/DESIGN.mdc`
- `docs/product/sections.md`

## Acceptance Criteria

- [x] `TagBadge` `color` defaults to `neutral`.
- [x] Sky steps are `sky-soft`, `sky`, and `sky-strong`, including dark mode.
- [x] Hero shows `profile.role` and `profile.yearsOfExperience` as separate badges.
- [x] Badges wrap on narrow screens (`flex-wrap`).
- [x] Product docs updated.
- [ ] `npm run lint:check && npm run prettier:check && npm run build` pass. Lint and prettier passed; production build was not run in this pass.

## Design Notes

- UI surfaces: Hero badge row; shared `TagBadge`.
- Domain rules: do not introduce a non-sky accent for badges.
- Commands / queries / API / tables: none. Public MCP profile projection is unchanged.

## Validation

| Layer       | Expected proof                                                  |
| ----------- | --------------------------------------------------------------- |
| Unit        | n/a                                                             |
| Integration | n/a                                                             |
| E2E         | n/a                                                             |
| Platform    | `npm run lint:check && npm run prettier:check && npm run build` |
| Release     | Visual review of hero badges in light and dark                  |

## Harness Delta

Story packet and backlog row for the badge color contract.

## Evidence

`npm run lint:check` and `npm run prettier:check` passed. `curl http://localhost:3000` shows two hero pills: `Frontend Engineer` (`border-sky-300 bg-sky-100`) and `4+ Years` (`border-sky-700 bg-sky-700 text-white`), inside `flex flex-wrap`. Browser screenshot and `npm run build` were skipped.

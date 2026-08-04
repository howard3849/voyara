# Versioning

Voyara uses semantic versioning.

- Patch: bug fixes and polish
- Minor: new working capabilities
- Major: incompatible architecture or schema changes

Before each ZIP:

1. Increment VERSION.
2. Synchronize `src/version.js`, `package.json`, Settings, README, CHANGELOG, and asset `?v=` references.
3. Search for stale active version strings.
4. Validate JavaScript syntax.
5. Package the repository root as `voyara-x.y.z.zip`.

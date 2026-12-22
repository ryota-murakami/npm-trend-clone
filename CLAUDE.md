- **🔴 CRITICAL** Write e2e testing once you verified for prevent regression. Must use captured real api data for MSW's handler.
- **🔴 CRITICAL** run test/typecheck/build/lint parallel before end session to verify all passing green. Otherwise fix all them.

## Local Development

### Test Account (seed)

| Field    | Value              |
|----------|--------------------|
| Email    | `test@example.com` |
| Password | `testpassword123`  |
| Name     | `Test User`        |

```bash
# Start local DB
docker compose up -d postgres

# Run seed
pnpm db:seed
```
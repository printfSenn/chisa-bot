# Security

## Secrets

Never commit `.env`, bot tokens, API keys, database URLs with credentials, or runtime save files. Keep secrets in local environment variables or the deployment platform's secret manager.

Run the local scanner before pushing:

```bash
npm run security:scan
```

GitHub Actions runs the same scanner on every push and pull request. A passing scan is a guard, not a replacement for rotating credentials after exposure.

## If a secret is exposed

1. Revoke or rotate the credential immediately.
2. Remove the file or value from the current tree.
3. Purge it from Git history if it was committed.
4. Check deployment environment variables and local backups.

Do not paste the credential into an issue, pull request, log, or chat message.

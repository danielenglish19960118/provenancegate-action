# ProvenanceGate — AI Code Provenance & Review Gate (GitHub Action)

Scan changed files for declared AI-generated markers, human-review markers, secret-like strings and sensitive paths. Fails the job on BLOCK.

## Usage

```yaml
name: ProvenanceGate
on: [pull_request]
jobs:
  provenance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: danielenglish19960118/provenancegate-action@v1
        with:
          fail-on: BLOCK
```

## Inputs

| Input | Default | Description |
|---|---|---|
| `files` | all tracked source files | Space-separated paths to scan |
| `api-url` | hosted ProvenanceGate endpoint | API base URL (or RapidAPI proxy) |
| `rapidapi-key` | empty | Only when using the RapidAPI proxy |
| `fail-on` | `BLOCK` | `BLOCK` or `WARN` |

## Marker convention

- Declare AI code: a comment containing `AI-generated`.
- Declare review: a comment containing `@reviewed-by` followed by the reviewer handle.
- AI-declared and unreviewed in a sensitive path (auth, payment, crypto, session, admin, migration, PII) blocks. Secret-like strings always block and are redacted in findings.

## Pricing

The Action is free. API usage on RapidAPI: Basic free 100 requests, Pro $49 for 5,000, Ultra $149 for 25,000, Mega $499 for 100,000.

Also listed on API.market: [ProvenanceGate API - AI-generated code checker](https://api.market/store/turtleenglish/provenancegate-api) - Free $0/month for 100 requests, Starter $49 for 5,000, Growth $149 for 25,000, Scale $499 for 100,000.

## Honest limits

ProvenanceGate detects declared markers. It cannot prove unmarked code is human-written and cannot catch AI code with no marker. It is not legal advice and not a compliance certification. The evidence ledger is tamper-evident, not third-party notarization.

## Publish checklist (account needed)

- [ ] Create public repo `danielenglish19960118/provenancegate-action`, push this folder, tag `v1`
- [ ] Publish to GitHub Marketplace from the release (accept Marketplace terms, categories: Code quality / Security)
- [ ] Add 3D Taiwan cover/logo from parent pack assets, fill every Marketplace field, description no links
- [ ] Screenshot before Publish, user confirms

Note: a full GitHub App (checks API, PR comments) needs a hosted webhook service and GitHub App registration; this composite Action is the free, no-server first step.

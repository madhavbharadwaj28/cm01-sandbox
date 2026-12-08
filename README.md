# cm01-sandbox

Sandbox for testing branch rules and release automation (CM-01). **Dummy content only.**

Branches: `main` → `non-prod/cm01-sandbox` → `prod/cm01-sandbox`.

| Rule | Enforced by |
|---|---|
| Branch `feature/KEY-123-…`, `bugfix/KEY-123-…` or `hotfix/KEY-123-…` | `cm01-checks` |
| Jira key in the branch name or PR title | `cm01-checks` |
| Feature PRs into `main` only; `main` → non-prod → prod; hotfix → non-prod | `cm01-checks` |
| No direct or force pushes to deploy branches | rulesets |
| Release PR into prod needs code-owner approval | ruleset + CODEOWNERS |
| SemVer tag + GitHub Release on every prod merge | `release.yml` |
| Back-merge PR prod → main when prod has changes main lacks | `back-merge.yml` |

Typo fixed.

lower

x

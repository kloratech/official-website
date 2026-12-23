# Repository governance

The Kloratech maintainers own the website and its original branding and content. The repository is public but currently has no open-source license. Confirm rights separately for third-party assets and portfolio material.

Use issues to describe work and pull requests to review changes. Link PRs to their issues and document verification and remaining work; keep incomplete changes as drafts. Obtain the owner's approval before merging. The main-branch ruleset requires pull requests, prevents force pushes and deletion, and requires review conversations to be resolved. It currently requires zero formal GitHub approvals to avoid locking out a solo maintainer; this does not replace the owner's approval requirement.

Private vulnerability reporting is enabled on GitHub. Do not disclose security details, secrets, or customer data in public issues. Follow [SECURITY.md](../SECURITY.md) for reports.

Once the CI workflow has merged and its check runs on main-targeting pull requests, add that verified check to the ruleset. Review the rules and reviewer requirements as the team grows, and verify release automation can pass required checks before enabling it.

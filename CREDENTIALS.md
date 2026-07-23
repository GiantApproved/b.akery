# Credentials for your agent

Your agent needs your keys. It should never see them, and neither should your chat window.

## The setup, once

1. **Put every key in a password manager vault.** One vault, in your browser, the normal way. Name each item plainly: "Twilio", "Cloudflare", "Stripe".
2. **Give your agent a service account for that vault.** Password managers issue machine logins that can read a single vault. Store that one token where your agent's computer can reach it, and nowhere else.
3. **Grant by naming, in one sentence.** When the agent needs a key: "The Cloudflare key is in the Ops vault." That sentence is the entire ceremony. The agent fetches the value at the moment of use.

## Why this matters to you

The key never appears in chat, on screen, or in your project files. Pasting a key into a conversation publishes it to that conversation forever. Rotating a leaked key means hunting every place it was pasted; rotating a vaulted key means replacing it once. And you stay the gate: an agent that must ask by name cannot quietly use what you never granted.

Three rules, no exceptions: never paste a secret into chat. Never commit one to a repository. Every key your project needs is written down *by name and location* in a manifest file, because a key nobody can name is a key nobody can rotate, hand over, or audit.

## For engineers

The mechanics, as run daily in the author's own operating practice:

- The service-account token lives in the OS keychain, not in an env file: `security find-generic-password -s <token-name> -w` (macOS).
- Retrieval is per-command, inside substitution, so values never persist in shell history or logs:
  `KEY=$(op item get "<item title>" --vault <vault> --fields label=<field> --reveal)` consumed immediately, echoed never.
- Scope the service account to one vault holding only agent-reachable secrets. Personal logins stay elsewhere.
- The named-item grant doubles as the human-in-the-loop control: agent permission layers can allow "get this named item" while refusing vault enumeration. The human sentence "X is in the vault" is the auditable grant event.
- The manifest (rule three above) maps each required credential to vault item + field labels, and marks any secret that exists only as a deploy-platform secret. Platform secrets are write-only: fine for runtime, unrecoverable for handover. The vault stays the system of record.

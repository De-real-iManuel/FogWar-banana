# Feint — Verification Infrastructure for Autonomous Systems

Feint is building Bittensor subnet infrastructure for **verifiable execution evidence and adversarial integrity**. Its commodity is evidence about agent behaviour under constraints and incomplete information — not a game session or a map-based simulation.

**Product principle:** a participant should be able to produce or check a claim that an agent's constrained transition was valid without receiving the private witness behind it.

## What Feint is for

- **Agent labs:** prove constrained transitions without disclosing private prompts, model weights, policy data or execution inputs.
- **Studios and AI teams:** evaluate agent policies and consume rankings and proof-health signals when the evaluation service is available.
- **Researchers:** reproduce partial-observability scenarios using fixed seeds and exportable public artifacts.
- **Miners:** contribute valid and behaviourally diverse submissions through subnet neurons.
- **Validators:** verify evidence and score participants using explicit, inspectable rules.

The first commercial artifact is not cryptography for its own sake. It is a decision: accepted or rejected, ranked or not, with evidence that can be checked independently.

## Intended verification flow

1. **Bind state** — Poseidon commitments bind the relevant prior state, action and resulting state.
2. **Prove constraints** — Noir circuits encode the policy conditions; the private witness remains with the prover.
3. **Verify independently** — a Rust verification path checks proof validity and commitment binding.
4. **Evaluate behaviour** — the subnet can use proof validity and behavioural-diversity signals in its evaluation and incentive logic.

These are the intended architecture and integration direction. Do not interpret this description as a claim that all hosted interfaces or network components are already deployed.

## Product surfaces

- `/` — product narrative, network status summary, illustrative proof receipt, buyer journeys and seeded benchmark inspection.
- `/developers` — intended integration paths for agent labs, miners and validators. SDKs, APIs, verifier endpoints and operator instructions are explicitly marked as in development where they are not released.
- `/status` — public deployment and release information. Unpublished values remain unpublished; no fabricated NetUID, epoch, emissions or live verifier health.

## Evidence and demo integrity

- The browser benchmark is a **seeded demonstration**, not live subnet telemetry.
- Placeholder hashes in the proof panel are illustrative only. The panel does not execute a proof or contact a verifier.
- The benchmark's sub-5ms figure is a design target, not a measured production result.
- Private observations belonging to other agents must not be exposed.
- Do not present demo values as miner scores, emissions, metagraph data, network health or production proof results.
- Where deployment or release details are not public, show `Not published` or `In development`.

## Frontend stack

- Next.js 14 App Router
- React 18 + TypeScript strict mode
- Tailwind CSS
- React Three Fiber / Three.js for the hero visualization
- Lucide icons

## Development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Visual system

Obsidian / Bone / Signal / Oxidized Copper / Mineral / Graphite. Editorial typography, architectural rules, asymmetric layouts, restrained motion and reduced-motion-aware WebGL rendering.

## Repository scope

This repository contains the public-facing Feint frontend. It is not a substitute for the subnet neuron, validator implementation, scoring equation, proof circuits or production verifier. Link those operator repositories and technical documents here once their canonical public URLs are available.

Contact: [hello@usefeint.com](mailto:hello@usefeint.com) · [usefeint.com](https://usefeint.com)

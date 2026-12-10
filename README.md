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



## Interactive product surfaces

The landing page includes three explicitly local demonstration surfaces:

- **Hero verification field:** drag to inspect the layered commitment and identity visualization.
- **Proof walkthrough:** advance through state commitment, proof construction, verification and behavioural evaluation. Placeholder values are labelled; verification remains `NOT EXECUTED` and evaluation remains `NOT SCORED` because no live verifier is connected.
- **Seeded benchmark:** the 20-agent field advances through deterministic browser-only frames. It is labelled as demo data and does not report live subnet telemetry.

The architecture explorer is selectable by layer, and the four-step verification flow navigates to the matching proof walkthrough stage. All automatic movement respects `prefers-reduced-motion`.

## Design system

The frontend follows a deliberately restrained editorial system rather than a generic SaaS template:

- **Display:** Space Grotesk, 500–600; responsive 54–86px headlines, approximately 0.98 line-height and tight negative tracking.
- **Body:** IBM Plex Sans, 400–500; 14–16px with generous 1.7–1.85 line-height.
- **Technical labels:** IBM Plex Mono, 400–500; 9–12px uppercase metadata.
- **Tokens:** ink `#171A16`, paper `#F1EFE7`, signal accent `#E76543`, muted `#85877F`, rule `#D5D2C8`.
- **Composition:** 12-column asymmetric hero, variable section widths and density, editorial split layouts and squared-off technical panels.
- **Motion:** one staggered hero reveal (80ms stagger, 600ms, `cubic-bezier(0.22, 1, 0.36, 1)`) and a compacting sticky navigation after 48px scroll. Reduced-motion preferences are respected.
- **Visual restraint:** no gradients, no fake customer logos, no invented telemetry, and no decorative animation that competes with the product evidence.

## Repository scope

This repository contains the public-facing Feint frontend. It is not a substitute for the subnet neuron, validator implementation, scoring equation, proof circuits or production verifier. Link those operator repositories and technical documents here once their canonical public URLs are available.

Contact: [hello@usefeint.com](mailto:hello@usefeint.com) · [usefeint.com](https://usefeint.com)

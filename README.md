# Feint — Frontend

The public-facing frontend for Feint, a Bittensor subnet building cryptographic verification and adversarial integrity infrastructure for autonomous agents.

## Product narrative

Feint addresses three connected trust problems:

1. **Execution evidence** — an agent's own logs and claims are not independent proof that an action respected its constraints.
2. **Privacy** — verification should not require publishing model weights, prompts, reward functions, strategies or sensitive execution inputs.
3. **Sybil resistance** — decentralised networks need signals about behavioural independence, not just a count of registered identities.

The intended verification flow binds execution state with Poseidon commitments, expresses constraints through Noir circuits, checks proofs through a Rust verification path, and makes evidence useful to network-level integrity and incentive mechanisms.

The adversarial arena is a benchmark environment used to evaluate behaviour under partial observability. It is not the product itself. The landing page's roster and metrics are seeded browser demonstration data, not live subnet telemetry. A sub-5ms verifier figure is described as a design target, not a measured production result.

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

## Current page structure

- Hero: Feint's role as verification infrastructure for autonomous systems.
- Trust gap: execution evidence, privacy and Sybil resistance.
- Verification flow: commitment, proof, independent verification and network evaluation.
- Technology layers: Poseidon, Noir, Rust and Bittensor.
- Adversarial benchmark: seeded 20 × 12 arena and 20-identity roster.
- Use cases: agent guardrails, subnet integrity and private protocol execution.
- Developer integration: intended integration path, clearly marked as in development.

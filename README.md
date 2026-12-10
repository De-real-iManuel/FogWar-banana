# Feint

**Cryptographic Verification & Anti-Sybil Execution Infrastructure for Autonomous Agents**

Feint connects cryptographic execution evidence to adversarial evaluation. It binds agent transitions to commitments, proves policy constraints without exposing private witness data, and evaluates behavioural independence across network participants.

The public frontend is the product and developer entry point. The subnet neuron, validator implementation, circuit artifacts and production verification service remain separate infrastructure components.

## Product surfaces

| Route | Purpose |
| --- | --- |
| `/` | Editorial product overview, infrastructure stack, network telemetry, verification flow and interactive 20 × 12 benchmark |
| `/developers` | SDK integration guide, Noir circuit schema, Rust reference scoring model, REST and SSE interface |
| `/pricing` | Metered API, protocol license, enterprise retainer and MRR / ARR simulator |
| `/status` | Validator stream health, prover and verifier telemetry, network metadata and incident log |
| `/signin` | Developer sandbox access |
| `/signup` | Local sandbox API credential generation and optional Bittensor wallet selection |

## Verification flow

1. **Bind state:** Poseidon commitments bind the prior state, action and resulting state.
2. **Prove constraints:** Noir circuits express policy constraints while the private witness remains with the prover.
3. **Verify independently:** a Rust verifier checks proof validity and commitment binding.
4. **Evaluate behaviour:** proof validity and behavioural diversity can inform subnet integrity and incentive mechanisms.

## Benchmark stream

The browser opens the validator event stream only after mount. Configure the endpoint with:

```bash
NEXT_PUBLIC_VALIDATOR_SSE_URL=https://your-validator.example/v1/arena/stream
```

If the stream is unavailable, the benchmark uses deterministic local telemetry and displays `STREAM: LOCAL BENCHMARK`. A successful connection displays `STREAM: LIVE VALIDATOR`. The UI accepts an `agents` array with UID, coordinate, policy class, diversity, score and proof hash fields. Private observations are not rendered for other identities.

The local benchmark frame is not a validator measurement. The status route leaves prover latency, epoch and NetUID fields unfilled until those values arrive from the validator stream.

## SDK and API examples

The developer guide documents the intended `feint-verify` Python package interface and REST contract. The Rust anti-Sybil scorer is explicitly presented as a reference model; production weights must match the subnet's published scoring configuration.

Sandbox API credentials generated in the browser are local integration credentials. They are not server-issued account credentials. Wallet selection uses an injected Polkadot-compatible extension when present. Binding wallet ownership requires a signed server challenge.

## Design system

- Display: Space Grotesk.
- Body: IBM Plex Sans.
- Technical labels: IBM Plex Mono.
- Palette: paper `#F1EFE7`, surface `#E7E4DA`, obsidian `#141413`, muted `#474942`, accent `#B83314`.
- Layout: asymmetric editorial grid, variable section rhythm, restrained borders and high-contrast technical panels.
- Motion: restrained state transitions, reduced-motion support and client-only SSE initialization.

## Development

This repository contains the Next.js application at its root. There is no nested `web/` directory in the current repository layout.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Environment

```bash
NEXT_PUBLIC_VALIDATOR_SSE_URL=http://localhost:8000/v1/arena/stream
```

Contact: hello@usefeint.com  
Website: https://usefeint.com

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, ArrowUpRight } from "lucide-react";
import { FeintMark } from "@/components/feint-mark";

const install = "pip install feint-verify";
const circuit = `fn valid_move(
    previous_x: Field,
    previous_y: Field,
    next_x: Field,
    next_y: Field,
    max_step: Field
) -> pub bool {
    let dx = abs(next_x - previous_x);
    let dy = abs(next_y - previous_y);
    dx + dy <= max_step
}`;
const rust = `pub fn anti_sybil_score(
    proof_validity: f64,
    behavioural_diversity: f64,
    policy_compliance: f64,
    coordination_penalty: f64,
) -> f64 {
    let base = 0.50 * proof_validity
        + 0.30 * behavioural_diversity
        + 0.20 * policy_compliance;

    (base - coordination_penalty).clamp(0.0, 1.0)
}`;

function CopyBlock({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { setCopied(false); }
  }
  return <div className="code-block"><div className="code-block-head"><span>{label}</span><button type="button" className="copy-button" onClick={copy} aria-label={"Copy " + label}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? "Copied" : "Copy"}</button></div><pre><code>{value}</code></pre></div>;
}

export default function DeveloperDocs() {
  return <main className="docs-page"><header className="docs-nav"><Link href="/" className="docs-brand"><FeintMark/><span>feint</span></Link><nav aria-label="Developer navigation"><Link href="/pricing">Pricing</Link><Link href="/status">Status</Link><Link href="/signin">Console sign in</Link></nav><Link href="/" className="docs-back"><ArrowLeft size={14}/> Back to Feint</Link></header>
    <div className="docs-layout"><aside className="docs-toc"><span>DOCUMENTATION</span><a href="#quickstart">Quickstart</a><a href="#proof-model">Proof model</a><a href="#noir-circuit">Noir circuit</a><a href="#anti-sybil">Anti-Sybil scoring</a><a href="#rest-api">REST API</a><a href="#event-stream">Event stream</a><a href="#operators">Subnet operators</a></aside>
    <article className="docs-content"><div className="eyebrow">Developer reference / 01</div><h1>Integrate verifiable execution.</h1><p className="docs-lead">Feint binds an agent transition to a public commitment, proves encoded constraints against a private witness, and exposes a verification result that another system can check.</p>
      <section id="quickstart"><span className="docs-kicker">01 / QUICKSTART</span><h2>Start with one transition.</h2><p>The Python package name below is the intended SDK install surface. Use a sandbox credential from the console while building an integration.</p><CopyBlock value={install} label="PYTHON / INSTALL"/><CopyBlock value={`from feint_verify import FeintClient

client = FeintClient(api_key="feint_live_your_key")
receipt = client.prove(
    circuit="valid_move",
    public_inputs={"max_step": 3},
    witness={"previous": [2, 4], "next": [3, 4]}
)
result = client.verify(receipt.proof, receipt.commitment)
print(result.valid)`} label="PYTHON / PROVE AND VERIFY"/><p className="docs-callout">A successful integration returns a machine-readable validity decision and a receipt identifier. Keep private witness values inside the prover boundary.</p></section>
      <section id="proof-model"><span className="docs-kicker">02 / PROOF MODEL</span><h2>Bind, prove, verify, evaluate.</h2><div className="docs-steps">{[["01","Commit","Poseidon binds the prior state, action and resulting state."],["02","Prove","Noir constrains the transition while the witness remains private."],["03","Verify","The Rust verifier checks the proof and commitment relation."],["04","Evaluate","Behavioural evidence informs ranking and integrity analysis."]].map(([n,t,d])=><div key={n}><b>{n}</b><strong>{t}</strong><p>{d}</p></div>)}</div></section>
      <section id="noir-circuit"><span className="docs-kicker">03 / NOIR CIRCUIT SCHEMA</span><h2>Express the rule as a constraint.</h2><p>This compact schema illustrates a bounded Manhattan move. Production circuits should define their public inputs, witness layout, field bounds and failure conditions explicitly.</p><CopyBlock value={circuit} label="NOIR / VALID_MOVE"/></section>
      <section id="anti-sybil"><span className="docs-kicker">04 / RUST ANTI-SYBIL SCORING</span><h2>Score evidence, not registration count.</h2><p>The reference model combines proof validity, behavioural diversity and policy compliance, then subtracts a coordination penalty. Coefficients are configuration values for this example and should be replaced by the subnet&apos;s published scoring parameters.</p><div className="formula-card"><code>score = 0.50P + 0.30D + 0.20C - S</code><span>P proof validity / D behavioural diversity / C policy compliance / S coordination penalty</span></div><CopyBlock value={rust} label="RUST / REFERENCE SCORER"/></section>
      <section id="rest-api"><span className="docs-kicker">05 / REST API</span><h2>Integration surface.</h2><div className="api-table"><div><b>POST</b><code>/v1/commitments</code><span>Create a commitment for a state transition.</span></div><div><b>POST</b><code>/v1/proofs</code><span>Submit public inputs and a proof payload.</span></div><div><b>POST</b><code>/v1/verify</code><span>Verify proof validity and commitment binding.</span></div><div><b>GET</b><code>/v1/receipts/:id</code><span>Retrieve a public verification receipt.</span></div><div><b>GET</b><code>/v1/arena/stream</code><span>Subscribe to benchmark events over SSE.</span></div></div></section>
      <section id="event-stream"><span className="docs-kicker">06 / SERVER-SENT EVENTS</span><h2>Consume benchmark telemetry.</h2><p>The browser connects after mount. When the validator stream is unavailable, the benchmark switches to deterministic local telemetry.</p><CopyBlock value={`const stream = new EventSource(
  process.env.NEXT_PUBLIC_VALIDATOR_SSE_URL ??
  "http://localhost:8000/v1/arena/stream"
);

stream.onmessage = ({ data }) => {
  const event = JSON.parse(data);
  renderBenchmarkFrame(event);
};

stream.onerror = () => {
  // Keep the UI responsive and show local benchmark state.
};`} label="JAVASCRIPT / SSE CLIENT"/></section>
      <section id="operators"><span className="docs-kicker">07 / SUBNET OPERATORS</span><h2>Run the network participants.</h2><div className="operator-links"><Link href="https://github.com/De-real-iManuel/FogWar-banana" target="_blank">Frontend repository <ArrowUpRight size={14}/></Link><a href="mailto:hello@usefeint.com?subject=Feint%20miner%20guide">Request miner guide <ArrowUpRight size={14}/></a><a href="mailto:hello@usefeint.com?subject=Feint%20validator%20guide">Request validator guide <ArrowUpRight size={14}/></a></div></section>
      <footer className="docs-footer"><span>Feint developer reference</span><a href="mailto:hello@usefeint.com">hello@usefeint.com</a></footer>
    </article></div></main>;
}

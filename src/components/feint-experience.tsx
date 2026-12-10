"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ShieldCheck, Menu, X, Fingerprint, LockKeyhole, ScanEye, Workflow } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FeintMark } from "./feint-mark";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false, loading: () => <div className="scene-loading"><span>INITIALISING EXECUTION FIELD</span></div> });

const ecosystem = ["Bittensor", "Noir", "Zero Knowledge", "Rust", "zkVerify", "BN254"];
const problemRows = [
  ["01", "An action is not evidence", "A model can report that it followed a policy. A log can record that it called a tool. Neither independently proves that the transition was valid or that the constraints were respected."],
  ["02", "Verification should not expose the witness", "The evidence should travel without forcing teams to publish model weights, prompts, reward functions, private strategies, customer records or other sensitive execution data."],
  ["03", "Twenty identities can still be one actor", "Permissionless systems need to reason about behavioural independence, not just wallet counts. Coordinated or cloned participants can distort incentives while appearing to be separate contributors."]
];
const steps = [
  ["01", "Bind the state", "Poseidon commitments bind the relevant prior state, action and resulting state into a compact cryptographic reference."],
  ["02", "Prove the rules", "Noir circuits encode the constraints that must hold. The private witness stays with the prover; the proof carries the claim."],
  ["03", "Verify the proof", "A Rust verification path checks the proof and its commitment binding independently of the agent that produced it."],
  ["04", "Evaluate the behaviour", "The subnet can reason about valid execution and behavioural diversity before outcomes feed into its incentive and settlement logic."]
];
const useCases = [
  ["01", "Agent guardrails", "Give autonomous agents verifiable boundaries around permissions, budgets, tool calls and state transitions - without publishing the internal policy or model."],
  ["02", "Subnet anti-Sybil integrity", "Make it harder for one operator to gain influence through coordinated identities by evaluating behaviour, not simply counting registrations."],
  ["03", "Private protocol execution", "Create independently checkable evidence for constrained execution while keeping proprietary strategies and sensitive inputs out of public view."]
];
const agentPositions = [[2,1],[6,2],[11,1],[16,2],[4,4],[9,4],[14,4],[18,5],[1,7],[6,7],[11,7],[16,8],[3,10],[8,9],[13,10],[18,10],[5,5],[10,2],[15,6],[12,9]];

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" className="brand-lockup" aria-label="Feint home"><FeintMark inverse={inverse} /><span>feint</span></Link>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const close = () => setOpen(false);
  return (
    <header className={compact ? "site-nav is-compact" : "site-nav"}>
      <div className="container nav-inner">
        <Brand />
        <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#approach" onClick={close}>Why Feint</a>
          <a href="#architecture" onClick={close}>Architecture</a>
          <a href="#benchmark" onClick={close}>Benchmark</a>
          <a href="#developers" onClick={close}>Developers</a>
          <Link href="/pricing" onClick={close}>Pricing</Link>
          <Link href="/status" onClick={close}>Status</Link>
        </nav>
        <Link className="nav-cta" href="/signin">Developer console <ArrowUpRight size={14} /></Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function Marquee() {
  const items = useMemo(() => ecosystem, []);
  return (
    <section className="trust-strip" id="ecosystem">
      <div className="container">
        <div className="trust-top"><span>Cryptography × autonomous systems × decentralised coordination</span><span>Core technologies and research context</span></div>
        <section className="marquee-window" aria-label="Core infrastructure stack">
          <div className="marquee-track" aria-hidden="true">
            <div className="marquee-group">{items.map((item, index) => <div className="marquee-item" key={item + index}>{item === "Bittensor" ? <Image src="/brand/bittensor-black.png" alt="" width={22} height={22} /> : item === "Rust" ? <Image src="/brand/rust.svg" alt="" width={23} height={23} /> : item === "zkVerify" ? <Image src="/brand/zkverify.svg" alt="" width={24} height={24} /> : <i className="marquee-dot" />}{item}</div>)}</div>
          </div>
        </section>
      </div>
    </section>
  );
}

function ArchitectureLayers() {
  const [active, setActive] = useState(0);
  const layers = [
    { icon: Fingerprint, tag: "01 / COMMITMENT", title: "Poseidon state binding", text: "Compact commitments bind the execution context so a proof is tied to the state transition it claims to validate.", detail: "The commitment is the reference point for every later claim. It binds the relevant prior state, action and resulting state without publishing the private witness that produced them.", output: "PUBLIC COMMITMENT" },
    { icon: LockKeyhole, tag: "02 / PROOF", title: "Noir constraint circuits", text: "Application-specific rules are expressed as circuits. Sensitive witness values remain private while the proof exposes whether constraints hold.", detail: "The prover evaluates the encoded constraints against private witness data. The proof communicates that the required relation holds without disclosing the values used to establish it.", output: "ZERO-KNOWLEDGE PROOF" },
    { icon: ScanEye, tag: "03 / VERIFICATION", title: "Rust verifier path", text: "A separate verification layer checks proof validity and commitment consistency instead of trusting the agent or its own reporting.", detail: "Verification is a separate responsibility from execution. A receiving system can check the proof and its binding to the committed transition without asking the original agent to vouch for itself.", output: "VERIFICATION DECISION" },
    { icon: Workflow, tag: "04 / COORDINATION", title: "Bittensor subnet incentives", text: "Adversarial evaluation and behavioural signals inform how independent participants are assessed within a decentralised network.", detail: "The subnet combines valid evidence with behavioural evaluation. The intended outcome is a signal that can inform participant ranking and incentives rather than a count of identities alone.", output: "NETWORK-LEVEL SIGNAL" }
  ];
  const current = layers[active];
  const ActiveIcon = current.icon;
  return (
    <section className="layers-section" id="stack">
      <div className="container">
        <div className="layers-heading"><div><div className="eyebrow">Under the hood</div><h2 className="section-heading">Four layers. <em>One verifiable claim.</em></h2></div><p>Feint connects cryptographic evidence to adversarial evaluation. Explore each responsibility in sequence; no single component is asked to be the source of truth for everything.</p></div>
        <div className="layers-explorer">
          <div className="layer-selector" role="tablist" aria-label="Feint architecture layers">
            {layers.map((layer,index) => <button type="button" role="tab" aria-selected={active===index} aria-controls="layer-detail" id={`layer-tab-${index}`} className={active===index?"layer-tab active":"layer-tab"} key={layer.tag} onClick={()=>setActive(index)}><span>{layer.tag}</span><strong>{layer.title}</strong><ArrowRight size={16}/></button>)}
          </div>
          <article className="layer-detail" id="layer-detail" role="tabpanel" aria-labelledby={`layer-tab-${active}`}>
            <div className="layer-detail-top"><span>ARCHITECTURE / {String(active+1).padStart(2,"0")} OF 04</span><ActiveIcon size={24} strokeWidth={1.4}/></div>
            <h3>{current.title}</h3><p>{current.detail}</p>
            <div className="layer-output"><span>OUTPUT</span><strong>{current.output}</strong></div>
          </article>
        </div>
        <div className="layers-foot"><span>PRIVATE WITNESS</span><i /><span>PUBLIC COMMITMENT</span><i /><span>INDEPENDENT VERIFICATION</span><i /><span>NETWORK-LEVEL EVIDENCE</span></div>
      </div>
    </section>
  );
}

type ArenaAgent = {
  uid: number; x: number; y: number; policyClass: string;
  diversity: number; score: number; zkProofHash: string;
};
type ValidatorAgent = Partial<ArenaAgent> & { id?: number; uid?: number; policy_class?: string; diversity_multiplier?: number; evaluation_score?: number; zk_proof_hash?: string };
const objective = { x: 10, y: 5 };
const policyClasses = ["Bayesian Bluffer", "Ambush Predator", "Objective Rusher", "Counter-Intel Scout", "Adaptive Meta-Learner"];
const localAgents: ArenaAgent[] = Array.from({ length: 20 }, (_, index) => {
  const position = agentPositions[index];
  return {
    uid: index + 1, x: position[0], y: position[1],
    policyClass: policyClasses[index % policyClasses.length],
    diversity: Number((0.96 - ((index * 17) % 43) / 100).toFixed(2)),
    score: Number((0.72 - ((index * 13) % 34) / 100).toFixed(3)),
    zkProofHash: "local-seed-" + (index + 1).toString(16).padStart(4, "0") + "-" + (index * 7919 + 0x2a41).toString(16)
  };
});

function Arena() {
  const [selectedUid, setSelectedUid] = useState(1);
  const [selectedCoord, setSelectedCoord] = useState({ x: 10, y: 5 });
  const [frame, setFrame] = useState(0);
  const [streamState, setStreamState] = useState<"local" | "live">("local");
  const [streamAgents, setStreamAgents] = useState<ArenaAgent[] | null>(null);
  const [lastEvent, setLastEvent] = useState("LOCAL FRAME 001");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setFrame((value) => value + 1), 1800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const streamUrl = process.env.NEXT_PUBLIC_VALIDATOR_SSE_URL || "http://localhost:8000/v1/arena/stream";
    let source: EventSource | null = null;
    let active = true;
    try {
      source = new EventSource(streamUrl);
      source.onopen = () => { if (active) setLastEvent("VALIDATOR STREAM CONNECTED"); };
      source.onmessage = (event) => {
        if (!active) return;
        try {
          const payload = JSON.parse(event.data) as { agents?: ValidatorAgent[]; frame?: number; timestamp?: string };
          if (Array.isArray(payload.agents) && payload.agents.length > 0) {
            const parsed = localAgents.map((base, index) => {
              const agent: ValidatorAgent = payload.agents?.find((item) => Number(item.uid ?? item.id ?? 0) === base.uid) ?? payload.agents?.[index] ?? {};
              return {
                ...base, ...agent,
                uid: base.uid,
                x: Number(agent.x ?? base.x), y: Number(agent.y ?? base.y),
                policyClass: String(agent.policyClass ?? agent.policy_class ?? base.policyClass),
                diversity: Number(agent.diversity ?? agent.diversity_multiplier ?? base.diversity),
                score: Number(agent.score ?? agent.evaluation_score ?? base.score),
                zkProofHash: String(agent.zkProofHash ?? agent.zk_proof_hash ?? base.zkProofHash)
              };
            }) as ArenaAgent[];
            setStreamAgents(parsed);
            setStreamState("live");
          }
          setLastEvent(String(payload.timestamp ?? payload.frame ?? "VALIDATOR EVENT"));
        } catch { setLastEvent("UNRECOGNISED VALIDATOR EVENT"); }
      };
      source.onerror = () => { if (active) setStreamState("local"); };
    } catch { setStreamState("local"); }
    return () => { active = false; source?.close(); };
  }, []);

  const agents = useMemo(() => {
    if (streamState === "live" && streamAgents?.length) return streamAgents;
    return localAgents.map((agent, index) => ({
      ...agent,
      x: (agent.x + (frame * (index % 2 === 0 ? 1 : 2))) % 20,
      y: (agent.y + (frame % 3 === 0 ? index % 2 : 0)) % 12,
      score: Number((agent.score + (frame % 5) * 0.003).toFixed(3))
    }));
  }, [frame, streamAgents, streamState]);

  const activeAgent = agents.find((agent) => agent.uid === selectedUid) ?? agents[0];
  const occupant = agents.find((agent) => agent.x === selectedCoord.x && agent.y === selectedCoord.y);
  const objectiveDistance = Math.abs(selectedCoord.x - objective.x) + Math.abs(selectedCoord.y - objective.y);
  const observationDistance = Math.abs(selectedCoord.x - activeAgent.x) + Math.abs(selectedCoord.y - activeAgent.y);
  const visible = observationDistance <= 3;

  return (
    <div className="benchmark-panel">
      <div className="arena-wrap">
        <div className="arena-meta"><span>20 × 12 / PARTIAL OBSERVABILITY</span><span className={streamState === "live" ? "stream-pill stream-live" : "stream-pill"}>STREAM: {streamState === "live" ? "LIVE VALIDATOR" : "LOCAL BENCHMARK"}</span></div>
        <p className="arena-description">Select any coordinate or identity. The inspector reports only the selected observer&apos;s R=3 view and public benchmark fields.</p>
        <div className="arena-scroll" role="region" aria-label="Scrollable 20 by 12 benchmark grid">
          <div className="arena-grid" role="group" aria-label="Live adversarial benchmark coordinates">
            {Array.from({ length: 240 }, (_, index) => {
              const x = index % 20;
              const y = Math.floor(index / 20);
              const agent = agents.find((item) => item.x === x && item.y === y);
              const distance = Math.abs(x - activeAgent.x) + Math.abs(y - activeAgent.y);
              const inRadius = distance <= 3;
              const selectedCell = selectedCoord.x === x && selectedCoord.y === y;
              const isObjective = objective.x === x && objective.y === y;
              return <button key={index} type="button"
                className={["arena-cell", inRadius ? "in-radius" : "outside-radius", agent ? "agent" : "", isObjective ? "objective" : "", selectedCell ? "coordinate-selected" : ""].join(" ")}
                aria-label={"Select cell (" + x + ", " + y + ")" + (agent ? ", occupied by UID " + String(agent.uid).padStart(2, "0") : ", unoccupied")}
                aria-pressed={selectedCell} onClick={() => setSelectedCoord({ x, y })}>
                <span className="sr-only">{x},{y}</span>
              </button>;
            })}
          </div>
        </div>
        <div className="arena-legend"><span><i className="legend-node orange" />Miner identity</span><span><i className="legend-node" />Objective</span><span><i className="legend-outline" />R=3 observation</span><span><i className="legend-reticle" />Selected coordinate</span></div>
        <div className="arena-caption"><span>Live Adversarial Benchmark</span><span>{streamState === "live" ? "VALIDATOR EVENT / " + lastEvent : "LOCAL FRAME / " + String(frame + 1).padStart(3, "0")}</span></div>
      </div>
      <aside className="arena-aside">
        <div className="arena-aside-head"><div className="eyebrow">20 miner identities / five policy classes</div><span className="stream-pill">{streamState === "live" ? "CONNECTED" : "LOCAL TELEMETRY"}</span></div>
        <div className="selected-agent-card" aria-live="polite">
          <span className="selected-agent-label">SELECTED CELL ({selectedCoord.x}, {selectedCoord.y})</span>
          <h3>{occupant ? "UID " + String(occupant.uid).padStart(2, "0") : "Unoccupied sector"}</h3>
          <p>{occupant ? occupant.policyClass : "No miner identity occupies this coordinate."}</p>
          <div className="selected-agent-stats">
            <div><span>Manhattan distance to objective</span><strong>{objectiveDistance}</strong></div>
            <div><span>R=3 visibility from UID {String(selectedUid).padStart(2, "0")}</span><strong>{visible ? "VISIBLE" : "OUTSIDE"}</strong></div>
          </div>
          {occupant && <div className="inspector-proof"><span>zk_proof_hash</span><code>{occupant.zkProofHash}</code></div>}
        </div>
        <div className="active-identity">
          <span className="selected-agent-label">ACTIVE OBSERVER / UID {String(selectedUid).padStart(2, "0")}</span>
          <strong>{activeAgent.policyClass}</strong>
          <div className="selected-agent-stats"><div><span>Diversity multiplier</span><strong>{activeAgent.diversity.toFixed(2)}×</strong></div><div><span>Evaluation score</span><strong>{activeAgent.score.toFixed(3)}</strong></div></div>
          <div className="inspector-proof"><span>zk_proof_hash</span><code>{activeAgent.zkProofHash}</code></div>
        </div>
        <div className="roster-heading"><span>MINER ROSTER</span><span>20 UNIQUE UIDS</span></div>
        <div className="agent-roster" role="group" aria-label="Select miner identity">
          {agents.map((agent) => <button type="button" key={agent.uid} aria-label={"Select UID " + String(agent.uid).padStart(2, "0")} aria-pressed={selectedUid === agent.uid} className={selectedUid === agent.uid ? "agent-row active" : "agent-row"} onClick={() => setSelectedUid(agent.uid)}><span className="agent-row-index">{String(agent.uid).padStart(2, "0")}</span><span className="agent-row-copy"><strong>{agent.policyClass}</strong><small>UID {String(agent.uid).padStart(2, "0")}</small></span><span className="agent-row-score">{agent.score.toFixed(3)}</span></button>)}
        </div>
        <div className="arena-footnote"><strong>Benchmark configuration</strong><span>20 hosted miner identities · Noir BN254 + Rust verifier</span><span>Manhattan observation radius / R=3</span><span>Objective at (10, 5)</span></div>
      </aside>
    </div>
  );
}

function NetworkStatusStrip() {
  return <section className="network-strip" aria-label="Network telemetry"><div className="container network-strip-inner"><div className="network-strip-title"><span className="eyebrow">Network telemetry</span><strong>Evidence, with provenance.</strong></div><div className="network-state"><span>Validator stream</span><b>Connection reported below</b></div><div className="network-state"><span>Benchmark field</span><b>20 × 12 / R=3</b></div><div className="network-state"><span>Proof stack</span><b>Noir BN254 / Rust</b></div><Link href="/status">View telemetry <ArrowUpRight size={13}/></Link></div></section>;
}

function ProofPanel({ activeStep, onStepChange }: { activeStep: number; onStepChange: (step: number) => void }) {
  const stages = [
    { label: "01 / STATE COMMITMENT", value: "0x7a91…d42c", note: "State + action binding · illustrative reference value", state: "REFERENCE COMMITMENT" },
    { label: "02 / ZERO-KNOWLEDGE PROOF", value: "example-proof-…8f21", note: "Witness remains private · illustrative proof payload", state: "REFERENCE PROOF" },
    { label: "03 / INDEPENDENT VERIFICATION", value: "AWAITING VERIFIER RESULT", note: "The verifier response is supplied by the configured validator integration", state: "AWAITING VERIFIER RESPONSE" },
    { label: "04 / BEHAVIOURAL EVALUATION", value: "AWAITING EVALUATION", note: "Evaluation consumes the verifier result and behavioural record", state: "AWAITING EVALUATION EVENT" }
  ];
  const stage = stages[activeStep];
  return <section className="proof-demo-section" id="proof-receipt"><div className="container proof-demo-grid"><div><div className="eyebrow">A verifiable claim / interactive walkthrough</div><h2 className="section-heading">From private witness <em>to checkable evidence.</em></h2><p>A proof is useful when another party can verify the claim without receiving the private data used to construct it. Step through the receipt to see what each stage contributes. This is a local product walkthrough. The receipt updates when a verifier integration supplies a result.</p><div className="proof-controls"><button type="button" className="proof-next" onClick={() => onStepChange((activeStep + 1) % stages.length)}>{activeStep === stages.length - 1 ? "Restart walkthrough" : "Advance walkthrough"} <ArrowRight size={14}/></button><span>STEP {String(activeStep + 1).padStart(2, "0")} / 04</span></div></div><div className="proof-card"><div className="proof-card-head"><span>TRANSITION RECEIPT</span><b>REFERENCE RECEIPT / WALKTHROUGH</b></div><div className="proof-stage proof-stage-active" aria-live="polite"><span>{stage.label}</span><code>{stage.value}</code><small>{stage.note}</small><strong className="proof-state">{stage.state}</strong></div><div className="proof-timeline" role="group" aria-label="Proof walkthrough steps">{stages.map((item,index)=><button type="button" key={item.label} className={index===activeStep?"proof-timeline-step active":index<activeStep?"proof-timeline-step complete":"proof-timeline-step"} onClick={()=>onStepChange(index)} aria-label={"Show proof walkthrough step " + (index + 1) + ": " + item.label} aria-current={index===activeStep?"step":undefined}><span>{String(index+1).padStart(2,"0")}</span><i /></button>)}</div><div className="proof-card-foot"><span>PRIVATE WITNESS HIDDEN</span><span>PUBLIC CLAIM CHECKABLE</span></div></div></div></section>;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand"><Brand inverse /><p>Cryptographic verification and adversarial integrity for autonomous systems. Evidence without unnecessary exposure.</p><span className="footer-status"><i /> Building the verification layer</span></div>
          <div className="footer-column"><h3 className="footer-column-heading">Explore</h3><div className="footer-links"><a href="#approach">Why Feint</a><a href="#architecture">Verification flow</a><a href="#benchmark">Adversarial benchmark</a><a href="#who-its-for">Who Feint serves</a><a href="/developers">Developer guide</a><a href="/status">Network status</a><a href="/pricing">Pricing</a><a href="/signin">Console sign in</a></div></div>
          <div className="footer-column"><h3 className="footer-column-heading">Technology</h3><div className="footer-links"><a href="https://bittensor.com/" target="_blank" rel="noreferrer">Bittensor <ArrowUpRight size={11} /></a><a href="https://noir-lang.org/" target="_blank" rel="noreferrer">Noir <ArrowUpRight size={11} /></a><a href="https://www.rust-lang.org/" target="_blank" rel="noreferrer">Rust <ArrowUpRight size={11} /></a><a href="https://zkverify.io/" target="_blank" rel="noreferrer">zkVerify <ArrowUpRight size={11} /></a></div></div>
          <div className="footer-column"><h3 className="footer-column-heading">Connect</h3><div className="footer-links"><a href="/pricing">Pricing</a><a href="/signin">Developer console</a><a href="https://github.com/De-real-iManuel/FogWar-banana" target="_blank" rel="noreferrer">Frontend repository <ArrowUpRight size={11} /></a><a href="mailto:hello@usefeint.com">hello@usefeint.com <ArrowUpRight size={11} /></a></div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Feint. Built for verifiable autonomy.</span><span>Privacy-preserving by design / Open to builders</span></div>
      </div>
    </footer>
  );
}

export default function FeintExperience() {
  const [proofStep, setProofStep] = useState(0);
  return (
    <div className="site-shell">
      <Navigation />
      <main>
        <section className="container hero">
          <div className="hero-copy">
            <div className="eyebrow">A Bittensor subnet for cryptographic agent verification</div>
            <h1>Autonomous execution. <em>Verifiable by design.</em></h1>
            <p className="hero-lead">Feint is building the verification and adversarial integrity layer for autonomous agents. It binds execution to cryptographic commitments, proves policy constraints without exposing private inputs, and evaluates whether decentralised participants behave like genuinely independent actors.</p>
            <div className="hero-actions"><a className="button-primary" href="/developers">Get started <ArrowUpRight size={15} /></a><a className="button-secondary" href="#architecture">How verification works <ArrowDownRight size={15} /></a></div>
            <div className="hero-footnote"><span>Noir proof circuits</span><span>Poseidon commitments</span><span>Rust verification</span></div>
            <div className="hero-proofline"><span className="proofline-mark" /> <span>PRIVATE EXECUTION</span><i /> <span>PUBLIC EVIDENCE</span><i /> <span>INDEPENDENT CHECKS</span></div>
          </div>
          <section className="hero-visual" aria-label="Three-dimensional visualisation of a committed execution state, verification paths and autonomous identities">
            <div className="scene-label top">DRAG TO INSPECT · EXECUTION → PROOF → VERIFICATION</div>
            <div className="scene-label bottom">Private witness / public commitment<br />Feint verification layer</div>
            <i className="scene-crosshair one" /><i className="scene-crosshair two" />
            <HeroScene />
            <div className="scene-legend"><span><i className="legend-node orange" />Proof event</span><span><i className="legend-node" />Agent identity</span><span><i className="legend-line" />Commitment link</span></div>
          </section>
        </section>
        <Marquee />
        <NetworkStatusStrip />
        <section className="container problem-section" id="approach">
          <div className="problem-title"><div className="eyebrow">The trust gap</div><h2>Agents are gaining authority. <em>Evidence has to catch up.</em></h2></div>
          <div className="problem-copy"><p>Autonomous systems increasingly operate across tools, services, wallets and other agents. The moment an agent can take consequential action, a new question appears: how can another system check that the action was valid without simply trusting the agent, its operator or a private log?</p><p>Feint is designed around that gap. It connects the execution claim to a cryptographic commitment, makes the relevant constraints provable, and introduces adversarial evaluation so network-level trust is not reduced to a count of registered identities.</p>
            <div className="problem-list">{problemRows.map(([number, title, description]) => <div className="problem-row" key={number}><span className="number">{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div>
          </div>
        </section>
        <section className="protocol-section" id="architecture">
          <div className="container protocol-grid">
            <div className="protocol-intro"><div className="eyebrow">The Feint verification flow</div><h2>Prove what matters. Keep the witness private.</h2><p>Feint separates the system that performs an action from the system that verifies its claim. A cryptographic commitment binds the relevant state; a zero-knowledge proof demonstrates that encoded constraints hold; an independent verifier checks the evidence. The network can then use those results as inputs to its integrity and incentive mechanisms.</p><div className="protocol-callout"><span>THE DESIGN PRINCIPLE</span><strong>Do not ask the verifier to trust the agent. Give it something to verify.</strong></div></div>
            <div><div className="protocol-flow">{steps.map(([number, title, description], index) => <button type="button" className={proofStep === index ? "flow-step active" : "flow-step"} key={number} onClick={() => { setProofStep(index); document.getElementById("proof-receipt")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); }}><span className="flow-index">{number}</span><div><h3>{title}</h3><p>{description}</p></div>{index === 3 ? <ShieldCheck size={19} /> : <ArrowRight size={17} />}</button>)}</div><div className="protocol-note"><span>PRIVATE WITNESS / PUBLIC COMMITMENT</span><span>PROOF → VERIFICATION → NETWORK SIGNAL</span></div></div>
          </div>
        </section>
        <ArchitectureLayers />
        <ProofPanel activeStep={proofStep} onStepChange={setProofStep} />
        <section className="container benchmark-section" id="benchmark">
          <div className="benchmark-head"><div><div className="eyebrow">Live Adversarial Benchmark (20 Hosted Miner Identities · Noir BN254 + Rust Verifier)</div><h2 className="section-heading">Live Adversarial Benchmark <em>for independent behaviour.</em></h2></div><p>20 Hosted Miner Identities · Noir BN254 + Rust Verifier. The 20 × 12 field exposes public benchmark coordinates, an R=3 observation radius and policy-class telemetry. The stream indicator distinguishes validator events from deterministic local benchmark frames.</p></div>
          <Arena />
          <div className="benchmark-disclaimer"><span>01 / TWENTY IDENTITIES ACROSS FIVE POLICY CLASSES.</span><span>02 / VALIDATOR EVENTS ARE DISTINCT FROM LOCAL BENCHMARK FRAMES.</span></div>
        </section>
        <section className="audience-section" id="who-its-for">
          <div className="container"><div className="usecases-header"><div><div className="eyebrow">Designed around real jobs</div><h2 className="section-heading">Different operators. <em>One verifiable signal.</em></h2></div><p>Feint produces evidence about agent behaviour under constraints and incomplete information. Each participant consumes that evidence differently.</p></div><div className="audience-grid">{[["01","Agent labs","Prove a constrained transition without disclosing the private witness.","First success: one accepted or rejected verification.","Developer flow","/developers"],["02","Studios & AI teams","Evaluate and compare agent policies before production deployment.","First success: understand a run, ranking and proof-health report.","Evaluation path","mailto:hello@usefeint.com?subject=Feint%20evaluation"],["03","Researchers","Reproduce partial-observability scenarios with fixed seeds and public artifacts.","First success: inspect a scenario and export public trajectory data.","Benchmark","/#benchmark"],["04","Miners","Submit valid, diverse behaviour through a subnet neuron.","First success: local dry-run, then a testnet submission.","Request operator guide","mailto:hello@usefeint.com?subject=Feint%20miner%20operator%20guide"],["05","Validators","Verify submitted evidence and score participants using explicit rules.","First success: verify sample proofs and understand weight logic.","Request validator guide","mailto:hello@usefeint.com?subject=Feint%20validator%20guide"]].map(([n,title,job,success,action,href])=><article className="audience-card" key={n}><span className="audience-number">{n} / 05</span><h3>{title}</h3><p>{job}</p><div className="audience-success">{success}</div><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{action} <ArrowUpRight size={13}/></a></article>)}</div></div>
        </section>
        <section className="usecases-section" id="use-cases">
          <div className="container"><div className="usecases-header"><div><div className="eyebrow">Where verification matters</div><h2 className="section-heading">Infrastructure for <em>systems that act.</em></h2></div><p>Feint is designed to make independent verification useful across agent runtimes, decentralised networks and privacy-sensitive execution.</p></div>
            <div className="usecase-grid">{useCases.map(([number, title, description], i) => <article className="usecase" key={number}><span className="usecase-no">{number} / 0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>
        <section className="revenue-architecture-section" id="revenue">
          <div className="container">
            <div className="revenue-architecture-head">
              <div><div className="eyebrow">Revenue architecture</div><h2 className="section-heading">Commercial value follows <em>verified work.</em></h2></div>
              <p>Feint maps each buyer to a measurable unit: proof volume, protocol integrity coverage or a dedicated enterprise guardrail scope.</p>
            </div>
            <div className="revenue-architecture-grid">
              <article><span>01 / USAGE</span><h3>Metered proof API</h3><p>Usage scales with the number of proof requests and verification receipts consumed by agent applications.</p></article>
              <article><span>02 / NETWORK</span><h3>Protocol anti-Sybil license</h3><p>Subnet and protocol teams pay for behavioural integrity signals and independent participant evaluation.</p></article>
              <article><span>03 / ENTERPRISE</span><h3>ZK guardrail retainer</h3><p>Dedicated policy constraints, private execution evidence and integration support for production systems.</p></article>
            </div>
            <Link className="button-secondary" href="/pricing">Explore pricing and revenue model <ArrowUpRight size={14}/></Link>
          </div>
        </section>
        <section className="developer-section" id="developers">
          <div className="container developer-grid"><div><div className="eyebrow">For builders</div><h2>Verification should fit into the <em>systems you already run.</em></h2></div><div className="developer-copy"><p>Feint exposes a clear integration sequence: define the policy or invariant, bind the execution context, generate evidence, and submit a proof for independent verification.</p><div className="developer-steps"><div><b>01</b><strong>Install / connect</strong><span>Choose the integration path for your agent or subnet.</span><em>Integration step</em></div><div><b>02</b><strong>Commit + prove</strong><span>Bind a state transition and produce a proof for the required constraints.</span><em>SDK contract</em></div><div><b>03</b><strong>Verify + consume</strong><span>Check the proof and consume an accepted / rejected result with its receipt.</span><em>Proof interface</em></div></div><p className="developer-note">The developer guide defines the SDK contract, sandbox credential format, proof payload and verifier response for integration teams.</p><a className="button-secondary" href="mailto:hello@usefeint.com?subject=Feint%20developer%20integration">Request developer access <ArrowUpRight size={14} /></a></div></div>
        </section>
        <section className="container closing"><div><div className="eyebrow">Build with verifiable autonomy</div><h2>Don&apos;t just trust what an agent says it did.</h2><p>Build autonomous systems that prove policy compliance without exposing private weights or internal state.</p></div><a className="button-primary" href="mailto:hello@usefeint.com">Start a conversation <ArrowUpRight size={15} /></a></section>
      </main>
      <Footer />
    </div>
  );
}

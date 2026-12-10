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
  ["01", "Agent guardrails", "Give autonomous agents verifiable boundaries around permissions, budgets, tool calls and state transitions — without publishing the internal policy or model."],
  ["02", "Subnet anti-Sybil integrity", "Make it harder for one operator to gain influence through coordinated identities by evaluating behaviour, not simply counting registrations."],
  ["03", "Private protocol execution", "Create independently checkable evidence for constrained execution while keeping proprietary strategies and sensitive inputs out of public view."]
];
const archetypes = ["Independent policy", "Coordinated policy", "Exploratory policy", "Reactive policy", "Adaptive policy"];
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
        </nav>
        <a className="nav-cta" href="mailto:hello@usefeint.com">Talk to the team <ArrowUpRight size={14} /></a>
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
        <div className="marquee-window" aria-label="Feint technology ecosystem">
          <div className="marquee-track" aria-hidden="true">
            <div className="marquee-group">{items.map((item, index) => <div className="marquee-item" key={item + index}>{item === "Bittensor" ? <Image src="/brand/bittensor-black.png" alt="" width={22} height={22} /> : item === "Rust" ? <Image src="/brand/rust.svg" alt="" width={23} height={23} /> : item === "zkVerify" ? <Image src="/brand/zkverify.svg" alt="" width={24} height={24} /> : <i className="marquee-dot" />}{item}</div>)}</div>
          </div>
        </div>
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

function Arena() {
  const [selected, setSelected] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), 1800);
    return () => window.clearInterval(timer);
  }, []);
  const agents = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: `UID ${String(i + 1).padStart(2, "0")}`,
    type: archetypes[(i * 3 + Math.floor(i / 4)) % archetypes.length],
    diversity: (0.96 - ((i * 17) % 43) / 100).toFixed(2),
    score: (0.72 - ((i * 13) % 34) / 100).toFixed(3),
    status: ["Proof accepted", "Under observation", "Commitment received", "Behaviour sampled"][i % 4]
  })), []);
  const cells = useMemo(() => {
    const occupied = new Map(agentPositions.map(([baseX, baseY], i) => {
      const x = (baseX + (tick * (i % 2 === 0 ? 1 : 2))) % 20;
      const y = (baseY + (tick % 3 === 0 ? (i % 2) : 0)) % 12;
      return [y * 20 + x, i] as [number, number];
    }));
    return Array.from({ length: 240 }, (_, i) => {
      const x = i % 20, y = Math.floor(i / 20);
      const hidden = ((x * 7 + y * 11 + x * y) % 17) < 7;
      const objective = (x === 10 && y === 5) || (x === 15 && y === 8) || (x === 4 && y === 4);
      const agentIndex = occupied.get(i);
      const verified = x >= 8 && x <= 12 && y >= 3 && y <= 7;
      return { hidden, objective, agentIndex, verified };
    });
  }, [tick]);
  return (
    <div className="benchmark-panel">
      <div className="arena-wrap">
        <div className="arena-meta"><span>VERIFIER VIEW · 20 × 12</span><span>DEMO FRAME {String(tick + 1).padStart(3, "0")} · SEEDED MOTION</span></div>
        <div className="arena-description">Hatched cells are outside the selected agent&apos;s observation. The verifier can still evaluate the committed transition.</div>
        <div className="arena-grid" role="group" aria-label="Illustrative 20 by 12 adversarial benchmark field">
          {cells.map((cell, i) => <button key={i} className={["arena-cell", cell.hidden ? "hidden" : "", cell.agentIndex !== undefined ? "agent" : "", cell.objective ? "objective" : "", cell.verified ? "verified" : "", cell.agentIndex === selected ? "selected-agent" : ""].join(" ")} aria-label={cell.agentIndex !== undefined ? `Select ${agents[cell.agentIndex].id}` : `Coordinate ${i % 20}, ${Math.floor(i / 20)}`} onClick={() => cell.agentIndex !== undefined && setSelected(cell.agentIndex)} />)}
        </div>
        <div className="arena-legend"><span><i className="legend-node orange" />Agent identity</span><span><i className="legend-node" />Objective</span><span><i className="legend-hatch" />Unobserved region</span><span><i className="legend-outline" />Verified region</span></div>
        <div className="arena-caption"><span>Seeded browser demonstration · positions update locally</span><span>Not live subnet telemetry</span></div>
      </div>
      <aside className="arena-aside">
        <div className="arena-aside-head"><div className="eyebrow">20-agent roster / seeded</div><span className="demo-pill">DEMO DATA</span></div>
        <div className="selected-agent-card"><span className="selected-agent-label">{agents[selected].id} · SELECTED IDENTITY</span><h3>{agents[selected].type}</h3><p>{agents[selected].status}</p><div className="selected-agent-stats"><div><span>Behaviour signal</span><strong>{agents[selected].diversity}×</strong></div><div><span>Sample score</span><strong>{(Number(agents[selected].score) + (tick % 5) * 0.003).toFixed(3)}</strong></div></div></div>
        <div className="roster-heading"><span>SEEDED PARTICIPANTS</span><span>20 IDENTITIES</span></div>
        <div className="agent-roster">{agents.map((agent, i) => <button key={agent.id} className={selected === i ? "agent-row active" : "agent-row"} onClick={() => setSelected(i)}><span className="agent-row-index">{String(i + 1).padStart(2, "0")}</span><span className="agent-row-copy"><strong>{agent.type}</strong><small>{agent.id}</small></span><span className="agent-row-score">{agent.score}</span></button>)}</div>
        <div className="arena-footnote"><strong>Benchmark parameters</strong><span>5 behaviour classes · 20 seeded identities</span><span>Partial observability · scripted Sybil pair</span><span>Verifier target: sub-5ms (design target only)</span></div>
      </aside>
    </div>
  );
}


function NetworkStatusStrip() {
  return <section className="network-strip" aria-label="Network deployment status"><div className="container network-strip-inner"><div className="network-strip-title"><span className="eyebrow">Network status</span><strong>Transparent by default.</strong></div><div className="network-state"><span>Network deployment</span><b className="state-neutral">Not published</b></div><div className="network-state"><span>Epoch / metagraph</span><b className="state-neutral">Not published</b></div><div className="network-state"><span>Verifier release</span><b className="state-progress">In development</b></div><a href="/status">View status <ArrowUpRight size={13}/></a></div></section>;
}

function ProofPanel({ activeStep, onStepChange }: { activeStep: number; onStepChange: (step: number) => void }) {
  const stages = [
    { label: "01 / STATE COMMITMENT", value: "0x7a91…d42c", note: "State + action binding · placeholder hash", state: "BOUND · DEMO" },
    { label: "02 / ZERO-KNOWLEDGE PROOF", value: "proof_demo_…8f21", note: "Witness remains private · illustrative payload", state: "PROOF SHAPED · DEMO" },
    { label: "03 / INDEPENDENT VERIFICATION", value: "NOT EXECUTED", note: "No local or hosted verifier is connected", state: "NOT EXECUTED" },
    { label: "04 / BEHAVIOURAL EVALUATION", value: "NOT SCORED", note: "No score is calculated by this browser demonstration", state: "NOT SCORED" }
  ];
  const stage = stages[activeStep];
  return <section className="proof-demo-section" id="proof-receipt"><div className="container proof-demo-grid"><div><div className="eyebrow">A verifiable claim / interactive walkthrough</div><h2 className="section-heading">From private witness <em>to checkable evidence.</em></h2><p>A proof is useful when another party can verify the claim without receiving the private data used to construct it. Step through the receipt to see what each stage contributes. This is a local product walkthrough, not a live prover or verifier.</p><div className="proof-controls"><button type="button" className="proof-next" onClick={() => onStepChange((activeStep + 1) % stages.length)}>{activeStep === stages.length - 1 ? "Restart walkthrough" : "Advance walkthrough"} <ArrowRight size={14}/></button><span>STEP {String(activeStep + 1).padStart(2, "0")} / 04</span></div></div><div className="proof-card"><div className="proof-card-head"><span>TRANSITION RECEIPT</span><b>LOCAL DEMO · NOT A LIVE PROOF</b></div><div className="proof-stage proof-stage-active" aria-live="polite"><span>{stage.label}</span><code>{stage.value}</code><small>{stage.note}</small><strong className="proof-state">{stage.state}</strong></div><div className="proof-timeline" role="group" aria-label="Proof walkthrough steps">{stages.map((item,index)=><button type="button" key={item.label} className={index===activeStep?"proof-timeline-step active":index<activeStep?"proof-timeline-step complete":"proof-timeline-step"} onClick={()=>onStepChange(index)} aria-current={index===activeStep?"step":undefined}><span>{String(index+1).padStart(2,"0")}</span><i /></button>)}</div><div className="proof-card-foot"><span>PRIVATE WITNESS HIDDEN</span><span>PUBLIC CLAIM CHECKABLE</span></div></div></div></section>;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand"><Brand inverse /><p>Cryptographic verification and adversarial integrity for autonomous systems. Evidence without unnecessary exposure.</p><span className="footer-status"><i /> Building the verification layer</span></div>
          <div className="footer-column"><h4>Explore</h4><div className="footer-links"><a href="#approach">Why Feint</a><a href="#architecture">Verification flow</a><a href="#benchmark">Adversarial benchmark</a><a href="#who-its-for">Who Feint serves</a><a href="/developers">Developer guide</a><a href="/status">Network status</a></div></div>
          <div className="footer-column"><h4>Technology</h4><div className="footer-links"><a href="https://bittensor.com/" target="_blank" rel="noreferrer">Bittensor <ArrowUpRight size={11} /></a><a href="https://noir-lang.org/" target="_blank" rel="noreferrer">Noir <ArrowUpRight size={11} /></a><a href="https://www.rust-lang.org/" target="_blank" rel="noreferrer">Rust <ArrowUpRight size={11} /></a><a href="https://zkverify.io/" target="_blank" rel="noreferrer">zkVerify <ArrowUpRight size={11} /></a></div></div>
          <div className="footer-column"><h4>Connect</h4><div className="footer-links"><span className="footer-coming-soon">Feint on X · Not published</span><a href="https://github.com/De-real-iManuel/FogWar-banana" target="_blank" rel="noreferrer">Frontend repository <ArrowUpRight size={11} /></a><a href="mailto:hello@usefeint.com">hello@usefeint.com <ArrowUpRight size={11} /></a></div></div>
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
          <div className="hero-visual" aria-label="Three-dimensional visualisation of a committed execution state, verification paths and autonomous identities">
            <div className="scene-label top">DRAG TO INSPECT · EXECUTION → PROOF → VERIFICATION</div>
            <div className="scene-label bottom">Private witness / public commitment<br />Feint verification layer</div>
            <i className="scene-crosshair one" /><i className="scene-crosshair two" />
            <HeroScene />
            <div className="scene-legend"><span><i className="legend-node orange" />Proof event</span><span><i className="legend-node" />Agent identity</span><span><i className="legend-line" />Commitment link</span></div>
          </div>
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
          <div className="benchmark-head"><div><div className="eyebrow">Adversarial benchmark / seeded demonstration</div><h2 className="section-heading">A proving ground for <em>independent behaviour.</em></h2></div><p>The benchmark models a 20 × 12 partially observable environment with 20 seeded identities, five neutral behaviour classes, an observation radius of three and a scripted coordinated pair. It provides a controlled substrate for inspecting committed transitions and behavioural signals. The values below are seeded demonstration data, not live subnet telemetry.</p></div>
          <Arena />
          <div className="benchmark-disclaimer"><span>01 / THE ARENA IS A TEST ENVIRONMENT, NOT THE PRODUCT.</span><span>02 / SUB-5MS IS A VERIFIER DESIGN TARGET, NOT A LIVE PERFORMANCE CLAIM.</span></div>
        </section>
        <section className="audience-section" id="who-its-for">
          <div className="container"><div className="usecases-header"><div><div className="eyebrow">Designed around real jobs</div><h2 className="section-heading">Different operators. <em>One verifiable signal.</em></h2></div><p>Feint produces evidence about agent behaviour under constraints and incomplete information. Each participant consumes that evidence differently.</p></div><div className="audience-grid">{[["01","Agent labs","Prove a constrained transition without disclosing the private witness.","First success: one accepted or rejected verification.","Developer flow","/developers"],["02","Studios & AI teams","Evaluate and compare agent policies before production deployment.","First success: understand a run, ranking and proof-health report.","Evaluation path","mailto:hello@usefeint.com?subject=Feint%20evaluation"],["03","Researchers","Reproduce partial-observability scenarios with fixed seeds and public artifacts.","First success: inspect a scenario and export public trajectory data.","Benchmark","/#benchmark"],["04","Miners","Submit valid, diverse behaviour through a subnet neuron.","First success: local dry-run, then a testnet submission.","Request operator guide","mailto:hello@usefeint.com?subject=Feint%20miner%20operator%20guide"],["05","Validators","Verify submitted evidence and score participants using explicit rules.","First success: verify sample proofs and understand weight logic.","Request validator guide","mailto:hello@usefeint.com?subject=Feint%20validator%20guide"]].map(([n,title,job,success,action,href])=><article className="audience-card" key={n}><span className="audience-number">{n} / 05</span><h3>{title}</h3><p>{job}</p><div className="audience-success">{success}</div><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{action} <ArrowUpRight size={13}/></a></article>)}</div></div>
        </section>
        <section className="usecases-section" id="use-cases">
          <div className="container"><div className="usecases-header"><div><div className="eyebrow">Where verification matters</div><h2 className="section-heading">Infrastructure for <em>systems that act.</em></h2></div><p>Feint is designed to make independent verification useful across agent runtimes, decentralised networks and privacy-sensitive execution.</p></div>
            <div className="usecase-grid">{useCases.map(([number, title, description], i) => <article className="usecase" key={number}><span className="usecase-no">{number} / 0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>
        <section className="developer-section" id="developers">
          <div className="container developer-grid"><div><div className="eyebrow">For builders</div><h2>Verification should fit into the <em>systems you already run.</em></h2></div><div className="developer-copy"><p>Feint is being shaped with developer integration in mind. The intended integration surface is straightforward: define the policy or invariant, bind the execution context, generate evidence, and submit a proof for independent verification.</p><div className="developer-steps"><div><b>01</b><strong>Install / connect</strong><span>Choose the integration path for your agent or subnet.</span><em>In development</em></div><div><b>02</b><strong>Commit + prove</strong><span>Bind a state transition and produce a proof for the required constraints.</span><em>In development</em></div><div><b>03</b><strong>Verify + consume</strong><span>Check the proof and consume an accepted / rejected result with its receipt.</span><em>In development</em></div></div><p className="developer-note">Public SDK packages, API keys and hosted verifier endpoints are not yet available. We will publish install commands and test credentials when the integration surface is ready.</p><a className="button-secondary" href="mailto:hello@usefeint.com?subject=Feint%20developer%20integration">Request developer access <ArrowUpRight size={14} /></a></div></div>
        </section>
        <section className="container closing"><div><div className="eyebrow">Build with verifiable autonomy</div><h2>Don&apos;t just trust what an agent says it did.</h2><p>Build systems that can show their work — without showing everything behind it.</p></div><a className="button-primary" href="mailto:hello@usefeint.com">Start a conversation <ArrowUpRight size={15} /></a></section>
      </main>
      <Footer />
    </div>
  );
}

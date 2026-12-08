"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ShieldCheck, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import { FeintMark } from "./feint-mark";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false, loading: () => <div className="scene-loading" /> });

const ecosystem = ["Bittensor", "Noir", "Zero Knowledge", "Rust", "BN254", "Autonomous Systems"];
const problemRows = [
  ["01", "Execution without evidence", "An agent can complete an action, but the systems around it may have no independent proof that the action respected its constraints."],
  ["02", "Privacy versus accountability", "Publishing internal prompts, weights, strategies or customer data is not an acceptable price for establishing trust."],
  ["03", "Identity without independence", "A crowd of agent identities can conceal a small number of coordinated actors. Identity counts alone do not establish behavioural diversity."]
];
const steps = [
  ["01", "Commit the execution state", "Bind the previous state, proposed action and resulting state into cryptographic commitments."],
  ["02", "Prove the constraints", "Noir circuits express the rules that must hold while private witness data stays private."],
  ["03", "Verify independently", "A verifier checks the proof and the relevant execution binding without receiving proprietary internals."],
  ["04", "Settle the outcome", "Accept valid transitions and expose a verifiable receipt for downstream systems."]
];
const useCases = [
  ["01", "Agent policy enforcement", "Prove that autonomous systems stayed within budgets, permissions and execution guardrails."],
  ["02", "Subnet integrity", "Measure behavioural diversity and make coordinated or cloned miner behaviour more costly."],
  ["03", "Private financial execution", "Verify constrained execution and valid state transitions without disclosing proprietary strategy."]
];

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <Link href="/" className="brand-lockup" aria-label="Feint home"><FeintMark inverse={inverse} /><span>feint</span></Link>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Brand />
        <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <a href="#approach" onClick={() => setOpen(false)}>Approach</a>
          <a href="#benchmark" onClick={() => setOpen(false)}>Benchmark</a>
          <a href="#architecture" onClick={() => setOpen(false)}>Architecture</a>
          <a href="#ecosystem" onClick={() => setOpen(false)}>Ecosystem</a>
        </nav>
        <a className="nav-cta" href="mailto:hello@usefeint.com">Talk to Feint <ArrowUpRight size={14} /></a>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function Marquee() {
  const items = useMemo(() => [...ecosystem, ...ecosystem], []);
  return (
    <section className="trust-strip" id="ecosystem">
      <div className="container">
        <div className="trust-top"><span>Built at the intersection of cryptography and autonomous systems</span><span>Open standards · Verifiable execution</span></div>
        <div className="marquee-window" aria-label="Feint technology ecosystem">
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((group) => <div className="marquee-group" key={group}>{items.map((item, index) => <div className="marquee-item" key={item + index}>{item === "Bittensor" ? <Image src="/brand/bittensor-black.png" alt="" width={22} height={22} /> : <i className="marquee-dot" />}{item}</div>)}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Arena() {
  const [selected, setSelected] = useState(0);
  const agents = useMemo(() => [
    { id: "UID 03", type: "Bayesian bluffer", state: "Under observation", diversity: "0.91×" },
    { id: "UID 07", type: "Ambush predator", state: "Commitment received", diversity: "0.84×" },
    { id: "UID 12", type: "Objective rusher", state: "Transition verified", diversity: "0.96×" },
    { id: "UID 16", type: "Counter-intel scout", state: "Partial state", diversity: "0.88×" }
  ], []);
  const cells = useMemo(() => Array.from({ length: 240 }, (_, i) => {
    const x = i % 20, y = Math.floor(i / 20);
    const hidden = ((x * 7 + y * 11) % 13) < 5;
    const agent = [[3,2],[8,7],[13,4],[17,9],[5,9],[15,2]][(x * 3 + y * 5) % 6];
    const isAgent = (x === agent[0] && y === agent[1]);
    const objective = (x === 10 && y === 5) || (x === 15 && y === 8) || (x === 4 && y === 4);
    return { hidden, isAgent, objective, verified: x === 10 && y === 5 };
  }), []);
  return (
    <div className="benchmark-panel">
      <div className="arena-wrap">
        <div className="arena-meta"><span>Partial-observability field / 20 × 12</span><span>Observation radius R = 3</span></div>
        <div className="arena-grid" role="group" aria-label="Illustrative 20 by 12 adversarial benchmark field">
          {cells.map((cell, i) => <button key={i} className={["arena-cell", cell.hidden ? "hidden" : "", cell.isAgent ? "agent" : "", cell.objective ? "objective" : "", cell.verified ? "verified" : ""].join(" ")} aria-label={`Coordinate ${i % 20}, ${Math.floor(i / 20)}`} onClick={() => setSelected(i % agents.length)} />)}
        </div>
        <div className="arena-caption"><span>Illustrative interaction model · seeded visual state</span><span>Click a field to inspect an identity</span></div>
      </div>
      <aside className="arena-aside">
        <div className="eyebrow">Adversarial benchmark / sample view</div>
        <h3>{agents[selected].id}</h3>
        <p>{agents[selected].type}. {agents[selected].state}.</p>
        <div className="arena-stat"><span>Behavioural diversity</span><strong>{agents[selected].diversity}</strong></div>
        <div className="arena-stat"><span>Proof status</span><strong>Sample receipt</strong></div>
        <div className="arena-stat"><span>Verifier target</span><strong>&lt; 5ms</strong></div>
        <div className="agent-picker">{agents.map((agent, i) => <button key={agent.id} className={selected === i ? "agent-tab active" : "agent-tab"} onClick={() => setSelected(i)}>{agent.id}<span>{agent.type}</span></button>)}</div>
        <a className="arena-button" href="#architecture">Explore verification architecture <ArrowUpRight size={14} /></a>
      </aside>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand"><Brand inverse /><p>Independent evidence for autonomous execution. Without exposing what should remain private.</p><span className="footer-status"><i /> Building the verification layer</span></div>
          <div className="footer-column"><h4>Explore</h4><div className="footer-links"><a href="#approach">The problem</a><a href="#architecture">How Feint works</a><a href="#benchmark">Benchmark</a><a href="#use-cases">Use cases</a></div></div>
          <div className="footer-column"><h4>Technology</h4><div className="footer-links"><a href="https://bittensor.com/" target="_blank" rel="noreferrer">Bittensor <ArrowUpRight size={11} /></a><a href="https://noir-lang.org/" target="_blank" rel="noreferrer">Noir <ArrowUpRight size={11} /></a><a href="https://zkproof.org/" target="_blank" rel="noreferrer">ZKProof <ArrowUpRight size={11} /></a><a href="https://www.rust-lang.org/" target="_blank" rel="noreferrer">Rust <ArrowUpRight size={11} /></a></div></div>
          <div className="footer-column"><h4>Follow the ecosystem</h4><div className="footer-links"><a href="https://x.com/opentensor" target="_blank" rel="noreferrer">Bittensor on X <ArrowUpRight size={11} /></a><a href="https://x.com/NoirLang" target="_blank" rel="noreferrer">Noir on X <ArrowUpRight size={11} /></a><a href="https://x.com/zkproof" target="_blank" rel="noreferrer">ZKProof on X <ArrowUpRight size={11} /></a><a href="https://github.com/De-real-iManuel" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={11} /></a><a href="mailto:hello@usefeint.com">Contact Feint <ArrowUpRight size={11} /></a></div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Feint. Built for verifiable autonomy.</span><span>Privacy-preserving by design / Open to builders</span></div>
      </div>
    </footer>
  );
}

export default function FeintExperience() {
  return (
    <div className="site-shell">
      <Navigation />
      <main>
        <section className="container hero">
          <div className="hero-copy">
            <div className="eyebrow">The verification layer for autonomous systems</div>
            <h1>Autonomy needs <em>evidence.</em></h1>
            <p className="hero-lead">Autonomous agents can act, transact and coordinate. Feint makes their execution independently verifiable — without exposing the models, strategies or private state behind it.</p>
            <div className="hero-actions"><a className="button-primary" href="#approach">Discover the Feint approach <ArrowUpRight size={15} /></a><a className="button-secondary" href="#architecture">See how verification works <ArrowDownRight size={15} /></a></div>
            <div className="hero-footnote"><span>Zero-knowledge proofs</span><span>Adversarial integrity</span><span>Private execution</span></div>
          </div>
          <div className="hero-visual" aria-label="Three-dimensional visualization of autonomous identities connected by verifiable execution paths">
            <div className="scene-label top">01 / Autonomous execution field</div>
            <div className="scene-label bottom">Private states / public proofs<br />Feint verification layer</div>
            <i className="scene-crosshair one" /><i className="scene-crosshair two" />
            <HeroScene />
            <div className="scene-legend"><span><i className="legend-node orange" />Adversarial event</span><span><i className="legend-node" />Independent identity</span><span><i className="legend-line" />Execution relation</span></div>
          </div>
        </section>
        <Marquee />
        <section className="container problem-section" id="approach">
          <div className="problem-title"><div className="eyebrow">The trust gap</div><h2>Autonomous action is easy. <em>Proving it was correct is not.</em></h2></div>
          <div className="problem-copy"><p>As agents gain the ability to move value, execute instructions and coordinate with other systems, trust cannot depend on a promise or a black-box score. The systems around them need evidence they can verify independently.</p>
            <div className="problem-list">{problemRows.map(([number, title, description]) => <div className="problem-row" key={number}><span className="number">{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div>
          </div>
        </section>
        <section className="protocol-section" id="architecture">
          <div className="container protocol-grid">
            <div className="protocol-intro"><div className="eyebrow">The Feint approach</div><h2>Keep the private parts private. Make the outcome provable.</h2><p>Feint connects private execution to public evidence. Constraints are expressed as circuits, state changes are committed cryptographically, and verification can happen independently of the system that performed the action.</p></div>
            <div><div className="protocol-flow">{steps.map(([number, title, description], index) => <div className="flow-step" key={number}><span className="flow-index">{number}</span><div><h3>{title}</h3><p>{description}</p></div>{index === 3 ? <ShieldCheck size={19} /> : <ArrowRight size={17} />}</div>)}</div><div className="protocol-note"><span>Private witness / public commitment</span><span>Proof → verification → receipt</span></div></div>
          </div>
        </section>
        <section className="container benchmark-section" id="benchmark">
          <div className="benchmark-head"><div><div className="eyebrow">A proving ground, not the product</div><h2 className="section-heading">Test the trust layer <em>under pressure.</em></h2></div><p>The adversarial benchmark explores how independent identities behave under partial observability — and how a verifier can reason about their execution. This is an illustrative interface, not live subnet telemetry.</p></div>
          <Arena />
        </section>
        <section className="usecases-section" id="use-cases">
          <div className="container"><div className="usecases-header"><div><div className="eyebrow">Where verification matters</div><h2 className="section-heading">Trust infrastructure for <em>autonomous economies.</em></h2></div><p>From agent governance to decentralized networks and private financial execution.</p></div>
            <div className="usecase-grid">{useCases.map(([number, title, description], i) => <article className="usecase" key={number}><span className="usecase-no">{number} / 0{i + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
          </div>
        </section>
        <section className="container closing"><div><div className="eyebrow">Build with verifiable autonomy</div><h2>Don't just trust what an agent says it did.</h2></div><a className="button-primary" href="mailto:hello@usefeint.com">Start a conversation <ArrowUpRight size={15} /></a></section>
      </main>
      <Footer />
    </div>
  );
}

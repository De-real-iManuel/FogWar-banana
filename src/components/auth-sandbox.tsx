"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, KeyRound, ShieldCheck } from "lucide-react";
import { FeintMark } from "@/components/feint-mark";

function makeSandboxKey() {
  const bytes = new Uint8Array(24);
  window.crypto.getRandomValues(bytes);
  return "feint_live_" + Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export default function AuthSandbox({ mode }: { mode: "signin" | "signup" }) {
  const [email, setEmail] = useState("");
  const [key, setKey] = useState("");
  const [wallet, setWallet] = useState("");
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const signup = mode === "signup";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (signup) {
      setKey(makeSandboxKey());
      setGenerated(true);
      setMessage("Sandbox credential generated in this browser session.");
    } else if (key.trim().startsWith("feint_live_")) {
      setMessage("Credential format accepted for this sandbox session.");
    } else {
      setMessage("Enter a Feint API key to continue.");
    }
  }

  async function copyKey() {
    try {
      await navigator.clipboard.writeText(key);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { setCopied(false); }
  }

  async function connectWallet() {
    const injected = (window as unknown as { injectedWeb3?: Record<string, { enable: (name: string) => Promise<{ accounts: { get: () => Promise<Array<{ address: string }>> } }> }> }).injectedWeb3;
    const extension = injected ? Object.values(injected)[0] : undefined;
    if (!extension) {
      setMessage("No compatible Polkadot wallet extension was detected. You can still enter an SS58 address for this session.");
      return;
    }
    try {
      const api = await extension.enable("Feint");
      const accounts = await api.accounts.get();
      if (!accounts.length) {
        setMessage("The connected wallet did not expose an account.");
        return;
      }
      setWallet(accounts[0].address);
      setMessage("Wallet account selected. A signed challenge is required to bind this address to an authenticated account.");
    } catch {
      setMessage("Wallet connection was cancelled or unavailable.");
    }
  }

  function saveWallet() {
    const validShape = /^[1-9A-HJ-NP-Za-km-z]{46,50}$/.test(wallet.trim());
    setMessage(validShape ? "SS58 address saved for this session. A signed challenge is required to establish ownership." : "Enter a valid-looking SS58 address.");
  }

  return <main className="auth-page"><section className="auth-art"><header><Link href="/" className="auth-brand"><FeintMark inverse/><span>feint</span></Link><Link href="/" className="auth-back"><ArrowLeft size={14}/> Return to Feint</Link></header><div className="auth-art-copy"><span className="eyebrow">Cryptographic verification / access</span><h1>Evidence you can verify.<br/><em>Control you can keep.</em></h1><p>Build autonomous systems that prove policy compliance without exposing private weights or internal state.</p></div><div className="auth-art-foot"><span>POSEIDON COMMITMENTS</span><span>NOIR BN254</span><span>RUST VERIFIER</span></div></section>
    <section className="auth-panel"><div className="auth-panel-inner"><div className="auth-mode"><span>{signup ? "CREATE ACCESS" : "DEVELOPER ACCESS"}</span><div><Link className={!signup ? "active" : ""} href="/signin">Sign in</Link><Link className={signup ? "active" : ""} href="/signup">Create account</Link></div></div><h2>{signup ? "Create your Feint workspace." : "Welcome back."}</h2><p>{signup ? "Generate a sandbox credential and start integrating a verification flow." : "Use your Feint API credential to open your developer workspace."}</p>
      <form className="auth-form" onSubmit={submit}><label htmlFor="email">Work email</label><input id="email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(event)=>setEmail(event.target.value)} required/>{!signup && <><label htmlFor="api-key">Feint API key</label><input id="api-key" type="password" autoComplete="off" placeholder="feint_live_..." value={key} onChange={(event)=>setKey(event.target.value)} required/></>}<button className="auth-action" type="submit">{signup ? <><KeyRound size={16}/> Generate sandbox API key</> : <><ShieldCheck size={16}/> Continue with API key</>}</button></form>
      {generated && <div className="generated-key" aria-live="polite"><span>SANDBOX API CREDENTIAL</span><code>{key}</code><button type="button" className="copy-button" onClick={copyKey}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? "Copied" : "Copy key"}</button></div>}
      <div className="wallet-link"><span>OPTIONAL / BITTENSOR WALLET</span><label htmlFor="wallet">SS58 address</label><div><input id="wallet" value={wallet} onChange={(event)=>setWallet(event.target.value)} placeholder="5..." autoComplete="off"/><button type="button" onClick={connectWallet}>Connect wallet</button><button type="button" onClick={saveWallet}>Save address</button></div><small>Wallet ownership is established by a signed challenge when wallet authentication is enabled.</small></div>
      {message && <p className="auth-message" role="status">{message}</p>}
      <p className="auth-legal">Sandbox credentials are generated locally in this browser. This interface does not create a server-side account or authenticate an on-chain wallet.</p>
      <footer><Link href="/developers">Developer docs</Link><Link href="/pricing">Pricing</Link><a href="mailto:hello@usefeint.com">Contact</a></footer>
    </div></section></main>;
}

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FeintMark } from "@/components/feint-mark";

const entries = [
  ["Network deployment", "Not published", "No public deployment or network endpoint is being represented as live."],
  ["NetUID / metagraph", "Not published", "A NetUID and metagraph reference will appear here after they are publicly confirmed."],
  ["Epoch and emissions", "Not published", "No epoch, emissions, miner count or incentive figures are fabricated on this page."],
  ["Verifier release", "In development", "The public verifier release and supported verification interfaces have not been announced."],
  ["SDK / API", "In development", "Developer packages, API credentials and hosted endpoints are not yet available."]
];

export default function StatusPage() {
  return <main className="status-page"><div className="status-page-inner"><header className="status-page-nav"><Link href="/" className="status-brand"><FeintMark/><span>feint</span></Link><Link href="/" className="status-back"><ArrowLeft size={14}/> Back to Feint</Link></header><div className="eyebrow">Network transparency</div><h1>Current status.<br/><em>No invented signals.</em></h1><p className="status-lead">This page reports only deployment and release information that Feint can substantiate. Unpublished values are shown as unpublished — not filled with demo metrics.</p><section className="status-list">{entries.map(([label,state,detail],i)=><article className="status-row" key={label}><span className="status-index">0{i+1}</span><div><h2>{label}</h2><p>{detail}</p></div><b className={state==="In development"?"state-progress":"state-neutral"}>{state}</b></article>)}</section><div className="status-page-footer"><span>Last checked: {new Date().toISOString().slice(0,10)} · Public release information</span><a href="mailto:hello@usefeint.com">Report a status question <ArrowUpRight size={13}/></a></div></div></main>;
}
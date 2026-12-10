"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Activity, ShieldCheck, Cpu } from "lucide-react";
import { FeintMark } from "@/components/feint-mark";

type Telemetry = {
  verifier_latency_ms?: number;
  noir_prover_status?: string;
  rust_verifier_status?: string;
  epoch?: number;
  netuid?: number;
  incidents?: Array<{ timestamp?: string; title?: string; severity?: string }>;
};

export default function StatusTelemetry() {
  const [connected, setConnected] = useState(false);
  const [data, setData] = useState<Telemetry>({});
  const [updated, setUpdated] = useState("Waiting for first event");
  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_VALIDATOR_SSE_URL || "http://localhost:8000/v1/arena/stream";
    let source: EventSource | null = null;
    let mounted = true;
    try {
      source = new EventSource(url);
      source.onopen = () => { if (mounted) setConnected(true); };
      source.onmessage = (event) => {
        if (!mounted) return;
        try {
          const next = JSON.parse(event.data) as Telemetry;
          setData(next);
          setUpdated(new Date().toLocaleTimeString());
          setConnected(true);
        } catch { setUpdated("Received an event with an unsupported schema"); }
      };
      source.onerror = () => { if (mounted && source?.readyState === EventSource.CLOSED) setConnected(false); };
    } catch { setConnected(false); }
    return () => { mounted = false; source?.close(); };
  }, []);

  const streamLabel = connected ? "STREAM: LIVE VALIDATOR" : "STREAM: LOCAL BENCHMARK";
  const metrics = [
    { label: "Rust verifier latency", value: typeof data.verifier_latency_ms === "number" ? data.verifier_latency_ms.toFixed(2) + " ms" : "Awaiting telemetry", note: "Reported by validator stream", icon: Activity },
    { label: "Noir circuit prover", value: data.noir_prover_status ?? "Awaiting telemetry", note: "BN254 circuit status", icon: Cpu },
    { label: "Rust verifier", value: data.rust_verifier_status ?? "Awaiting telemetry", note: "Independent proof verification", icon: ShieldCheck },
    { label: "Validator stream", value: connected ? "Connected" : "Local benchmark active", note: updated, icon: Activity }
  ];
  return <main className="status-page"><div className="status-page-inner"><header className="status-page-nav"><Link href="/" className="status-brand"><FeintMark/><span>feint</span></Link><Link href="/" className="status-back"><ArrowLeft size={14}/> Back to Feint</Link></header><div className="eyebrow">Network telemetry / 01</div><h1>Verifier status.<br/><em>Signals with provenance.</em></h1><p className="status-lead">Live fields are populated only from the validator event stream. When the stream is offline, this page reports the local benchmark state and leaves validator measurements unfilled.</p><div className={connected ? "status-stream status-stream-live" : "status-stream"}><span className="status-pulse"/>{streamLabel}</div><section className="status-metrics">{metrics.map((metric) => { const Icon = metric.icon; return <article className="status-metric" key={metric.label}><Icon size={18}/><span>{metric.label}</span><strong>{metric.value}</strong><small>{metric.note}</small></article>; })}</section><section className="status-network-grid"><article><span>NETWORK IDENTIFIER</span><strong>{typeof data.netuid === "number" ? data.netuid : "Awaiting validator metadata"}</strong></article><article><span>ACTIVE EPOCH</span><strong>{typeof data.epoch === "number" ? data.epoch : "Awaiting validator metadata"}</strong></article><article><span>EVENT SOURCE</span><strong>/v1/arena/stream</strong></article></section><section className="status-incidents"><div className="eyebrow">Incident log</div><h2>Operational events</h2>{data.incidents?.length ? data.incidents.map((incident,index)=><article key={index}><span>{incident.timestamp ?? "Validator event"}</span><strong>{incident.title ?? "Operational event"}</strong><b>{incident.severity ?? "INFO"}</b></article>) : <p>No incidents have been reported by the connected stream in this session.</p>}</section><footer className="status-page-footer"><span>Last event: {updated}</span><Link href="/developers">Read integration docs <ArrowUpRight size={13}/></Link></footer></div></main>;
}

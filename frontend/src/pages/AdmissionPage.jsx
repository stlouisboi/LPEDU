import { useState, useEffect } from "react";
import { Link } from '../compat/Link';
import SiteHeader from "../components/home/SiteHeader";
import FooterSection from "../components/FooterSection";

const COMPLIANCE_STATUS_OPTIONS = [
  "Authority Active — No known issues",
  "Authority Active — Conditional rating received",
  "Authority Active — Under FMCSA monitoring",
  "Authority Recently Activated (less than 30 days)",
  "Pre-Authority (authority not yet issued)",
  "Other",
];

const LANE_OPTIONS = [
  { value: "box_truck", label: "Box Truck / Straight Truck" },
  { value: "semi", label: "Semi / Tractor-Trailer" },
];

export default function AdmissionPage() {
  const [form, setForm] = useState({
    carrier_name: "",
    email: "",
    dot_mc_number: "",
    authority_activation_date: "",
    compliance_status: "",
    lane: "",
    message: "",
  });
  const [state, setState] = useState("idle"); // idle | loading | success | error
  const [gateCleared, setGateCleared] = useState(false);
  const [gateChecked, setGateChecked] = useState(false);
  const API = process.env.REACT_APP_BACKEND_URL;

  // ── CORRECTION 1: Gate — G0 completion required ──
  useEffect(() => {
    const cleared = typeof window !== "undefined" && localStorage.getItem("lp_g0_admission_gate") === "1";
    setGateCleared(cleared);
    setGateChecked(true);
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const isValid = form.carrier_name && form.email && form.compliance_status && form.lane;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setState("loading");
    try {
      const resp = await fetch(`${API}/api/admission-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!resp.ok) throw new Error("Failed");
      const data = await resp.json();
      setState("success");
    } catch {
      setState("error");
    }
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "#FFFFFF",
    fontFamily: "'Inter', sans-serif",
    fontSize: "1rem",
    padding: "0.875rem 1.125rem",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
  };

  const labelStyle = {
    display: "block",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.714rem",
    fontWeight: 700,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: "rgba(212,144,10,0.85)",
    marginBottom: "0.5rem",
  };

  const hintStyle = {
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.857rem",
    color: "rgba(250,248,244,0.78)",
    marginTop: "0.4rem",
    fontStyle: "italic",
  };

  const selectStyle = {
    ...inputStyle,
    appearance: "none",
    cursor: "pointer",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23C5A059' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "calc(100% - 1rem) center",
    paddingRight: "2.5rem",
  };

  return (
    <div style={{ background: "#080f1e", minHeight: "100vh", color: "#FFFFFF", fontFamily: "'Inter', sans-serif", position: "relative" }}>
      {/* dot-grid background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "radial-gradient(circle, rgba(197,160,89,0.10) 1px, transparent 1px)",
        backgroundSize: "36px 36px", opacity: 0.35,
      }} />
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes lp-sweep { 0%{transform:translateX(-100%);opacity:.5} 100%{transform:translateX(300%);opacity:0} }
        .lp-scan-btn { position:relative; overflow:hidden; }
        .lp-scan-btn::after { content:""; position:absolute; top:0; left:0; width:35%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent); transform:translateX(-100%); }
        .lp-scan-btn:hover::after { animation:lp-sweep .55s ease-out forwards; }
        .adm-input:focus { border-color: rgba(212,144,10,0.55) !important; }
      `}} />
      <SiteHeader />

      {/* ── G0 Gate — show if not cleared ── */}
      {gateChecked && !gateCleared && (
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "96px 24px 80px", position: "relative", zIndex: 1 }}>
          <div style={{
            background: "rgba(212,144,10,0.04)", border: "1px solid rgba(212,144,10,0.18)",
            borderLeft: "3px solid rgba(212,144,10,0.50)", padding: "2rem 2rem",
          }}>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(212,144,10,0.65)", marginBottom: "1rem" }}>
              LP-ADM-001 · ACCESS SEQUENCE
            </p>
            <h2 style={{ fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)", color: "#FFFFFF", marginBottom: "1rem", lineHeight: 1.2 }}>
              Ground 0 completion is required before this step.
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.938rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: "1.75rem" }}>
              The Admission Request Form is accessible after you complete Ground 0 and receive your readiness determination. If you have already completed Ground 0, return here using the link provided at completion.
            </p>
            <a
              href="/portal"
              data-testid="gate-go-to-portal"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#d4900a", color: "#0b1628", fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.857rem", letterSpacing: "0.08em", textTransform: "uppercase", padding: "0.875rem 1.75rem", textDecoration: "none", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = "#e8a520"}
              onMouseLeave={e => e.currentTarget.style.background = "#d4900a"}
            >
              Access Ground 0 →
            </a>
          </div>
          <FooterSection />
        </div>
      )}

      {gateChecked && gateCleared && (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "96px 24px 80px", position: "relative", zIndex: 1 }}>

        {/* Back link */}
        <Link
          to="/launchpath-standard"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.714rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(212,144,10,0.65)",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.375rem",
            marginBottom: "2.5rem",
            transition: "opacity 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.65")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          ← Back to the Standard
        </Link>

        {/* Header — selective admission */}
        <div style={{ marginBottom: "2.75rem" }}>
          {/* Cohort status chip */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.25)", padding: "0.35rem 0.875rem", marginBottom: "1.75rem" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.6)", display: "inline-block", flexShrink: 0 }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.20em", textTransform: "uppercase", color: "rgba(34,197,94,0.85)" }}>ENROLLMENT STATUS: ACCEPTING REQUESTS</span>
          </div>

          {/* Fill bar removed — evergreen enrollment, no seat count */}

          <p
            data-testid="admission-page-label"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(197,160,89,0.55)", marginBottom: "1.25rem" }}
          >LP-STD-001 · ADMISSION PROTOCOL</p>

          <h1 style={{ fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(1.875rem, 4vw, 2.75rem)", color: "#FFFFFF", lineHeight: 1.1, letterSpacing: "-0.025em", marginBottom: "1.75rem" }}>
            Selective Admission to the LaunchPath Standard.
          </h1>

          {/* Key facts — compact borderline bullets */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", borderLeft: "2px solid rgba(197,160,89,0.22)", paddingLeft: "1.25rem" }}>
            {[
              "Not open enrollment — every request is reviewed individually",
              "Admission is based on REACH result, authority status, and operational fit",
              "You will receive a decision within 24–48 hours — not every applicant is admitted",
            ].map((line, i) => (
              <p key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.924rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.65, margin: 0 }}>{line}</p>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: "rgba(255,255,255,0.08)", marginBottom: "2.5rem" }} />

        {/* ── Criteria Gate ────────────────────────────────── */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: "0.619rem", fontWeight: 700,
            letterSpacing: "0.22em", textTransform: "uppercase",
            color: "rgba(197,160,89,0.60)", marginBottom: "1rem",
          }}>WHAT GETS REVIEWED</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "2px" }}>
            {[
              { code: "01", label: "REACH Diagnostic", req: "GO result required", note: "Primary readiness gate" },
              { code: "02", label: "Authority Status", req: "Active — 30+ days", note: "Conditional ratings noted" },
              { code: "03", label: "Operational Fit", req: "1–20 trucks", note: "First 24 months of authority" },
            ].map((c) => (
              <div key={c.code} style={{
                background: "rgba(197,160,89,0.04)", border: "1px solid rgba(197,160,89,0.15)",
                padding: "1.125rem 1.25rem",
              }}>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.18em", color: "rgba(197,160,89,0.65)", marginBottom: "0.5rem" }}>{c.code}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.810rem", fontWeight: 700, color: "rgba(255,255,255,0.80)", marginBottom: "0.25rem" }}>{c.label}</p>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.10em", color: "#C5A059", marginBottom: "0.25rem" }}>{c.req}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.714rem", color: "rgba(255,255,255,0.32)" }}>{c.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── The Operating Reality ─────────────────────────── */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(197,160,89,0.60)", marginBottom: "1rem" }}>
            THE OPERATING REALITY
          </p>

          {/* Primary stat */}
          <div style={{ background: "rgba(197,160,89,0.06)", border: "1px solid rgba(197,160,89,0.20)", borderLeft: "3px solid rgba(197,160,89,0.60)", padding: "1.25rem 1.5rem", marginBottom: "2px" }}>
            <p style={{ fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 700, fontSize: "1.375rem", color: "#C5A059", lineHeight: 1.1, marginBottom: "0.375rem" }}>
              33&ndash;45% of new carriers go inactive within 2&ndash;3 years
            </p>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.571rem", letterSpacing: "0.12em", color: "rgba(197,160,89,0.50)" }}>
              Source: FMCSA registration data
            </p>
          </div>

          {/* Three failure patterns */}
          {[
            { label: "Undercapitalization", detail: "$10,300\u2013$18,800/month operating costs per truck \u2014 most carriers do not model this before they dispatch load one." },
            { label: "Regulatory non-compliance", detail: "Average FMCSA fine: approximately $6,000. Serious violations: up to $79,000. A single audit with unresolved deficiencies can close the authority." },
            { label: "Poor management", detail: "Missing systems, no recordkeeping, no driver qualification process. These are infrastructure problems. The audit only reveals what was never built." },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderTop: "none", padding: "1rem 1.25rem" }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.571rem", fontWeight: 700, color: "rgba(197,160,89,0.55)", letterSpacing: "0.1em", flexShrink: 0, marginTop: "0.15rem" }}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.810rem", color: "rgba(255,255,255,0.80)", marginBottom: "0.2rem" }}>{row.label}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.714rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.6, margin: 0 }}>{row.detail}</p>
              </div>
            </div>
          ))}

          {/* Cost comparison */}
          <div style={{ background: "rgba(197,160,89,0.04)", border: "1px solid rgba(197,160,89,0.18)", borderTop: "2px solid rgba(197,160,89,0.40)", padding: "1.125rem 1.5rem", marginTop: "2px" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.924rem", color: "rgba(255,255,255,0.72)", lineHeight: 1.75, marginBottom: "0.625rem" }}>
              <span style={{ color: "#C5A059", fontWeight: 700 }}>$5,000&ndash;$25,000 per violation</span> vs. <span style={{ color: "#C5A059", fontWeight: 700 }}>$2,500 LaunchPath investment.</span>
            </p>
            <p style={{ fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 600, fontSize: "0.95rem", color: "#FFFFFF", fontStyle: "italic", lineHeight: 1.65, margin: 0 }}>
              &ldquo;The investment is not the risk. The absence of infrastructure is the risk.&rdquo;
            </p>
          </div>
        </div>

        {/* ── What You Will Build ───────────────────────────── */}
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(197,160,89,0.60)", marginBottom: "0.625rem" }}>
            WHAT YOU WILL BUILD
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.857rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.65, marginBottom: "1.25rem" }}>
            Carriers do not just watch lessons. They produce deliverables &mdash; eight compliance infrastructure components that constitute a complete operating system.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2px" }}>
            {[
              { code: "D-01", label: "Carrier Operating Profile", note: "Authority, registration, and operating parameters documented" },
              { code: "D-02", label: "Complete Driver Qualification File", note: "CDL, MVR, road test, medical cert, and 391 checklist" },
              { code: "D-03", label: "Compliance File System", note: "FMCSA-ready recordkeeping structure for audit-day access" },
              { code: "D-04", label: "Insurance & Risk Strategy", note: "Coverage limits, MCS-90 verification, and renewal calendar" },
              { code: "D-05", label: "Vehicle Maintenance Program", note: "Inspection schedule, DVIR system, and defect tracking" },
              { code: "D-06", label: "Financial Controls & Cash-Flow Plan", note: "Cost-per-mile model, rate floor, and reserve protocol" },
              { code: "D-07", label: "Hiring & Onboarding Protocol", note: "Driver qualification sequence from application to dispatch" },
              { code: "D-08", label: "Recordkeeping & Audit-Readiness System", note: "Pre-audit simulation framework completed in Week 11" },
            ].map((d) => (
              <div key={d.code} style={{ background: "rgba(197,160,89,0.03)", border: "1px solid rgba(197,160,89,0.12)", padding: "1rem 1.125rem" }}>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.524rem", fontWeight: 700, letterSpacing: "0.16em", color: "rgba(197,160,89,0.55)", marginBottom: "0.4rem" }}>{d.code}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.810rem", fontWeight: 700, color: "rgba(255,255,255,0.78)", marginBottom: "0.25rem" }}>{d.label}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.667rem", color: "rgba(255,255,255,0.35)", lineHeight: 1.5, margin: 0 }}>{d.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Price Anchor — Block 10 ────────────────────────── */}
        <div style={{
          background: "rgba(197,160,89,0.05)",
          border: "1px solid rgba(197,160,89,0.22)",
          borderLeft: "3px solid rgba(197,160,89,0.60)",
          padding: "1.5rem 1.625rem",
          marginBottom: "2.5rem",
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.40)",
        }}>
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.714rem", fontWeight: 700,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: "rgba(197,160,89,0.70)", marginBottom: "0.75rem",
          }}>LP-STD-001 — THE STANDARD</p>
          <p style={{
            fontFamily: "'Newsreader', 'Playfair Display', serif",
            fontWeight: 700, fontSize: "1.375rem",
            color: "#C5A059", lineHeight: 1.2, marginBottom: "0.875rem",
          }}>$2,500 &nbsp;·&nbsp; Reviewed individually</p>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.938rem",
            color: "rgba(255,255,255,0.60)", lineHeight: 1.75, margin: 0,
          }}>
            Not every applicant is admitted. Admission is based on operational readiness, authority status, and REACH Diagnostic result — not urgency, not ability to pay.
          </p>
        </div>
        <div style={{
          background: "rgba(197,160,89,0.04)",
          border: "1px solid rgba(197,160,89,0.12)",
          padding: "1.25rem 1.5rem",
          marginBottom: "2.5rem",
          display: "flex", flexWrap: "wrap", gap: "0", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(197,160,89,0.25)" }} />
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.667rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(212,144,10,0.60)", width: "100%", marginBottom: "0.875rem" }}>WHAT HAPPENS NEXT</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", width: "100%" }}>
            {[
              { n: "01", t: "Email confirmation sent", d: "Immediately" },
              { n: "02", t: "Station Custodian reviews your request", d: "Within 24–48 hours" },
              { n: "03", t: "Admission decision sent", d: "Via email" },
              { n: "04", t: "Payment link sent if admitted", d: "Secures your enrollment" },
              { n: "05", t: "Orientation begins", d: "Ground 0 + Module 1 within 24 hrs of payment" },
            ].map(s => (
              <div key={s.n} style={{ display: "flex", gap: "0.625rem", alignItems: "flex-start", flex: "1 1 160px" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.600rem", fontWeight: 700, color: "rgba(212,144,10,0.65)", letterSpacing: "0.1em", flexShrink: 0, marginTop: "0.1rem" }}>{s.n}</span>
                <div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.810rem", fontWeight: 600, color: "rgba(255,255,255,0.70)", marginBottom: "0.1rem" }}>{s.t}</p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.714rem", color: "rgba(255,255,255,0.32)" }}>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success state */}
        {state === "success" ? (
          <div data-testid="admission-success">
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "0.625rem",
              background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.25)",
              padding: "0.6rem 1.25rem", marginBottom: "2rem",
            }}>
              <span style={{ color: "#22c55e" }}>✓</span>
              <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.857rem", color: "rgba(34,197,94,0.95)", margin: 0 }}>
                Admission Request Submitted
              </p>
            </div>

            <h2 style={{
              fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 700,
              fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)", color: "#FFFFFF",
              marginBottom: "1.5rem", lineHeight: 1.2,
            }}>
              Your request has been received.
            </h2>

            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: "1rem",
              color: "rgba(255,255,255,0.78)", lineHeight: 1.85,
              marginBottom: "2rem", maxWidth: 520,
            }}>
              Vince will review your submission and be in touch within 24–48 hours. The briefing is a private session — not a sales call. Come prepared to discuss your current compliance status and your authority activation date.
            </p>

            <div style={{
              background: "rgba(197,160,89,0.04)", border: "1px solid rgba(197,160,89,0.14)",
              borderLeft: "2px solid rgba(212,144,10,0.40)", padding: "1.25rem 1.5rem",
            }}>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: "0.857rem",
                color: "rgba(255,255,255,0.60)", lineHeight: 1.75, margin: 0,
              }}>
                If you do not hear back within 48 hours:{" "}
                <a href="mailto:vince@launchpathedu.com" style={{ color: "#C8A96E", textDecoration: "none" }}>vince@launchpathedu.com</a>
                {" "}·{" "}
                <a href="tel:+13363298899" style={{ color: "#C8A96E", textDecoration: "none" }}>(336) 329-8899</a>
              </p>
            </div>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} data-testid="admission-form" noValidate>

            {/* ── Trust signal strip ── */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "2px", marginBottom: "2rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
              {[
                { label: "SC REVIEWED", hint: "Not automated — read by hand" },
                { label: "24–48H DECISION", hint: "Every request receives a reply" },
                { label: "SELECTIVE ADMISSION", hint: "Every request reviewed individually" },
                { label: "STRIPE SECURED", hint: "Payment only on admission" },
              ].map((t) => (
                <div key={t.label} style={{ display: "flex", flexDirection: "column", gap: "0.15rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)", padding: "0.625rem 0.875rem", flex: "1 1 140px" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.524rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(197,160,89,0.75)" }}>{t.label}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.619rem", color: "rgba(255,255,255,0.58)", letterSpacing: "0.02em" }}>{t.hint}</span>
                </div>
              ))}
            </div>

            {/* Form ref label */}
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.524rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(197,160,89,0.35)", marginBottom: "1.75rem" }}>
              ADMISSION REQUEST FORM · REF: LP-ADM-001
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>

              {/* Carrier Name */}
              <div>
                <label style={labelStyle} htmlFor="admission-carrier-name">Carrier / Business Name *</label>
                <input
                  id="admission-carrier-name"
                  data-testid="admission-carrier-name-input"
                  name="carrier_name"
                  type="text"
                  required
                  value={form.carrier_name}
                  onChange={handleChange}
                  placeholder="Your legal operating name or DBA"
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                />
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle} htmlFor="admission-email">Operating Email *</label>
                <input
                  id="admission-email"
                  data-testid="admission-email-input"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your business email address"
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                />
              </div>

              {/* DOT / MC Number */}
              <div>
                <label style={labelStyle} htmlFor="admission-dot">USDOT / MC Number</label>
                <input
                  id="admission-dot"
                  data-testid="admission-dot-input"
                  name="dot_mc_number"
                  type="text"
                  value={form.dot_mc_number}
                  onChange={handleChange}
                  placeholder="USDOT# or MC# (leave blank if not yet issued)"
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                />
                <p style={hintStyle}>Optional. Include if authority has been issued.</p>
              </div>

              {/* Authority Activation Date */}
              <div>
                <label style={labelStyle} htmlFor="admission-activation-date">Authority Activation Date</label>
                <input
                  id="admission-activation-date"
                  data-testid="admission-activation-date-input"
                  name="authority_activation_date"
                  type="date"
                  value={form.authority_activation_date}
                  onChange={handleChange}
                  style={{
                    ...inputStyle,
                    colorScheme: "dark",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                />
                <p style={hintStyle}>Optional. The date your operating authority was first granted.</p>
              </div>

              {/* Compliance Status */}
              <div>
                <label style={labelStyle} htmlFor="admission-compliance-status">Current Compliance Status *</label>
                <select
                  id="admission-compliance-status"
                  data-testid="admission-compliance-status-select"
                  name="compliance_status"
                  required
                  value={form.compliance_status}
                  onChange={handleChange}
                  style={selectStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                >
                  <option value="" disabled style={{ background: "#0D1929" }}>Select current status</option>
                  {COMPLIANCE_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} style={{ background: "#0D1929" }}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Lane / Equipment */}
              <div>
                <label style={labelStyle} htmlFor="admission-lane">Primary Equipment Type *</label>
                <select
                  id="admission-lane"
                  data-testid="admission-lane-select"
                  name="lane"
                  required
                  value={form.lane}
                  onChange={handleChange}
                  style={selectStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                >
                  <option value="" disabled style={{ background: "#0D1929" }}>Select equipment type</option>
                  {LANE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} style={{ background: "#0D1929" }}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label style={labelStyle} htmlFor="admission-message">Anything to add? (Optional)</label>
                <textarea
                  id="admission-message"
                  data-testid="admission-message-input"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="REACH Diagnostic result, current operational status, questions for the Station Custodian..."
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(212,144,10,0.5)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")}
                />
              </div>

              {/* Error */}
              {state === "error" && (
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "var(--text-sm)",
                  color: "#f87171",
                  fontStyle: "italic",
                }}>
                  Something went wrong. Please try again or contact us directly.
                </p>
              )}

              {/* WHAT HAPPENS AFTER YOU SUBMIT */}
              <div style={{
                background: "rgba(197,160,89,0.04)", border: "1px solid rgba(197,160,89,0.14)",
                borderLeft: "2px solid rgba(212,144,10,0.40)", padding: "1.25rem 1.5rem", marginBottom: "1.5rem",
              }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.625rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(212,144,10,0.60)", marginBottom: "0.875rem" }}>
                  WHAT HAPPENS AFTER YOU SUBMIT
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {[
                    { n: "01", t: "You receive an email confirmation immediately." },
                    { n: "02", t: "The Station Custodian reviews your request — within 24–48 hours." },
                    { n: "03", t: "Admission decision sent via email." },
                    { n: "04", t: "If admitted: payment link sent to secure your enrollment." },
                    { n: "05", t: "Orientation begins: Ground 0 + Module 1 unlock within 24 hours of payment." },
                  ].map(s => (
                    <div key={s.n} style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.600rem", fontWeight: 700, color: "rgba(212,144,10,0.65)", letterSpacing: "0.1em", flexShrink: 0, marginTop: "0.15rem" }}>{s.n}</span>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.810rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.55, margin: 0 }}>{s.t}</p>
                    </div>
                  ))}
                </div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.714rem", color: "rgba(250,248,244,0.72)", marginTop: "0.875rem", paddingTop: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.06)", lineHeight: 1.6 }}>
                  If you are interested in a payment plan, note it in the message field below. Payment plan availability is discussed during admission review.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                data-testid="admission-submit-btn"
                disabled={state === "loading" || !isValid}
                className="lp-scan-btn"
                style={{
                  minHeight: 52,
                  background: "#d4900a",
                  color: "#0b1628",
                  border: "none",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: "var(--text-sm)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: state === "loading" ? "wait" : "pointer",
                  opacity: (state === "loading" || !isValid) ? 0.7 : 1,
                  transition: "background 0.2s, opacity 0.2s",
                  alignSelf: "flex-start",
                  padding: "0 2.5rem",
                }}
                onMouseEnter={(e) => { if (state !== "loading") e.currentTarget.style.background = "#D4B87A"; }}
                onMouseLeave={(e) => { if (state !== "loading") e.currentTarget.style.background = "#d4900a"; }}
              >
                {state === "loading" ? "Submitting..." : "Submit Admission Request"}
              </button>

              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.857rem",
                color: "rgba(255,255,255,0.42)",
                fontStyle: "italic",
                marginTop: "-0.75rem",
              }}>
                No payment is required at this step. Admission requests are reviewed individually.
              </p>
            </div>
          </form>
        )}

        <FooterSection />
      </div>
      )}
    </div>
  );
}

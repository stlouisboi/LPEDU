import React, { useState } from "react";
import SiteHeader from "../components/home/SiteHeader";
import FooterSection from "../components/FooterSection";

const MODULES = [
  {
    number: "G0-1",
    title: "The Reality of Motor Carrier Authority",
    description:
      "Authority is not permission to operate — it is entry into a federally regulated environment with a documented audit timeline that begins on Day 1. This module establishes what a USDOT authority actually represents and what the regulatory environment requires during the new entrant period.",
    duration: "~12 minutes",
    outcome:
      "Understand what authority actually requires from an operator, what the FMCSA new entrant period demands, and what LaunchPath was built to address.",
  },
  {
    number: "G0-2",
    title: "The 90-Day Survival Window",
    description:
      "The New Entrant Safety Audit is not a distant event — it is a scheduled regulatory review that initiates within 12–24 months of authority activation. The compliance record begins forming on Day 1. Carriers that wait until the audit notice arrives are already behind. This module maps the timeline.",
    duration: "~15 minutes",
    outcome:
      "Map the regulatory timeline from authority activation through the New Entrant review period and identify the critical installation windows where structure must be in place.",
  },
  {
    number: "G0-3",
    title: "The AUTO Risk Model",
    description:
      "Every new carrier authority faces four vectors of regulatory, financial, and operational risk. The AUTO Model maps those threats — Around, Under, Through, and Over — and identifies the exposure points that eliminate authorities in the first 90 days. Understanding these vectors is the first requirement of the Standard.",
    duration: "~18 minutes",
    outcome:
      "Identify the four threat vectors that attack new motor carrier authorities and understand how each one terminates operations before the audit window closes.",
  },
  {
    number: "G0-4",
    title: "The Four Pillars of Survival",
    description:
      "Four operational systems create the documented compliance architecture that regulators, insurers, and freight partners require. Authority Protection, Insurance Continuity, Compliance Backbone, and Cash-Flow Oxygen are not optional components — they are the structural requirements of authority survival. The absence of any single pillar creates exposure across all four.",
    duration: "~14 minutes",
    outcome:
      "Understand the four systems every new authority must install and how they interact to prevent regulatory, financial, and operational failure.",
  },
  {
    number: "G0-5",
    title: "The 16 Deadly Sins",
    description:
      "LaunchPath identifies 16 critical exposure areas responsible for the majority of new entrant authority failures. These are not random errors — they are predictable, recurring, and preventable. This module identifies each one, maps it to the AUTO threat vector it belongs to, and explains the operational failure sequence that follows.",
    duration: "~20 minutes",
    outcome:
      "Recognize the 16 most common failure patterns in new motor carrier operations and identify which pillar system each one requires to prevent it.",
  },
  {
    number: "G0-6",
    title: "The REACH Qualification",
    description:
      "The final module introduces REACH — the LaunchPath qualification engine. REACH determines your readiness outcome: GO, WAIT, or NO-GO. This module provides the framework to understand what each outcome means and what it requires. The decision belongs to REACH, not to self-assessment.",
    duration: "~16 minutes",
    outcome:
      "Understand the REACH qualification framework — GO, WAIT, and NO-GO — and what each outcome requires as the operator's next step.",
  },
];

export default function Ground0Page() {
  const [openPanel, setOpenPanel] = useState(0);
  const [openedPanels, setOpenedPanels] = useState(new Set([0]));

  const togglePanel = (idx) => {
    const isOpening = openPanel !== idx;
    setOpenPanel(isOpening ? idx : null);
    if (isOpening) {
      setOpenedPanels(prev => new Set([...prev, idx]));
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#F5F6F7", minHeight: "100vh" }}>
      <SiteHeader />

      {/* ── LP-WEB-G: Preview Section — renders before REACH gate ── */}
      <div style={{ background: "#0b1628", borderBottom: "1px solid rgba(197,160,89,0.18)", padding: "72px 24px 64px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>

          {/* Module status card */}
          <div style={{
            display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.5rem 1.25rem",
            background: "rgba(0,0,0,0.30)", border: "1px solid rgba(197,160,89,0.22)",
            borderLeft: "3px solid #C5A059", padding: "0.75rem 1.25rem",
            marginBottom: "2rem",
          }}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.20em", textTransform: "uppercase", color: "rgba(197,160,89,0.80)" }}>LP-BRF-001</span>
            <span style={{ color: "rgba(255,255,255,0.48)", fontSize: "0.75rem" }}>·</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.619rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)" }}>Est. ~20 min</span>
            <span style={{ color: "rgba(255,255,255,0.48)", fontSize: "0.75rem" }}>·</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#22c55e", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.7)", display: "inline-block", flexShrink: 0 }} />
              STATUS: OPEN
            </span>
            <span style={{ color: "rgba(255,255,255,0.48)", fontSize: "0.75rem" }}>·</span>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.619rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.58)" }}>NO ACCOUNT REQUIRED</span>
          </div>

          <h1 style={{ fontFamily: "'Newsreader','Playfair Display',serif", fontWeight: 700, fontSize: "clamp(1.75rem,3.5vw,2.75rem)", color: "#FFFFFF", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: "1.25rem" }}>
            What Ground 0 covers.
          </h1>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "1rem", color: "rgba(255,255,255,0.72)", lineHeight: 1.85, maxWidth: 660, marginBottom: "2.25rem" }}>
            The decision layer of LaunchPath Standard — what the New Entrant Safety Audit examines, which failure patterns apply to your operation, and whether your authority window is working for or against you.
          </p>

          <p style={{ fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace", fontSize: "0.619rem", fontWeight: 700, letterSpacing: "0.20em", textTransform: "uppercase", color: "rgba(197,160,89,0.65)", marginBottom: "1rem" }}>
            WHAT YOU WILL COME AWAY WITH
          </p>

          {/* Outcome tiles — auto-fit 2-col grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2px", marginBottom: "2.5rem" }}>
            {[
              { num: "01", text: "A clear picture of what FMCSA will look for during your New Entrant audit" },
              { num: "02", text: "Which of LaunchPath's 16 critical exposure areas are most likely to apply to your operation" },
              { num: "03", text: "An honest read on whether your authority window is being used or wasted" },
              { num: "04", text: "The decision: build the system now, or build it under pressure later" },
            ].map((item) => (
              <div key={item.num} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(197,160,89,0.13)",
                padding: "1.25rem 1.375rem",
              }}>
                <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.18em", color: "rgba(197,160,89,0.55)", marginBottom: "0.625rem" }}>{item.num}</p>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.924rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.7, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid rgba(197,160,89,0.15)", paddingTop: "2rem" }}>

            {/* Change 8 — After the Briefing block */}
            <div data-testid="after-briefing-block" style={{
              background: "rgba(197,160,89,0.06)",
              border: "1px solid rgba(197,160,89,0.20)",
              borderLeft: "3px solid #C5A059",
              padding: "1.5rem 1.75rem",
              marginBottom: "2rem",
            }}>
              <p style={{
                fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace",
                fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.20em",
                textTransform: "uppercase", color: "rgba(197,160,89,0.80)",
                marginBottom: "0.75rem",
              }}>After the Briefing</p>
              <p style={{
                fontFamily: "'Inter',sans-serif", fontSize: "0.924rem",
                color: "rgba(255,255,255,0.80)", lineHeight: 1.8, margin: 0,
              }}>
                If Vince determines the LaunchPath Standard is appropriate for your operation, you will receive an admission decision within 24–48 hours. Cohort investment, timeline, and onboarding materials are provided at that point. If the timing or fit is off, Vince will tell you directly — and point you to the resource that addresses your current exposure.
              </p>
            </div>

            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.924rem", color: "rgba(255,255,255,0.60)", lineHeight: 1.8, maxWidth: 600, marginBottom: "1.5rem" }}>
              Complete the REACH Diagnostic first. Ground 0 is calibrated to your REACH result — the readiness check maps your current exposure so Ground 0 can address it directly.
            </p>
            <a
              href="/reach-diagnostic"
              data-testid="ground0-preview-reach-cta"
              style={{ display: "inline-block", background: "#C5A059", color: "#000F1F", fontFamily: "'Inter',sans-serif", fontWeight: 700, fontSize: "0.857rem", letterSpacing: "0.09em", textTransform: "uppercase", padding: "1rem 2rem", textDecoration: "none", transition: "background 0.2s" }}
              onMouseOver={(e) => e.currentTarget.style.background = "#d4b87a"}
              onMouseOut={(e) => e.currentTarget.style.background = "#C5A059"}
            >
              Complete REACH to Begin Ground 0 →
            </a>
          </div>
        </div>
      </div>

      {/* ── REACH Prerequisite Banner ── */}
      <div style={{ background: "#0b1628", borderBottom: "1px solid rgba(197,160,89,0.12)", padding: "14px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <p style={{ fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace", fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.20em", textTransform: "uppercase", color: "rgba(197,160,89,0.70)", margin: "0 0 4px" }}>
              LP-REACH — QUALIFICATION REQUIRED
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.824rem", color: "rgba(255,255,255,0.48)", lineHeight: 1.5, margin: 0 }}>
              REACH is the qualification engine for Ground 0. Complete the REACH Diagnostic before beginning this module.
            </p>
          </div>
          <a
            href="/reach-diagnostic"
            data-testid="ground0-reach-prereq-cta"
            style={{ display: "inline-block", background: "transparent", color: "rgba(197,160,89,0.80)", fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace", fontSize: "0.571rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", padding: "8px 16px", textDecoration: "none", border: "1px solid rgba(197,160,89,0.30)", whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.2s" }}
            onMouseOver={(e) => { e.currentTarget.style.borderColor = "rgba(197,160,89,0.60)"; e.currentTarget.style.color = "#C5A059"; }}
            onMouseOut={(e) => { e.currentTarget.style.borderColor = "rgba(197,160,89,0.30)"; e.currentTarget.style.color = "rgba(197,160,89,0.80)"; }}
          >
            COMPLETE REACH &rarr;
          </a>
        </div>
      </div>

      {/* ── Header Block ── Light background */}
      <div style={{ background: "#F5F6F7", padding: "100px 24px 72px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <p
            data-testid="ground0-section-label"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.762rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#d4900a",
              marginBottom: "1.5rem",
            }}
          >
            LP-MOD-G0 — Open Access Implementation Module
          </p>

          <h2
            style={{
              fontFamily: "'Newsreader', 'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              color: "#0b1628",
              lineHeight: 1.1,
              marginBottom: "0.5rem",
              letterSpacing: "-0.02em",
            }}
          >
            Ground 0: The Wisdom Module
          </h2>

          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", color: "#6b7280", fontStyle: "italic", marginBottom: "1.5rem", fontWeight: 400 }}>
            The orientation layer. The posture before the standard begins.
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.1rem",
              color: "#333333",
              lineHeight: 1.75,
              marginBottom: "1.25rem",
              fontWeight: 500,
            }}
          >
            Now we build awareness.
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "#555555",
              lineHeight: 1.9,
              maxWidth: 680,
              marginBottom: "1.25rem",
            }}
          >
            Ground 0 is a 90-minute orientation that shows you what motor carrier ownership actually requires — before you spend money or file paperwork.
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "#555555",
              lineHeight: 1.9,
              maxWidth: 680,
              marginBottom: "2rem",
            }}
          >
            It covers the Four Pillars of Survival, the real differences between box truck and tractor-trailer operations, your personal and financial readiness, and the exposure paths that put new authorities at risk. By the end, you will have the framework and the posture to proceed. REACH determines your outcome.
          </p>

          {/* Doctrine quote */}
          <div style={{
            borderLeft: "3px solid #d4900a",
            paddingLeft: "1.5rem",
            marginTop: "1rem",
          }}>
            <p style={{
              fontFamily: "'Newsreader', 'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "1rem",
              color: "#333333",
              lineHeight: 1.75,
              marginBottom: "0.5rem",
            }}>
              "Wisdom sees ahead and prepares for what's coming. Better to collect wisdom earnings today than to pay sin wages tomorrow."
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.714rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#d4900a",
            }}>
              — Operator Note / Vince Lawrence, Station Custodian
            </p>
          </div>

          {/* ── REACH Prerequisite Notice ── */}
          <div style={{
            marginTop: "2.5rem",
            background: "#0b1628",
            border: "1px solid rgba(197,160,89,0.25)",
            borderLeft: "4px solid #C5A059",
            padding: "1.5rem 1.75rem",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "1.5rem",
            flexWrap: "wrap",
          }}>
            <div>
              <p style={{
                fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace",
                fontSize: "0.571rem",
                fontWeight: 700,
                letterSpacing: "0.20em",
                textTransform: "uppercase",
                color: "#C5A059",
                marginBottom: "0.5rem",
              }}>
                Before You Begin This Module
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.95rem",
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.65,
                margin: 0,
                maxWidth: 520,
              }}>
                The REACH Diagnostic must be completed before beginning Ground 0. REACH assigns your GO, WAIT, or NO-GO classification — that outcome is the gate to this module and to the Standard.
              </p>
            </div>
            <a
              href="/reach-diagnostic"
              data-testid="ground0-body-reach-cta"
              style={{
                display: "inline-block",
                background: "#C5A059",
                color: "#000F1F",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "0.762rem",
                letterSpacing: "0.10em",
                textTransform: "uppercase",
                padding: "0.875rem 1.5rem",
                textDecoration: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
                transition: "background 0.2s",
              }}
              onMouseOver={(e) => e.currentTarget.style.background = "#d4b87a"}
              onMouseOut={(e) => e.currentTarget.style.background = "#C5A059"}
            >
              Take REACH &rarr;
            </a>
          </div>
        </div>
      </div>

      {/* ── Doctrinal Architecture ── dark, before accordion content */}
      <div style={{ background: "#0b1628", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "72px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <p style={{
            fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace",
            fontSize: "0.619rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(197,160,89,0.65)",
            marginBottom: "1.5rem",
          }}>
            LP-DOCTRINE — SYSTEM ORDER
          </p>
          <h2 style={{
            fontFamily: "'Newsreader', 'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            color: "#FFFFFF",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            marginBottom: "2rem",
          }}>
            Where Ground 0 fits in the system.
          </h2>

          {[
            { code: "01", label: "REACH — Qualification Engine", body: "REACH decides readiness. The 15-question diagnostic assigns a GO, WAIT, or NO-GO outcome. That outcome is the gate." },
            { code: "02", label: "Ground 0 — Wisdom Module", body: "Ground 0 follows REACH GO. It is not the assessment — it is the orientation. Six lessons that establish posture, stewardship, and consequence-awareness before the Standard begins.", highlight: true },
            { code: "03", label: "AUTO — Authority-Protection Framework", body: "AUTO guards against the 16 Deadly Sins by showing how risk reaches the authority — Around, Under, Through, and Over. It is a protection doctrine, not a diagram." },
            { code: "04", label: "The 16 Deadly Sins — Threat Taxonomy", body: "The 16 recurring failures that destroy or destabilize new motor carrier authorities. AUTO shows the exposure paths. The LaunchPath Standard installs the guards that block them." },
            { code: "05", label: "The Standard — Installation Track", body: "Nine modules. Verified implementation. A 90-day sequence that converts readiness into a functioning compliance operating system." },
          ].map(({ code, label, body, highlight }) => (
            <div key={code} style={{ display: "flex", gap: "1.5rem", marginBottom: "1.5rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <span style={{ fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace", fontSize: "0.571rem", fontWeight: 700, color: "rgba(197,160,89,0.65)", flexShrink: 0, paddingTop: "0.2rem", letterSpacing: "0.1em", minWidth: 20 }}>{code}</span>
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.857rem", fontWeight: 700, color: highlight ? "#C5A059" : "rgba(255,255,255,0.75)", marginBottom: "0.4rem", letterSpacing: "0.02em" }}>{label}</p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.857rem", color: "rgba(255,255,255,0.48)", lineHeight: 1.7, margin: 0 }}>{body}</p>
              </div>
            </div>
          ))}

          <div style={{ marginTop: "0.5rem" }}>
            <a
              href="/reach-diagnostic"
              data-testid="ground0-reach-start-cta"
              style={{ display: "inline-block", background: "#C5A059", color: "#000F1F", fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.857rem", letterSpacing: "0.09em", textTransform: "uppercase", padding: "1rem 2rem", textDecoration: "none", transition: "background 0.2s" }}
              onMouseOver={(e) => e.currentTarget.style.background = "#d4b87a"}
              onMouseOut={(e) => e.currentTarget.style.background = "#C5A059"}
            >
              Complete the REACH Diagnostic &rarr;
            </a>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.762rem", color: "rgba(255,255,255,0.58)", marginTop: "0.875rem", fontStyle: "italic" }}>
              REACH qualification is required before beginning Ground 0. The assessment takes approximately 5 minutes.
            </p>
          </div>
        </div>
      </div>

      {/* ── Sin Wages / Wisdom Earnings Philosophy ── Very dark bg */}
      <div style={{ background: "#080f1e", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "64px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.762rem",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(212,144,10,0.85)",
            marginBottom: "1.25rem",
          }}>
            The Ground 0 Philosophy
          </p>
          <h2 style={{
            fontFamily: "'Newsreader', 'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(1.35rem, 2.8vw, 1.85rem)",
            color: "#FFFFFF",
            lineHeight: 1.2,
            marginBottom: "1.25rem",
            letterSpacing: "-0.02em",
          }}>
            Sin Wages vs. Wisdom Earnings
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            color: "rgba(255,255,255,0.80)",
            lineHeight: 1.8,
            maxWidth: 620,
            marginBottom: "2.5rem",
          }}>
            In the motor carrier industry, <strong style={{ color: "#f87171" }}>Sin Wages</strong> represent the compounding costs of administrative neglect — audit penalties, insurance spikes, authority revocation. What costs $500 to prevent in Month 1 can cost $5,000 to correct in Month 6 and $50,000 to survive in Month 12.
          </p>

          {/* Comparison table */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            background: "rgba(255,255,255,0.08)",
            marginBottom: "2.5rem",
          }} className="sinwages-grid">
            <div style={{ background: "#0D1929", padding: "1.75rem" }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.714rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "rgba(248,113,113,0.85)",
                marginBottom: "1rem",
              }}>Sin Wages</p>
              {[
                "Paid later, with compounding interest",
                "Audit penalties — $1,000–$16,000 per violation",
                "Insurance non-renewal after a CSA finding",
                "Authority revocation and revenue loss",
                "The cost of starting over",
              ].map((item, i) => (
                <p key={i} style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "var(--text-sm)",
                  color: "rgba(255,255,255,0.80)",
                  lineHeight: 1.7,
                  paddingLeft: "0.75rem",
                  borderLeft: "2px solid rgba(248,113,113,0.35)",
                  marginBottom: "0.5rem",
                }}>
                  {item}
                </p>
              ))}
            </div>
            <div style={{ background: "#0D1A10", padding: "1.75rem" }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.714rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "rgba(74,222,128,0.85)",
                marginBottom: "1rem",
              }}>Wisdom Earnings</p>
              {[
                "Collected early — compound positively",
                "Operational readiness before the audit window",
                "Documentation systems installed at activation",
                "Insurance continuity through policy discipline",
                "Authority protected through the first 24 months",
              ].map((item, i) => (
                <p key={i} style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "var(--text-sm)",
                  color: "rgba(255,255,255,0.80)",
                  lineHeight: 1.7,
                  paddingLeft: "0.75rem",
                  borderLeft: "2px solid rgba(74,222,128,0.35)",
                  marginBottom: "0.5rem",
                }}>
                  {item}
                </p>
              ))}
            </div>
          </div>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1rem",
            color: "rgba(255,255,255,0.70)",
            fontStyle: "italic",
            lineHeight: 1.7,
          }}>
            The choice is not whether to pay — it's when, and how much.
          </p>
        </div>
      </div>

      {/* ── Accordion Section ── Dark navy */}
      <div style={{ background: "#0b1628", padding: "72px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>

          {/* Progress indicator — sticky, one line, institutional */}
          <div
            data-testid="progress-indicator"
            style={{
              position: "sticky",
              top: 64,
              background: "#0b1628",
              zIndex: 10,
              padding: "0.875rem 0",
              marginBottom: "0.5rem",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.857rem",
                fontWeight: 400,
                color: "rgba(212,144,10,0.78)",
                letterSpacing: "0.02em",
                margin: 0,
              }}
            >
              {openedPanels.size} of 6 implementation modules reviewed
            </p>
          </div>

          {/* Accordion panels */}
          {MODULES.map((module, idx) => {
            const isOpen = openPanel === idx;
            return (
              <div
                key={idx}
                data-testid={`module-panel-${idx}`}
                style={{
                  borderLeft: `3px solid ${isOpen ? "#d4900a" : "transparent"}`,
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  transition: "border-color 0.2s",
                }}
              >
                <button
                  data-testid={`module-toggle-${idx}`}
                  onClick={() => togglePanel(idx)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "1.75rem 1.5rem 1.75rem 1.75rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    textAlign: "left",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "var(--text-sm)",
                        fontWeight: 700,
                        color: "#d4900a",
                        letterSpacing: "0.04em",
                        minWidth: 28,
                        whiteSpace: "nowrap",
                        opacity: isOpen ? 1 : 0.9,
                      }}
                    >
                      {module.number}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: isOpen ? "#FFFFFF" : "rgba(255,255,255,0.87)",
                        transition: "color 0.2s",
                      }}
                    >
                      {module.title}
                    </span>
                  </div>
                  <span
                    style={{
                      color: isOpen ? "#d4900a" : "rgba(255,255,255,0.60)",
                      fontSize: "1.4rem",
                      lineHeight: 1,
                      transition: "all 0.2s",
                      transform: isOpen ? "rotate(45deg)" : "none",
                      flexShrink: 0,
                    }}
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 1.75rem 2.25rem 2.75rem" }}>
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "1rem",
                        color: "rgba(255,255,255,0.90)",
                        lineHeight: 1.9,
                        marginBottom: "1.25rem",
                      }}
                    >
                      {module.description}
                    </p>

                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.857rem",
                        color: "rgba(212,144,10,0.90)",
                        marginBottom: "1.5rem",
                        letterSpacing: "0.02em",
                      }}
                    >
                      Estimated duration: {module.duration}
                    </p>

                    <div
                      style={{
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        paddingTop: "1.25rem",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.762rem",
                          fontWeight: 700,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "#d4900a",
                          marginBottom: "0.6rem",
                        }}
                      >
                        OUTCOME
                      </p>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "1rem",
                          color: "#FFFFFF",
                          lineHeight: 1.8,
                        }}
                      >
                        {module.outcome}
                      </p>
                    </div>

                    {/* G0-6 outcome note */}
                    {idx === 5 && (
                      <div style={{
                        borderTop: "1px solid rgba(212,144,10,0.15)",
                        marginTop: "1.5rem",
                        paddingTop: "1.25rem",
                      }}>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "var(--text-sm)",
                          color: "rgba(212,144,10,0.75)",
                          lineHeight: 1.7,
                          fontStyle: "italic",
                        }}>
                          Complete the REACH Diagnostic at the top of this page to receive your GO / WAIT / NO-GO classification.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* ── Operator Voice note ── */}
          <div style={{
            borderLeft: "3px solid rgba(212,144,10,0.4)",
            paddingLeft: "1.75rem",
            marginBottom: "3rem",
            marginTop: "1rem",
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.714rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(212,144,10,0.75)",
              marginBottom: "0.875rem",
            }}>
              — Station Custodian / Operator Note
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.85,
              marginBottom: "0.875rem",
            }}>
              I've seen too many veterans and entrepreneurs treat the first 90 days like a honeymoon period. They focus on the chrome and the load boards while the paperwork sits in a pile.
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.85,
              marginBottom: "0.875rem",
            }}>
              By the time the audit notice hits the inbox, they're already underwater.
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.85,
            }}>
              We made Ground 0 free because the industry doesn't need more students — it needs Operators who understand that the system is what keeps the lights on. If you can't install the discipline here, you won't survive the first inspection.
            </p>
          </div>

          {/* ── Readiness Tier Table ── */}
          <div style={{ marginBottom: "3rem" }}>            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.762rem",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "rgba(212,144,10,0.85)",
              marginBottom: "1.25rem",
            }}>
              GO / WAIT / NO-GO — Readiness Classifications
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "rgba(255,255,255,0.08)" }} className="tier-list">
              {[
                { tier: "GO", color: "#22c55e", status: "Operational infrastructure aligned", meaning: "Proceed to Standard admission." },
                { tier: "WAIT", color: "#fbbf24", status: "Infrastructure gaps identified", meaning: "Address identified gaps before proceeding to Standard admission." },
                { tier: "NO-GO", color: "#f87171", status: "Authority launch not recommended", meaning: "Foundational issues require resolution before authority activation." },
              ].map((row) => (
                <div key={row.tier} style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr",
                  gap: "1.5rem",
                  background: "#0b1628",
                  padding: "1.25rem 1.5rem",
                  alignItems: "start",
                }}>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "var(--text-sm)",
                    letterSpacing: "0.08em",
                    color: row.color,
                    marginTop: "0.1rem",
                  }}>{row.tier}</p>
                  <div>
                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "var(--text-sm)",
                      color: "#FFFFFF",
                      marginBottom: "0.25rem",
                    }}>{row.status}</p>
                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.825rem",
                      color: "rgba(255,255,255,0.65)",
                      lineHeight: 1.5,
                    }}>{row.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <FooterSection />

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 600px) {
          .sinwages-grid { grid-template-columns: 1fr !important; }
          .tier-list > div { grid-template-columns: 60px 1fr !important; }
        }
      `}} />
    </div>
  );
}

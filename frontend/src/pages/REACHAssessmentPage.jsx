import React, { useState, useEffect } from "react";
import { Link } from '../compat/Link';
import AnnouncementBar from "../components/home/AnnouncementBar";
import SiteHeader from "../components/home/SiteHeader";
import SiteFooter from "../components/home/SiteFooter";
import { REACHTeaserSection } from "../components/REACHTeaserSection";
import { CATEGORIES, QUESTIONS, CATEGORY_INSIGHTS, RESULT_CONFIG } from "../data/reachData";
import CategoryBreakdown from "../components/reach/CategoryBreakdown";
import ResultCTAs from "../components/reach/ResultCTAs";
import RiskMap from "../components/reach/RiskMap";

// ── Main Page ─────────────────────────────────────────────
export default function REACHAssessmentPage() {
  const [phase, setPhase] = useState("intro"); // intro|questions|insight|analyzing|results
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null); // brief highlight before advance
  const [insightIdx, setInsightIdx] = useState(null);
  const [result, setResult] = useState(null);
  const [scores, setScores] = useState(null);
  const [analyzedCats, setAnalyzedCats] = useState(0);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);
  const [animateMap, setAnimateMap] = useState(false);

  // Analyzing animation
  useEffect(() => {
    if (phase !== "analyzing") return;
    let count = 0;
    const iv = setInterval(() => {
      count++;
      setAnalyzedCats(count);
      if (count >= 5) {
        clearInterval(iv);
        setTimeout(() => {
          setPhase("results");
          setTimeout(() => setAnimateMap(true), 300);
        }, 700);
      }
    }, 380);
    return () => clearInterval(iv);
  }, [phase]);

  const calcScores = (ans) => {
    const r = ans.slice(0, 3).reduce((s, a) => s + a, 0);
    const e = ans.slice(3, 6).reduce((s, a) => s + a, 0);
    const a = ans.slice(6, 9).reduce((s, a) => s + a, 0);
    const c = ans.slice(9, 12).reduce((s, a) => s + a, 0);
    const h = ans.slice(12, 14).reduce((s, a) => s + a, 0);
    const total = r + e + a + c + h;
    const outcome = total >= 32 ? "GO" : total >= 22 ? "WAIT" : "NO-GO";
    return { r, e, a, c, h, total, outcome };
  };

  const handleOptionSelect = (score, qIdx) => {
    setSelected(score);
    const newAnswers = [...answers, score];

    setTimeout(() => {
      setSelected(null);
      const isLastInCategory = (qIdx + 1) % 3 === 0;
      const catIdx = Math.floor(qIdx / 3);
      const insight = CATEGORY_INSIGHTS[catIdx];

      if (qIdx === 13) {
        const computed = calcScores(newAnswers);
        setAnswers(newAnswers);
        setScores(computed);
        setResult(computed.outcome);
        setAnalyzedCats(0);
        setPhase("analyzing");
      } else if (isLastInCategory && insight) {
        setAnswers(newAnswers);
        setInsightIdx(catIdx);
        setPhase("insight");
        setTimeout(() => {
          setPhase("questions");
          setCurrentQ(qIdx + 1);
          setInsightIdx(null);
        }, 2200);
      } else {
        setAnswers(newAnswers);
        setCurrentQ(qIdx + 1);
      }
    }, 350);
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email || loading || emailStatus === "success") return;
    setLoading(true);
    setEmailStatus(null);
    try {
      const res = await fetch("/api/reach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email, first_name: firstName, result, total_score: scores.total,
          category_scores: { r: scores.r, e: scores.e, a: scores.a, c: scores.c, h: scores.h },
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setEmailStatus("success");
    } catch {
      setEmailStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const currentCatIdx = phase === "questions" ? QUESTIONS[currentQ]?.cat ?? 0 : 0;
  const cfg = result ? RESULT_CONFIG[result] : null;

  // ── Shared container styles ───────────────────────────
  const wrap = {
    maxWidth: 640,
    margin: "0 auto",
    padding: "0 1.5rem",
  };

  return (
    <div className="lp-home" style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#1C2B3A", minHeight: "100vh", color: "#FFFFFF", position: "relative" }}>
      {/* Dot-grid background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "radial-gradient(circle, rgba(200,169,110,0.08) 1px, transparent 1px)",
        backgroundSize: "36px 36px", opacity: 0.5,
      }} />
      <AnnouncementBar />
      <SiteHeader activePath="/reach-diagnostic" />

      {/* ── INTRO — full clinical diagnostic section ─── */}
      {phase === "intro" && (
        <REACHTeaserSection onBegin={() => setPhase("questions")} />
      )}

      {/* ── QUESTIONS ─────────────────────────────────── */}
      {phase === "questions" && currentQ < 14 && (
        <div style={{ ...wrap, paddingTop: "100px", paddingBottom: "80px", position: "relative", zIndex: 1 }}>
          {/* Diagnostic terminal header */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            marginBottom: "2rem", paddingBottom: "0.75rem",
            borderBottom: "1px solid rgba(200,169,110,0.12)",
            flexWrap: "wrap", gap: "0.5rem",
          }}>
            <p style={{ fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace", fontSize: "0.600rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(200,169,110,0.78)" }}>
              LOG_ENTRY_{String(currentQ + 1).padStart(2, '0')}_OF_14 · LP-MOD-REACH
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.600rem", letterSpacing: "0.10em", color: "rgba(255,255,255,0.52)" }}>
              {new Date().toISOString().replace("T"," ").substring(0,19)} UTC
            </p>
          </div>
          {/* 14-cell data grid progress */}
          <div style={{ marginBottom: "3rem" }}>
            <p style={{ fontFamily: "'JetBrains Mono','IBM Plex Mono',monospace", fontSize: "0.571rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(200,169,110,0.80)", marginBottom: "8px" }}>
              LP-REACH-SCAN · {CATEGORIES[currentCatIdx].full} · SECTION {currentCatIdx + 1} OF 5
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(14, 1fr)", gap: 3 }}>
              {Array.from({ length: 14 }, (_, i) => (
                <div key={i} style={{
                  height: 8,
                  background: i < currentQ ? "#C8A96E" : i === currentQ ? "rgba(200,169,110,0.35)" : "rgba(255,255,255,0.07)",
                  borderRadius: 1,
                  transition: "background 0.25s ease",
                }} />
              ))}
            </div>
          </div>

          <p style={{
            fontFamily: "'JetBrains Mono', 'IBM Plex Mono', monospace",
            fontSize: "0.714rem", fontWeight: 700, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#C8A96E", marginBottom: "2rem",
          }}>
            {CATEGORIES[currentCatIdx].full} — {CATEGORIES[currentCatIdx].key}
          </p>

          <p style={{
            fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 600,
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", color: "#FFFFFF",
            lineHeight: 1.55, marginBottom: "2.5rem", maxWidth: 540,
            whiteSpace: "pre-line",
          }}>
            {QUESTIONS[currentQ].text}
          </p>

          {currentQ === 0 && (
            <p style={{ fontSize: "0.924rem", color: "rgba(250,248,244,0.78)", fontFamily: "'Instrument Sans', sans-serif", marginBottom: "2rem", marginTop: "-1.75rem", lineHeight: 1.75, maxWidth: 500 }}>
              This is a reality check to keep you from walking into a bad deal with your own name on the door. If you answer like who you wish you were instead of who you are right now, the road will correct that faster than any program.
            </p>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {QUESTIONS[currentQ].options.map((opt, i) => {
              const isSelected = selected === opt.score && answers.length === currentQ;
              return (
                <button
                  key={i}
                  data-testid={`reach-option-${i}`}
                  onClick={() => handleOptionSelect(opt.score, currentQ)}
                  style={{
                    background: isSelected ? "rgba(200,169,110,0.12)" : "rgba(21,36,51,0.8)",
                    border: `1px solid ${isSelected ? "#C8A96E" : "rgba(200,169,110,0.20)"}`,
                    borderRadius: 0,
                    color: isSelected ? "#C8A96E" : "rgba(255,255,255,0.72)",
                    fontFamily: "'Instrument Sans', sans-serif", fontSize: "1rem",
                    padding: "1rem 1.5rem", textAlign: "left", cursor: "pointer",
                    transition: "background 0.1s, border-color 0.1s",
                    boxShadow: isSelected ? "inset 0 1px 3px rgba(0,0,0,0.5)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "rgba(200,169,110,0.07)";
                      e.currentTarget.style.borderColor = "rgba(200,169,110,0.40)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "rgba(21,36,51,0.8)";
                      e.currentTarget.style.borderColor = "rgba(200,169,110,0.20)";
                    }
                  }}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>

          <p style={{ fontSize: "0.714rem", color: "rgba(255,255,255,0.65)", marginTop: "2rem", fontFamily: "'JetBrains Mono', 'IBM Plex Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {CATEGORIES[currentCatIdx].full}
          </p>
        </div>
      )}

      {/* ── INSIGHT ───────────────────────────────────── */}
      {phase === "insight" && insightIdx !== null && (
        <div style={{ ...wrap, paddingTop: "120px", paddingBottom: "80px" }}>
          <div style={{ borderLeft: "2px solid #8B7355", paddingLeft: "1.5rem", maxWidth: 480 }}>
            <p style={{
              fontFamily: "'Newsreader', 'Playfair Display', serif", fontSize: "1.12rem",
              color: "rgba(250,248,244,0.85)", lineHeight: 1.8, fontStyle: "italic",
            }}>
              {CATEGORY_INSIGHTS[insightIdx]}
            </p>
          </div>
        </div>
      )}

      {/* ── OPEN TEXT (Q15) ───────────────────────────── */}
      {phase === "analyzing" && (
        <div style={{
          paddingTop: "80px",
          paddingBottom: "80px",
          background: "#000A14",
          minHeight: "calc(100vh - 64px)",
          fontFamily: "'Inter', sans-serif",
        }}>
          <div style={{ maxWidth: 480, margin: "0 auto", padding: "0 1.5rem" }}>

            {/* System header */}
            <div style={{ marginBottom: "2.5rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(200,169,110,0.15)" }}>
              <p style={{
                fontSize: "0.714rem",
                color: "rgba(200,169,110,0.6)",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: "0.625rem",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}>
                LP-MOD-REACH · DIAGNOSTIC_ENGINE_v1
              </p>
              <p style={{
                fontSize: "0.762rem",
                color: "#FFFFFF",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}>
                DIAGNOSTIC ENGINE RUNNING
              </p>
            </div>

            {/* Status line with blink */}
            <p className="scan-blink" style={{
              fontSize: "0.762rem",
              color: "#22c55e",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}>
              SYSTEM_SCAN_IN_PROGRESS...
            </p>

            {/* Progress bar */}
            <div style={{
              background: "rgba(255,255,255,0.06)",
              height: 2,
              marginBottom: "2.5rem",
              overflow: "hidden",
            }}>
              <div style={{
                background: "#C8A96E",
                height: "100%",
                width: `${Math.round((analyzedCats / 5) * 100)}%`,
                transition: "width 0.38s ease",
              }} />
            </div>

            {/* Category scan entries */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {CATEGORIES.map((c, i) => {
                const state = analyzedCats > i ? "done" : analyzedCats === i ? "scanning" : "pending";
                return (
                  <div key={i} style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center",
                    padding: "0.875rem 0",
                    borderBottom: i < CATEGORIES.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    opacity: state === "pending" ? 0.3 : 1,
                    transition: "opacity 0.35s ease",
                  }}>
                    <span style={{
                      fontSize: "0.857rem",
                      color: state === "done" ? "#22c55e" : state === "scanning" ? "#C8A96E" : "rgba(255,255,255,0.25)",
                      fontWeight: 700,
                      minWidth: 14,
                    }}>
                      {state === "done" ? "✓" : state === "scanning" ? "◉" : "○"}
                    </span>
                    <span style={{
                      fontSize: "0.714rem",
                      color: state === "done" ? "rgba(255,255,255,0.85)" : state === "scanning" ? "#C8A96E" : "rgba(255,255,255,0.3)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}>
                      {state === "done" ? "ANALYZED" : state === "scanning" ? "SCANNING..." : "PENDING"} — {c.full}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Footer note */}
            <p style={{
              fontSize: "0.762rem",
              color: "rgba(255,255,255,0.15)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginTop: "2.5rem",
              lineHeight: 1.9,
            }}>
              ASSESSMENT_ID: LP-ASSESS-REACH-v1{"\n"}
              DO_NOT_CLOSE_WINDOW — PROCESSING
            </p>
          </div>

          <style dangerouslySetInnerHTML={{__html: `
            @keyframes scan-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.15; } }
            .scan-blink { animation: scan-blink 1.1s steps(1) infinite; }
          `}} />
        </div>
      )}

      {/* ── RESULTS ───────────────────────────────────── */}
      {phase === "results" && cfg && scores && (
        <div style={{ background: "#000A14", minHeight: "calc(100vh - 64px)", paddingBottom: "80px" }}>

          {/* Status Banner */}
          <div style={{
            borderBottom: `3px solid ${cfg.color}`,
            background: `rgba(${cfg.rgb}, 0.04)`,
            padding: "3rem 1.5rem 2.5rem",
          }}>
            <div style={{ maxWidth: 720, margin: "0 auto" }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.714rem",
                color: "rgba(200,169,110,0.80)",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}>
                LPOS v1.0 | LP-MOD-REACH | ASSESSMENT COMPLETE
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
                <div style={{
                  border: `1px solid ${cfg.color}`,
                  background: `rgba(${cfg.rgb}, 0.1)`,
                  padding: "0.5rem 1.25rem",
                }}>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.857rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: cfg.color,
                    margin: 0,
                  }}>
                    {cfg.label}
                  </p>
                </div>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.714rem",
                  color: "rgba(250,248,244,0.75)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}>
                  REACH SCORE: {scores.total} / 42
                </p>
              </div>

              <h2 style={{
                fontFamily: "'Newsreader', 'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                color: "#FFFFFF",
                lineHeight: 1.35,
                maxWidth: 560,
                marginBottom: "1.75rem",
              }}>
                {cfg.headline}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {cfg.bullets.map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      color: cfg.color,
                      fontSize: "0.762rem",
                      marginTop: "0.25rem",
                      flexShrink: 0,
                      fontWeight: 700,
                    }}>—</span>
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "1rem",
                      color: "rgba(255,255,255,0.75)",
                      lineHeight: 1.7,
                    }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Risk Map + Email */}
          <div style={{ maxWidth: 720, margin: "0 auto", padding: "2.5rem 1.5rem" }}>

            {/* Category Breakdown */}
            <div style={{ marginBottom: "2.5rem" }}>
              <CategoryBreakdown scores={scores} />
            </div>

            {/* ── Authority Risk Map ── */}
            <div style={{ marginBottom: "2.5rem" }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.714rem", fontWeight: 700, letterSpacing: "0.2em",
                textTransform: "uppercase", color: "rgba(200,169,110,0.65)", marginBottom: "1.5rem",
              }}>
                AUTHORITY RISK MAP
              </p>
              <RiskMap scores={scores} animate={animateMap} />
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: "0.714rem",
                color: "rgba(255,255,255,0.58)", letterSpacing: "0.1em",
                textTransform: "uppercase", marginTop: "1rem",
              }}>
                {scores.total >= 32 ? "GO THRESHOLD MET — REVIEW YOUR NEXT STEP"
                  : scores.total >= 22 ? "WAIT THRESHOLD — GAPS IDENTIFIED"
                  : "NO-GO THRESHOLD — CRITICAL GAPS DETECTED"}
              </p>
            </div>

            {/* ── Issue 1: Result-specific bridge CTA — immediately below risk map ── */}
            <section aria-label="Your next step" style={{ marginBottom: "2rem" }}>
              <p style={{ color: "#FAF8F4", marginBottom: "1rem", lineHeight: 1.65 }}>
                Start with your lowest-scoring area. Find one applicable record and write down where it lives. If it is missing or outdated, pick an owner and a date to address it.
              </p>
              <p style={{ color: "#FAF8F4", marginBottom: "1rem", lineHeight: 1.65 }}>
                Your result is based on your answers. It is not an FMCSA finding, a go-ahead to operate, or a review of your records.
              </p>
              <ResultCTAs result={result} />
              <p style={{ marginTop: "1rem" }}><Link to="/resources/new-carrier-check-ins" style={{ color: "#FAF8F4", textDecoration: "underline" }}>Use the free Day 30 and Day 60 check-ins</Link></p>
            </section>

            <section aria-label="Optional results email" style={{ color: "#FAF8F4", borderTop: "1px solid #405364", paddingTop: "1.5rem" }}>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Want a copy by email?</h3>
              <p style={{ margin: ".75rem 0" }}>Optional. If you submit, LaunchPath receives your email and scores and may send follow-up learning resources. You can unsubscribe from those emails. <Link to="/privacy-policy" style={{textDecoration: "underline"}}>Privacy policy</Link></p>
              {emailStatus !== "success" && (
                <form onSubmit={handleEmailSubmit} style={{ display: "grid", gap: ".65rem", maxWidth: 460 }}>
                  <label htmlFor="reach-first-name">First name</label>
                  <input id="reach-first-name" autoComplete="given-name" value={firstName} onChange={e => setFirstName(e.target.value)} style={{ padding: ".65rem", background: "#1C2B3A", border: "1px solid #768492", color: "#FAF8F4" }} />
                  <label htmlFor="reach-email">Email</label>
                  <input id="reach-email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} style={{ padding: ".65rem", background: "#1C2B3A", border: "1px solid #768492", color: "#FAF8F4" }} />
                  <button type="submit" disabled={loading} style={{ minHeight: 48, background: "#C8A96E", color: "#1C2B3A", fontWeight: 700 }}>
                    {loading ? "Requesting…" : "Email my results"}
                  </button>
                </form>
              )}
              {emailStatus === "success" && <p role="status">Email requested. Your on-screen results are available above.</p>}
              {emailStatus === "error" && <p role="alert">We couldn’t request the email. Your results are still available above; you can try again.</p>}
            </section>
          </div>
        </div>
      )}

      {["results", "intro"].includes(phase) && <SiteFooter />}
    </div>
  );
}

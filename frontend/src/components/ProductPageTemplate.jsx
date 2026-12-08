import Head from 'next/head';
import { useState, useEffect } from "react";
import Image from 'next/image';
import { Link } from '../compat/Link';
import Navbar from "./Navbar";
import FooterSection from "./FooterSection";
import FadeIn from "./FadeIn";
import ShareButton from "./ShareButton";

const API = ""; // Use the existing same-origin Next.js API rewrite.
const coral = "#D85A30";

export default function ProductPageTemplate({
  label,
  title,
  subtitle,
  price,
  sku,
  tagline,
  positioning,
  whatsInside,
  whoItsFor,
  whatItReplaces,
  nextStepText,
  nextStepHref,
  nextStepLabel,
  standardInclusion = true,
  image = null,
  ctaLabel = null,
  valuePoints = null,
  domainStep = null,
  seoTitle = null,
  seoDescription = null,
  children,
}) {
  const gold = "#d4900a";
  const goldFaint = "rgba(212,144,10,0.15)";
  const [buyState, setBuyState] = useState("idle");
  const [buyError, setBuyError] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleBuy = async () => {
    if (!sku) return;
    setBuyState("loading");
    setBuyError(null);
    try {
      const res = await fetch(`${API}/api/products/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_sku: sku, origin_url: window.location.origin }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (data.url) { window.location.href = data.url; }
      else throw new Error();
    } catch {
      setBuyState("idle");
      setBuyError("Something went wrong. Please try again or contact support@launchpathedu.com.");
    }
  };

  const isLoading = buyState === "loading";
  const hasVisual = !!image;

  // Close preview on Escape key
  useEffect(() => {
    if (!showPreview) return;
    const onKey = (e) => { if (e.key === "Escape") setShowPreview(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [showPreview]);

  return (
    <div style={{ background: "#060d19", minHeight: "100vh" }}>
      {(seoTitle || seoDescription) && (
        <Head>
          {seoTitle && <title>{seoTitle}</title>}
          {seoDescription && <meta name="description" content={seoDescription} />}
          {seoTitle && <meta property="og:title" content={seoTitle} />}
          {seoDescription && <meta property="og:description" content={seoDescription} />}
        </Head>
      )}
      <Navbar />

      {/* Header */}
      <section style={{ background: "#0b1628", borderBottom: `3px solid ${coral}`, padding: "72px 24px 56px" }}>
        <div style={{ maxWidth: hasVisual ? 1100 : 820, margin: "0 auto" }}>
          <FadeIn>
            <div style={{
              display: "grid",
              gridTemplateColumns: hasVisual ? "1fr 400px" : "1fr",
              gap: "3rem",
              alignItems: "center",
            }} className="packet-hero-grid">
              {/* Left: text */}
              <div>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.762rem", fontWeight: 700,
                  letterSpacing: "0.18em", textTransform: "uppercase", color: coral, marginBottom: "1.25rem",
                }}>{label}</p>

                <h1 style={{
                  fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 700,
                  fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FFFFFF",
                  lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "0.75rem",
                }}>{title}</h1>

                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
                  color: "rgba(250,248,244,0.85)", marginBottom: "1rem", fontStyle: "italic",
                }}>{subtitle}</p>

                <div style={{ height: 2, background: coral, width: 64, marginBottom: "1.75rem" }} />

                <div style={{ marginBottom: "1.5rem" }}>
                  <ShareButton title={title} description={subtitle} />
                </div>

                {valuePoints?.length > 0 && (
                  <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                    {valuePoints.map((pt, i) => (
                      <li key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                        <span style={{ color: gold, fontFamily: "'JetBrains Mono', monospace", fontSize: "0.857rem", flexShrink: 0, paddingTop: "0.2rem" }}>—</span>
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.981rem", color: "rgba(255,255,255,0.82)", lineHeight: 1.7 }}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                  <span style={{
                    fontFamily: "'Inter', sans-serif", fontSize: "2rem",
                    fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.02em",
                  }}>{price}</span>

                  <button
                    data-testid="buy-packet-btn"
                    onClick={handleBuy}
                    disabled={isLoading}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "0.5rem",
                      background: isLoading ? "rgba(212,144,10,0.5)" : gold,
                      color: "#0b1628", fontFamily: "'Inter', sans-serif", fontWeight: 700,
                      fontSize: "0.857rem", letterSpacing: "0.1em", textTransform: "uppercase",
                      padding: "0.875rem 2rem", border: "none",
                      cursor: isLoading ? "not-allowed" : "pointer", transition: "background 0.2s",
                    }}
                    onMouseEnter={e => { if (!isLoading) e.currentTarget.style.background = "#e8a520"; }}
                    onMouseLeave={e => { if (!isLoading) e.currentTarget.style.background = isLoading ? "rgba(212,144,10,0.5)" : gold; }}
                  >
                    {isLoading
                      ? <><span style={{ width: 12, height: 12, border: "2px solid rgba(0,0,0,0.3)", borderTopColor: "#000", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} /> Processing…</>
                      : <>{ctaLabel || `Get Instant Access — ${price} →`}</>}
                  </button>

                  {whatsInside?.length > 0 && (
                    <button
                      data-testid="preview-toc-btn"
                      onClick={() => setShowPreview(true)}
                      style={{
                        background: "none",
                        border: "1px solid rgba(255,255,255,0.14)",
                        color: "rgba(250,248,244,0.82)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.714rem", letterSpacing: "0.10em", textTransform: "uppercase",
                        padding: "0.625rem 1.125rem", cursor: "pointer",
                        transition: "border-color 0.2s, color 0.2s",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.85)";
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
                        e.currentTarget.style.color = "rgba(255,255,255,0.50)";
                      }}
                    >
                      Preview Contents
                    </button>
                  )}
                </div>
                {buyError && <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.857rem", color: "#ef4444", marginTop: "0.75rem" }}>{buyError}</p>}
                <style dangerouslySetInnerHTML={{__html: `@keyframes spin { to { transform: rotate(360deg); } }`}} />
              </div>

              {/* Right: cinematic image OR 3D mockup */}
              {image ? (
                <div className="mockup-zoom-wrap" style={{ overflow: "hidden", borderRadius: 4, aspectRatio: "4/3", background: "#040a14", position: "relative" }}>
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="mockup-zoom"
                    style={{ objectFit: "contain", objectPosition: "center" }}
                  />
                </div>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Tagline strip */}
      <div style={{
        background: "#080f1e", borderBottom: `1px solid rgba(216,90,48,0.18)`,
        borderTop: `1px solid rgba(216,90,48,0.10)`,
        padding: "1.75rem 24px",
      }}>
        <p style={{
          maxWidth: 820, margin: "0 auto",
          fontFamily: "'Newsreader', 'Playfair Display', serif", fontSize: "1.1rem",
          color: "rgba(255,255,255,0.78)", lineHeight: 1.8, fontStyle: "italic",
        }}>{tagline}</p>

        {/* Operational system line */}
        <p style={{
          maxWidth: 820, margin: "0.75rem auto 0",
          fontFamily: "'Inter', sans-serif", fontSize: "0.714rem",
          fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
          color: "rgba(216,90,48,0.55)",
        }}>
          This is not a standalone file. This document becomes part of your operational system.
        </p>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "64px 24px" }}>

        {/* Positioning */}
        <FadeIn>
          <section style={{ marginBottom: "3.5rem", borderLeft: `3px solid ${coral}`, paddingLeft: "1.5rem" }}>
            <SectionLabel>What This Is — And What It Is Not</SectionLabel>
            {positioning.map((p, i) => (
              <p key={i} style={{
                fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
                color: "rgba(255,255,255,0.88)", lineHeight: 1.85, marginBottom: "1.25rem",
              }}>{p}</p>
            ))}
          </section>
        </FadeIn>

        <Divider />

        {/* What's Inside */}
        <FadeIn delay={80}>
          <section style={{ marginBottom: "3.5rem" }}>
            <SectionLabel>What's Inside</SectionLabel>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {whatsInside.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <span style={{
                    fontFamily: "'Inter', sans-serif", fontSize: "0.7rem",
                    color: gold, marginTop: "0.25rem", flexShrink: 0,
                    border: `1px solid ${goldFaint}`, padding: "0.15rem 0.4rem",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span style={{
                    fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
                    color: "rgba(255,255,255,0.9)", lineHeight: 1.7,
                  }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        <Divider />

        {/* Who It's For */}
        <FadeIn delay={120}>
          <section style={{ marginBottom: "3.5rem" }}>
            <SectionLabel>Who It's For</SectionLabel>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {whoItsFor.map((item, i) => (
                <li key={i} style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
                  color: "rgba(255,255,255,0.88)", lineHeight: 1.7,
                  paddingLeft: "1.25rem", position: "relative",
                }}>
                  <span style={{ position: "absolute", left: 0, color: coral }}>—</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        <Divider />

        {/* What It Replaces */}
        <FadeIn delay={160}>
          <section style={{ marginBottom: "3.5rem" }}>
            <SectionLabel>What It Replaces</SectionLabel>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {whatItReplaces.map((item, i) => (
                <li key={i} style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
                  color: "rgba(255,255,255,0.88)", lineHeight: 1.7,
                  paddingLeft: "1.25rem", position: "relative",
                }}>
                  <span style={{ position: "absolute", left: 0, color: "rgba(248,113,113,0.7)" }}>×</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </FadeIn>

        {children}

        <Divider />

        {/* Domain Installation Sequence Strip — shown only on domain packet pages */}
        {domainStep && (
          <FadeIn delay={195}>
            <div data-testid="domain-sequence-strip" style={{ background: "#070e1d", border: "1px solid rgba(212,144,10,0.12)", padding: "1.25rem 1.5rem", marginBottom: "2rem" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.567rem", fontWeight: 700, letterSpacing: "0.20em", textTransform: "uppercase", color: "rgba(212,144,10,0.65)", marginBottom: "0.875rem" }}>
                INSTALLATION SEQUENCE — DOMAIN {domainStep} OF 6
              </p>
              <div style={{ display: "flex", gap: "0", flexWrap: "wrap", alignItems: "center" }}>
                {[
                  { n: 1, label: "Authority", href: "/standards/new-entrant-packet" },
                  { n: 2, label: "DQ Files", href: "/standards/dq-file-builder" },
                  { n: 3, label: "Drug & Alcohol", href: "/standards/drug-alcohol-packet" },
                  { n: 4, label: "HOS", href: "/standards/hos-packet" },
                  { n: 5, label: "Maintenance", href: "/standards/maintenance-packet" },
                  { n: 6, label: "Insurance", href: "/standards/insurance-packet" },
                ].map((d, i, arr) => (
                  <div key={d.n} style={{ display: "flex", alignItems: "center" }}>
                    <a href={d.href} style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.762rem",
                      fontWeight: d.n === domainStep ? 700 : 400,
                      color: d.n === domainStep ? gold : d.n < domainStep ? "rgba(212,144,10,0.55)" : "rgba(255,255,255,0.30)",
                      textDecoration: "none",
                      padding: "0.25rem 0.5rem",
                      background: d.n === domainStep ? "rgba(212,144,10,0.08)" : "transparent",
                      border: d.n === domainStep ? "1px solid rgba(212,144,10,0.25)" : "1px solid transparent",
                      whiteSpace: "nowrap",
                      transition: "color 0.15s",
                    }}
                      onMouseEnter={e => { if (d.n !== domainStep) e.currentTarget.style.color = "rgba(255,255,255,0.60)"; }}
                      onMouseLeave={e => { if (d.n !== domainStep) e.currentTarget.style.color = d.n < domainStep ? "rgba(212,144,10,0.55)" : "rgba(255,255,255,0.30)"; }}
                    >
                      {d.n}. {d.label}
                    </a>
                    {i < arr.length - 1 && (
                      <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "0.714rem", padding: "0 0.2rem", userSelect: "none" }}>→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* Next Step */}
        <FadeIn delay={200}>
          <section style={{
            background: "#0b1628", border: `1px solid ${goldFaint}`,
            borderLeft: `3px solid ${gold}`, padding: "2rem 2.5rem", marginBottom: "3rem",
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: "0.7rem",
              color: gold, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.75rem",
            }}>Next Step</p>
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: "1.1rem",
              color: "rgba(255,255,255,0.9)", lineHeight: 1.8, marginBottom: "1.25rem",
            }}>{nextStepText}</p>
            <Link to={nextStepHref} style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.857rem",
              letterSpacing: "0.1em", textTransform: "uppercase", color: gold, textDecoration: "none",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.75"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >{nextStepLabel}</Link>
          </section>
        </FadeIn>

        {/* Standard Inclusion Footnote */}
        {standardInclusion && (
          <FadeIn delay={220}>
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: "var(--text-sm)",
              color: "rgba(250,248,244,0.78)", lineHeight: 1.7,
              borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "1.5rem",
              fontStyle: "italic",
            }}>
              The complete New Carrier Document System — including this packet — is included at no additional cost for carriers enrolled in the LaunchPath Standard.
            </p>
          </FadeIn>
        )}
      </div>

      <FooterSection />

      {/* ── Document Preview Modal ── */}
      {showPreview && (
        <div
          data-testid="doc-preview-modal-overlay"
          onClick={() => setShowPreview(false)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(6,13,25,0.93)",
            display: "flex", alignItems: "flex-start", justifyContent: "center",
            padding: "6vh 1rem 2rem",
            zIndex: 9000, overflowY: "auto",
          }}
        >
          <div
            data-testid="doc-preview-modal"
            onClick={e => e.stopPropagation()}
            style={{
              background: "#0B1927",
              borderTop: `3px solid ${coral}`,
              width: "100%", maxWidth: 560,
              flexShrink: 0,
            }}
          >
            {/* Modal header */}
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "flex-start",
              padding: "1.75rem 2rem 1.25rem",
              borderBottom: "1px solid rgba(255,255,255,0.07)",
            }}>
              <div>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.625rem", fontWeight: 700,
                  letterSpacing: "0.18em", textTransform: "uppercase", color: coral, marginBottom: "0.5rem",
                }}>Table of Contents</p>
                <p style={{
                  fontFamily: "'Newsreader', 'Playfair Display', serif", fontWeight: 700,
                  fontSize: "1.05rem", color: "#fff", lineHeight: 1.3,
                }}>{title}</p>
              </div>
              <button
                data-testid="doc-preview-modal-close"
                onClick={() => setShowPreview(false)}
                aria-label="Close preview"
                style={{
                  background: "none", border: "none",
                  color: "rgba(250,248,244,0.75)", fontSize: "1.5rem",
                  cursor: "pointer", padding: "0 0.25rem", lineHeight: 1,
                  marginLeft: "1.5rem", flexShrink: 0,
                  transition: "color 0.15s",
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,255,255,0.80)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
              >×</button>
            </div>

            {/* Modal body — TOC list */}
            <div style={{ padding: "1.5rem 2rem 0.5rem", maxHeight: "52vh", overflowY: "auto" }}>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {whatsInside?.map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                    <span style={{
                      fontFamily: "'Inter', sans-serif", fontSize: "0.625rem",
                      color: gold, marginTop: "0.2rem", flexShrink: 0,
                      border: `1px solid rgba(212,144,10,0.20)`, padding: "0.15rem 0.35rem",
                    }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{
                      fontFamily: "'Inter', sans-serif", fontSize: "0.952rem",
                      color: "rgba(255,255,255,0.85)", lineHeight: 1.65,
                    }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal footer — CTA */}
            <div style={{
              padding: "1.25rem 2rem 1.75rem",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              marginTop: "1.25rem",
              display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem",
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: "1.5rem",
                fontWeight: 700, color: "#fff", letterSpacing: "-0.02em",
              }}>{price}</span>
              <button
                data-testid="doc-preview-modal-buy"
                onClick={() => { setShowPreview(false); handleBuy(); }}
                style={{
                  background: gold, color: "#0b1628",
                  fontFamily: "'Inter', sans-serif", fontWeight: 700,
                  fontSize: "0.857rem", letterSpacing: "0.10em", textTransform: "uppercase",
                  padding: "0.875rem 1.75rem", border: "none", cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#e8a520"; }}
                onMouseLeave={e => { e.currentTarget.style.background = gold; }}
              >
                Get Instant Access →
              </button>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 760px) {
          .packet-hero-grid { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p style={{
      fontFamily: "'Inter', sans-serif", fontSize: "0.714rem", fontWeight: 700,
      letterSpacing: "0.20em", textTransform: "uppercase", color: "#D85A30",
      marginBottom: "1.5rem",
    }}>{children}</p>
  );
}

function Divider() {
  return <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: "3.5rem" }} />;
}

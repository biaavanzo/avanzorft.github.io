'use client'

import React from "react"

export default function Home() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&display=swap"
      />

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: system-ui, sans-serif; background: #fff; color: #111; }
        header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: #fff; border-bottom: 1px solid #eee; padding: 0 32px;
        }
        .header-inner {
          max-width: 900px; margin: 0 auto;
          display: flex; align-items: center; justify-content: center;
          gap: 40px; padding: 14px 0;
        }
        .header-name {
          font-size: 16px; font-weight: 500; color: #111;
          font-family: system-ui; white-space: nowrap; text-decoration: none;
        }
        nav { display: flex; gap: 24px; }
        nav a {
          font-size: 15px; color: #555; text-decoration: none;
          font-family: system-ui; white-space: nowrap; transition: color 0.15s;
        }
        nav a:hover { color: #111; }
        main {
          padding-top: 120px; padding-bottom: 80px;
          padding-left: 24px; padding-right: 24px;
          max-width: 900px; margin: 0 auto;
        }
        .hero { margin-bottom: 48px; display: flex; flex-direction: column; align-items: stretch; }
        .hero-title-center { display: flex; flex-direction: column; align-items: center; }
        .hero-title {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: clamp(64px, 10vw, 104px);
          font-weight: 500; letter-spacing: -0.01em;
          color: #111; margin: 0; line-height: 1;
        }
        .hero-subtitle-row {
          width: 100%; display: flex; justify-content: center; margin-top: 18px;
        }
        .hero-subtitle {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: clamp(11px, 1.4vw, 15px);
          font-weight: 400; letter-spacing: 0.45em;
          color: #555; text-transform: uppercase;
        }
        .hero-collab {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: clamp(11px, 1.2vw, 14px);
          font-weight: 400; letter-spacing: 0.3em;
          color: #999; text-transform: uppercase;
          text-align: center; margin-top: 14px;
        }
        .hero-divider { width: 100%; height: 1px; background: #ddd; margin-top: 24px; }
        .hero-root {
          display: flex; justify-content: flex-start;
          margin-top: 10px; padding-left: 4px;
        }
        .hero-root svg {
          width: 36px; height: 28px; stroke: #bbb; stroke-width: 1.2;
          fill: none; stroke-linecap: round; stroke-linejoin: round;
        }
        .hero-desc {
          margin-top: 48px; color: #444; line-height: 1.85; text-align: center;
          width: 100%; max-width: 580px; margin-left: auto; margin-right: auto; padding: 0 24px;
        }
        .section-divider { width: 100%; height: 1px; background: #eee; margin: 48px 0; }
        .problem-block { margin-bottom: 48px; }
        .problem-block h2 {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: clamp(20px, 2.8vw, 26px);
          font-weight: 500; color: #111; margin-bottom: 16px;
          letter-spacing: -0.01em; line-height: 1.2;
        }
        .problem-block p {
          font-size: 16px; line-height: 1.9; color: #444;
          font-family: system-ui; margin-bottom: 20px;
          text-align: justify; hyphens: auto;
        }
        .investigate-block { margin-top: 40px; }
        .investigate-question {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: clamp(16px, 2vw, 20px);
          font-weight: 400; color: #333; line-height: 1.7;
          margin-top: 14px;
          border-left: 2px solid #ddd; padding-left: 20px;
          font-style: italic;
        }
        .goals-block { margin-top: 40px; padding-top: 32px; border-top: 1px solid #eee; }
        .goals-label {
          font-size: 10px; font-weight: 600; color: #555;
          text-transform: uppercase; letter-spacing: 0.14em;
          font-family: system-ui; margin-bottom: 20px;
        }
        .goals-list { list-style: none; padding: 0; margin: 0; }
        .goals-list li {
          font-size: 15px; color: #444; font-family: system-ui;
          line-height: 1.7; padding: 11px 0;
          border-bottom: 1px solid #eee;
          display: flex; gap: 14px; align-items: flex-start;
        }
        .goals-list li:last-child { border-bottom: none; }
        .goal-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #ccc; flex-shrink: 0; margin-top: 9px;
        }
        sup {
          font-size: 10px; color: #aaa; font-family: system-ui;
          vertical-align: super; line-height: 0; margin-left: 1px;
        }
        .cards-section { margin-bottom: 0; }
        .cards-label {
          font-size: 10px; font-weight: 600; color: #555;
          text-transform: uppercase; letter-spacing: 0.14em;
          font-family: system-ui; margin-bottom: 16px; text-align: center;
        }
        .cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px; align-items: stretch; }
        .card-wrapper {
          text-decoration: none; display: flex; flex-direction: column;
          border: 1px solid #e8e8e8; padding: 22px 20px; background: #fafafa;
          transition: background 0.2s, border-color 0.2s; gap: 8px;
        }
        .card-wrapper:hover { background: #f0f0ee; border-color: #ccc; }
        .card-tag {
          font-size: 10px; font-weight: 600; color: #888;
          font-family: system-ui; letter-spacing: 0.1em;
          text-transform: uppercase; margin-bottom: 4px;
        }
        .card-title {
          font-size: 13px; font-weight: 600; color: #111;
          font-family: system-ui; line-height: 1.3;
          text-transform: uppercase; letter-spacing: 0.08em;
        }
        .card-text { font-size: 14px; line-height: 1.7; color: #555; font-family: system-ui; flex: 1; }
        .card-date { font-size: 12px; color: #aaa; font-family: system-ui; margin-top: auto; padding-top: 12px; }
        .card-date.live { color: #27ae60; font-weight: 500; }
        .card-date.embargo { color: #a07800; }
        .paper-cta-section { margin-top: 48px; }
        .paper-cta-label {
          font-size: 10px; font-weight: 600; color: #555;
          text-transform: uppercase; letter-spacing: 0.14em;
          font-family: system-ui; margin-bottom: 16px; text-align: center;
        }
        .paper-cta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px; }
        .paper-cta-card {
          text-decoration: none; display: flex; flex-direction: column;
          border: 1px solid #e8e8e8; padding: 20px; background: #fafafa;
          transition: background 0.2s, border-color 0.2s; gap: 6px;
          justify-content: space-between;
        }
        .paper-cta-card:hover { background: #f0f0ee; border-color: #ccc; }
        .paper-cta-card.embargoed { border-color: #e8d98a; background: #fdfbee; }
        .paper-cta-card.embargoed:hover { background: #faf6d0; border-color: #c9a800; }
        .paper-cta-title {
          font-size: 14px; font-weight: 600; color: #111;
          font-family: system-ui; line-height: 1.4;
        }
        .paper-cta-doi {
          font-size: 11px; color: #aaa; font-family: system-ui;
          letter-spacing: 0.01em; word-break: break-all;
        }
        .paper-cta-card.embargoed .paper-cta-doi { color: #c9a800; }
        .paper-cta-action {
          font-size: 12px; color: #888; font-family: system-ui;
          letter-spacing: 0.02em; margin-top: 4px;
        }
        .paper-cta-card.embargoed .paper-cta-action { color: #a07800; }
        .implications-block {
          border: 1px solid #eee; background: #fafafa;
          padding: 28px 32px; margin: 48px 0 0;
        }
        .implications-label {
          font-size: 10px; font-weight: 600; color: #555;
          text-transform: uppercase; letter-spacing: 0.14em;
          font-family: system-ui; margin-bottom: 20px;
        }
        .implications-intro {
          font-size: 14px; color: #555; font-family: system-ui;
          line-height: 1.7; margin-bottom: 20px; font-style: italic;
        }
        .implications-list { list-style: none; padding: 0; margin: 0; }
        .implications-list li {
          font-size: 14px; color: #444; font-family: system-ui;
          line-height: 1.7; padding: 12px 0;
          border-bottom: 1px solid #eee;
          display: flex; gap: 12px; align-items: flex-start;
        }
        .implications-list li:last-child { border-bottom: none; }
        .impl-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #ccc; flex-shrink: 0; margin-top: 9px;
        }
        .references-section {
          border-top: 1px solid #eee; padding-top: 24px; margin-top: 48px;
        }
        .references-label {
          font-size: 10px; font-weight: 600; color: #ccc;
          text-transform: uppercase; letter-spacing: 0.14em;
          font-family: system-ui; margin-bottom: 12px;
        }
        .ref-list { list-style: none; padding: 0; margin: 0; }
        .ref-list li {
          font-size: 11px; color: #bbb; font-family: system-ui;
          line-height: 1.7; margin-bottom: 4px; padding-left: 20px;
          text-indent: -20px;
        }
        @media (max-width: 640px) {
          .header-inner { flex-direction: column; gap: 10px; padding: 12px 0; }
          main { padding-top: 100px; }
          .cards { grid-template-columns: 1fr; }
          .paper-cta-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <header>
        <div className="header-inner">
          <a href="/" className="header-name">Root Lab</a>
          <nav>
            <a href="/research-overview">Research Overview</a>
            <a href="/n-of-1">N=1 Study</a>
            <a href="/about-the-author">About the Author</a>
            <a href="/contact">Contact</a>
            <a href="https://www.linkedin.com/in/bianca-avanzo-b1b5231a9" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center" }} aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="3" />
                <line x1="8" y1="11" x2="8" y2="17" />
                <line x1="8" y1="7" x2="8" y2="8" />
                <line x1="12" y1="17" x2="12" y2="11" />
                <path d="M12 14a3 3 0 0 1 6 0v3" />
              </svg>
            </a>
          </nav>
        </div>
      </header>

      <main>

        <section className="hero">
          <div className="hero-title-center">
            <h1 className="hero-title">Root Lab</h1>
            <div className="hero-subtitle-row">
              <span className="hero-subtitle">An Independent Research Program</span>
            </div>
            <p className="hero-collab">A call for integrative collaboration</p>
            <div className="hero-divider" />
            <div className="hero-root">
              <svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg">
                <polyline points="2,26 18,4 34,26" />
                <polyline points="10,26 18,12 26,26" />
              </svg>
            </div>
          </div>
          <p className="hero-desc" style={{ fontSize: 20, fontWeight: 400, color: "#555" }}>
            Investigating how biological regulation, neural dynamics, and self-narrative integrate to sustain a coherent sense of self — and what happens, across scales, when they don&apos;t.
          </p>
        </section>

        <div className="section-divider" />

        <div className="problem-block">

          <h2>The Problem</h2>

          <p>
            More than one billion people are living with a mental health condition,<sup>1</sup> yet the gap between what science understands about the breakdown of mind-body regulation and what clinical tools can actually measure continues to widen. Across anxiety, depression, dissociation, and chronic stress, a common pattern is emerging: fragmentation. Not simply distress, but a loss of coordination between physiological regulation, neural dynamics, and self-narrative.<sup>2,3</sup> This breakdown may begin before symptoms become clinically visible.<sup>4</sup>
          </p>

          <p>
            Current tools remain siloed. Interoceptive accuracy is measured in the lab.<sup>5</sup> HRV is tracked in clinical or consumer health settings.<sup>6</sup> Narrative coherence is studied through phenomenology and psychology.<sup>7</sup> But no system integrates these layers longitudinally, outside the scanner, in the actual flow of a person&apos;s life. At the same time, AI systems are becoming embedded in that life. Most are optimized for speed, personalization, and engagement. But from a predictive processing perspective, engagement is not the same as coherence. In many cases, it may amplify prediction error, attention fragmentation, and narrative instability.<sup>8</sup>
          </p>

          <div className="investigate-block">
            <h2>What this program investigates</h2>
            <p>Root Lab is an independent research program organized around one central question:</p>
            <p className="investigate-question">
              Can cross-level coherence — the alignment between physiological regulation, neural dynamics, and self-representation — be formally measured, tracked over time, and supported through coherence-centered human-AI interaction?
            </p>
          </div>

          <div className="goals-block">
            <div className="goals-label">Current research priorities</div>
            <ul className="goals-list">
              <li>
                <div className="goal-dot" />
                Securing a PhD position with a research group working on interoception, computational psychiatry, or neuroscience-AI — to bring the empirical infrastructure this work requires.
              </li>
              <li>
                <div className="goal-dot" />
                Validating the M-RFT coherence metric through multimodal lab protocols combining HRV, interoceptive accuracy tasks, and neuroimaging.
              </li>
              <li>
                <div className="goal-dot" />
                Longitudinal tracking of coherence disruption in clinical populations — panic disorder, addiction, ADHD, and anxiety — conditions characterized by spatiotemporal misalignment, distorted self-narrative, and ruminative thought patterns.
              </li>
              <li>
                <div className="goal-dot" />
                Expanding the current N=1 ecological study toward a formal clinical validation trial with N=20–40 participants.
              </li>
              <li>
                <div className="goal-dot" />
                Investigating whether coherence in human-AI interaction is measurable and whether AI-mediated epistemic scaffolding produces detectable changes in inner coherence — not just behavioral outcomes.
              </li>
            </ul>
          </div>

        </div>

        <div className="section-divider" />

        <section className="cards-section">
          <div className="cards-label">Explore the framework</div>
          <div className="cards">
            <a href="/framework" className="card-wrapper">
              <div className="card-tag">Framework</div>
              <div className="card-title">Root Frequency Theory</div>
              <p className="card-text">The foundational framework. C0–C4 nested architecture. Experiential continuity as a systemic property.</p>
              <div className="card-date">February 2026 · Published</div>
            </a>
            <a href="/metric" className="card-wrapper">
              <div className="card-tag">Metric</div>
              <div className="card-title">M-RFT Coherence Metric</div>
              <p className="card-text">A formal index of cross-level coordination. Pre-empirical. Designed for lab validation with neuroimaging partners.</p>
              <div className="card-date">2026 · Published</div>
            </a>
            <a href="/root-knowledge" className="card-wrapper">
              <div className="card-tag">Human-AI</div>
              <div className="card-title">Root Knowledge</div>
              <p className="card-text">Human-AI interaction as coherence scaffolding. The integration layer between information systems and lived experience.</p>
              <div className="card-date">May 2026 · Published</div>
            </a>
            <a href="/n-of-1" className="card-wrapper">
              <div className="card-tag">Longitudinal Study</div>
              <div className="card-title">Root Extension — N=1</div>
              <p className="card-text">53 check-ins (321 recorded data points) across 23 active days. Coherence tracked via Apple Watch HRV, interoceptive task, and narrative scoring. Preliminary data complete.</p>
              <div className="card-date">2026 · Published</div>
            </a>
          </div>
        </section>

        <div className="paper-cta-section">
          <div className="paper-cta-label">Read the full papers</div>
          <div className="paper-cta-grid">
            <a href="https://doi.org/10.5281/zenodo.18905376" target="_blank" rel="noopener noreferrer" className="paper-cta-card">
              <div>
                <div className="paper-cta-title">Root Frequency Theory</div>
                <div className="paper-cta-doi">10.5281/zenodo.18905376</div>
              </div>
              <div className="paper-cta-action">Read on Zenodo ↗</div>
            </a>
            <a href="https://doi.org/10.5281/zenodo.20060589" target="_blank" rel="noopener noreferrer" className="paper-cta-card">
              <div>
                <div className="paper-cta-title">Root Knowledge — Embodied Knowledge &amp; Human–AI Coherence</div>
                <div className="paper-cta-doi">10.5281/zenodo.20060589</div>
              </div>
              <div className="paper-cta-action">Read on Zenodo ↗</div>
            </a>
            <a href="https://doi.org/10.5281/zenodo.19423115" target="_blank" rel="noopener noreferrer" className="paper-cta-card">
              <div>
                <div className="paper-cta-title">M-RFT Coherence Metric</div>
                <div className="paper-cta-doi">10.5281/zenodo.19423115</div>
              </div>
              <div className="paper-cta-action">Read on Zenodo ↗</div>
            </a>
            <a href="https://doi.org/10.5281/zenodo.20261109" target="_blank" rel="noopener noreferrer" className="paper-cta-card">
              <div>
                <div className="paper-cta-title">Before Fragmentation — N=1 Longitudinal Study</div>
                <div className="paper-cta-doi">10.5281/zenodo.20261109</div>
              </div>
              <div className="paper-cta-action">Read on Zenodo ↗</div>
            </a>
          </div>
        </div>

        <div className="implications-block">
          <div className="implications-label">Talks</div>
          <ul className="implications-list">
            <li><div className="impl-dot" /><span><strong>Root Frequency Theory: A Multiscale Framework for Measuring Coherence Through Active Inference</strong><br />Active Inference Institute · GuestStream · October 16, 2026 · <a href="https://www.youtube.com/watch?v=d2BFJx7dWTQ" target="_blank" rel="noopener noreferrer" style={{ color: "#111" }}>Watch ↗</a></span></li>
            <li><div className="impl-dot" /><span><strong>Root Frequency Theory: An Integrative Framework for the Continuity of Lived Experience</strong><br />6th Applied Active Inference Symposium · Day 1 · November 12, 2026 · <a href="https://www.youtube.com/watch?v=-v4IaFY9MZI&t=10924s" target="_blank" rel="noopener noreferrer" style={{ color: "#111" }}>Watch (starts 3:02:04) ↗</a> · <a href="https://www.biancaavanzo.com/activeinference.html" target="_blank" rel="noopener noreferrer" style={{ color: "#111" }}>Slides ↗</a></span></li>
          </ul>
        </div>

        <div className="implications-block">
          <div className="implications-label">Timeline</div>
          <ul className="implications-list">
            <li><div className="impl-dot" /><span><strong>Dec 2024</strong> — Structured first-person observation of fragmentation, interoception, and self-continuity begins.</span></li>
            <li><div className="impl-dot" /><span><strong>Feb 2026</strong> — Root Frequency Theory published on Zenodo.</span></li>
            <li><div className="impl-dot" /><span><strong>Apr 2026</strong> — Root Extension built; longitudinal N=1 data collection begins.</span></li>
            <li><div className="impl-dot" /><span><strong>May 2026</strong> — Root Knowledge published on Zenodo.</span></li>
            <li><div className="impl-dot" /><span><strong>Jun 2026</strong> — M-RFT metric and N=1 longitudinal papers made public.</span></li>
            <li><div className="impl-dot" /><span><strong>Oct 2026</strong> — GuestStream at the Active Inference Institute.</span></li>
            <li><div className="impl-dot" /><span><strong>Nov 2026</strong> — Talk at the 6th Applied Active Inference Symposium.</span></li>
            <li><div className="impl-dot" /><span><strong>2027</strong> — Member, Active Inference Institute Scientific Advisory Board.</span></li>
          </ul>
        </div>

        <div className="implications-block">
          <div className="implications-label">Expected Outcomes</div>
          <p className="implications-intro">If coherence can be formally measured, several things become possible:</p>
          <ul className="implications-list">
            <li><div className="impl-dot" />Detecting fragmentation before it becomes a diagnosable condition — intervening in the pre-symptomatic window rather than after clinical threshold.</li>
            <li><div className="impl-dot" />A unified metric that allows comparison across studies currently siloed by modality — interoception, HRV, and narrative coherence measured together for the first time.</li>
            <li><div className="impl-dot" />Testing whether structured epistemic scaffolding — not symptom suppression — can restore cross-level integration longitudinally.</li>
            <li><div className="impl-dot" />Designing AI systems that calibrate their output to the coherence state of the person receiving it, rather than optimizing for engagement.</li>
            <li><div className="impl-dot" />Providing researchers with ecological, longitudinal data on how autonomic flexibility, interoceptive accuracy, and narrative organization co-vary in real life outside the laboratory.</li>
            <li><div className="impl-dot" />Advancing a privacy-preserving architecture for personal health AI — where raw data stays on-device and inference happens locally.</li>
          </ul>
        </div>

        <div className="references-section">
          <div className="references-label">References</div>
          <ol className="ref-list">
            <li>1. GBD 2019 Mental Disorders Collaborators. (2022). Global, regional, and national burden of 12 mental disorders in 204 countries and territories, 1990–2019. <em>The Lancet Psychiatry, 9</em>(2), 137–150.</li>
            <li>2. Northoff, G. (2016). Spatiotemporal psychopathology I: No rest for the brain&apos;s resting state activity in depression? <em>Journal of Affective Disorders, 190,</em> 854–866.</li>
            <li>3. Critchley, H. D., &amp; Garfinkel, S. N. (2017). Interoception and emotion. <em>Current Opinion in Psychology, 17,</em> 7–14.</li>
            <li>4. Seth, A. K., Suzuki, K., &amp; Critchley, H. D. (2012). An interoceptive predictive coding model of conscious presence. <em>Frontiers in Psychology, 2,</em> 395.</li>
            <li>5. Garfinkel, S. N., Seth, A. K., Barrett, A. B., Suzuki, K., &amp; Critchley, H. D. (2015). Knowing your own heart: Distinguishing interoceptive accuracy from interoceptive awareness. <em>Biological Psychology, 104,</em> 65–74.</li>
            <li>6. Thayer, J. F., &amp; Lane, R. D. (2000). A model of neurovisceral integration in emotion regulation and dysregulation. <em>Journal of Affective Disorders, 61</em>(3), 201–216.</li>
            <li>7. Varela, F. J. (1996). Neurophenomenology: A methodological remedy for the hard problem. <em>Journal of Consciousness Studies, 3</em>(4), 330–349.</li>
            <li>8. Avanzo, B. (2026). Root Knowledge: Embodied knowledge as a foundation for coherent human–AI interaction. Zenodo. https://doi.org/10.5281/zenodo.20060589</li>
          </ol>
        </div>

      </main>
    </>
  )
}
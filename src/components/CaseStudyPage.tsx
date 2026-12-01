import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MdArrowBack,
  MdArrowOutward,
  MdCheckCircle,
  MdWarningAmber,
  MdNavigateNext,
  MdNavigateBefore,
} from "react-icons/md";
import { CASE_STUDIES, CaseStudy } from "../data/caseStudies";
import "./styles/CaseStudyPage.css";

const CaseStudyPage = () => {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const currentIndex = CASE_STUDIES.findIndex(
    (c) => c.slug === slug || c.id === slug
  );

  if (currentIndex === -1) {
    return (
      <div className="case-not-found">
        <div className="not-found-box">
          <h2>Architecture Spec Not Found</h2>
          <p>The requested system case study does not exist or has been archived.</p>
          <Link to="/work" className="case-back-btn">
            <MdArrowBack /> View All Production Systems
          </Link>
        </div>
      </div>
    );
  }

  const study: CaseStudy = CASE_STUDIES[currentIndex];
  const prevStudy =
    currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : CASE_STUDIES[CASE_STUDIES.length - 1];
  const nextStudy =
    currentIndex < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIndex + 1] : CASE_STUDIES[0];

  return (
    <div className="case-detail-container">
      {/* Sticky Spec Navigation */}
      <nav className="case-top-nav">
        <Link to="/work" className="nav-back-link">
          <MdArrowBack />
          <span>All Case Studies</span>
        </Link>

        <div className="nav-spec-badge">
          <span className="spec-indicator"></span>
          SPEC {study.number} / 06 · {study.badge}
        </div>

        <div className="nav-action-links">
          {study.liveLink && (
            <a
              href={study.liveLink}
              target="_blank"
              rel="noreferrer"
              className="spec-live-pill"
            >
              Live System <MdArrowOutward />
            </a>
          )}
          {study.githubLink && (
            <a
              href={study.githubLink}
              target="_blank"
              rel="noreferrer"
              className="spec-github-pill"
            >
              GitHub <MdArrowOutward />
            </a>
          )}
          <Link to="/contact" className="spec-contact-pill">
            Let&apos;s Talk
          </Link>
        </div>
      </nav>

      {/* Hero Header Section */}
      <header className="case-hero">
        <div className="case-hero-inner">
          <div className="case-number-watermark">{study.number}</div>
          <div className="case-hero-meta">
            <span className="case-hero-badge">{study.badge}</span>
            <span className="case-hero-role">Role: {study.role}</span>
          </div>

          <h1 className="case-hero-title">{study.title}</h1>
          <p className="case-hero-subtitle">{study.subtitle}</p>

          {/* Architectural Axiom Banner */}
          <div className="case-truth-banner">
            <div className="truth-accent-bar"></div>
            <div className="truth-content">
              <span className="truth-title">CORE ARCHITECTURAL AXIOM</span>
              <p className="truth-quote">&ldquo;{study.oneLiner}&rdquo;</p>
            </div>
          </div>

          {/* Project Spec Matrix */}
          <div className="case-specs-matrix">
            <div className="spec-matrix-cell">
              <span className="matrix-label">DOMAIN / CLIENT</span>
              <span className="matrix-value">{study.clientType}</span>
            </div>
            <div className="spec-matrix-cell">
              <span className="matrix-label">TIMELINE</span>
              <span className="matrix-value">{study.timeline}</span>
            </div>
            <div className="spec-matrix-cell">
              <span className="matrix-label">CORE DELIVERABLES</span>
              <div className="matrix-deliverables">
                {study.deliverables.slice(0, 2).map((d, i) => (
                  <span key={i} className="deliv-tag">
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <div className="spec-matrix-cell">
              <span className="matrix-label">STATUS</span>
              <span className="matrix-value status-live">
                <span className="status-dot"></span> In Production
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Immersive Desktop + Mobile Showcase (devkiln.in/work/dr-amjad style) */}
      <section className="case-shots-showcase-section">
        <div className="case-shots-wrapper">
          <figure className="projShots">
            {/* Desktop Browser Window Mockup */}
            <div className="browser">
              <div className="bbar" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <span className="burl">https://{study.slug}.internal</span>
              </div>
              <img
                src={study.desktopImage}
                alt={study.altDesktop}
                loading="eager"
                className="browser-screen-img"
              />
            </div>

            {/* Overlapping Mobile Smartphone Mockup */}
            <div className="phone">
              <div className="phone-bezel">
                <div className="phone-speaker"></div>
                <img
                  src={study.mobileImage}
                  alt={study.altMobile}
                  loading="lazy"
                  className="phone-screen-img"
                />
              </div>
            </div>
          </figure>
          <div className="shots-caption">
            <span>Desktop Platform &amp; Mobile Responsive Viewport</span>
          </div>
        </div>
      </section>

      {/* Main Narrative Body */}
      <main className="case-body-content">
        {/* SECTION 1: THE BRIEF */}
        <section className="case-narrative-section">
          <div className="section-label-col">
            <span className="section-step-num">01</span>
            <h2 className="section-heading">The Brief</h2>
          </div>
          <div className="section-content-col">
            <p className="brief-lead-text">{study.brief.summary}</p>
            <p className="brief-body-text">{study.brief.context}</p>

            <div className="brief-goals-card">
              <h3 className="goals-heading">Core Engineering Objectives</h3>
              <ul className="goals-list">
                {study.brief.goals.map((goal, idx) => (
                  <li key={idx} className="goal-item">
                    <MdCheckCircle className="goal-icon" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: WHAT WAS ACTUALLY HARD */}
        <section className="case-narrative-section hard-parts-bg">
          <div className="section-label-col">
            <span className="section-step-num">02</span>
            <h2 className="section-heading">What was actually hard</h2>
          </div>
          <div className="section-content-col">
            <div className="hard-parts-lead-box">
              <div className="hard-icon-wrap">
                <MdWarningAmber className="warning-icon" />
              </div>
              <div>
                <h3 className="hard-title">{study.hardParts.title}</h3>
                <p className="hard-desc">{study.hardParts.description}</p>
              </div>
            </div>

            <div className="bottlenecks-grid">
              {study.hardParts.bottlenecks.map((item, idx) => (
                <div key={idx} className="bottleneck-card">
                  <span className="bottleneck-num">0{idx + 1}</span>
                  <p className="bottleneck-text">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: WHAT WE DECIDED (ARCHITECTURAL DECISIONS) */}
        <section className="case-narrative-section">
          <div className="section-label-col">
            <span className="section-step-num">03</span>
            <h2 className="section-heading">What we decided</h2>
          </div>
          <div className="section-content-col">
            <div className="decisions-stack">
              {study.decisions.map((decision, idx) => (
                <div key={idx} className="decision-block">
                  <div className="decision-header">
                    <span className="decision-index">DECISION 0{idx + 1}</span>
                    <h3 className="decision-title">{decision.title}</h3>
                  </div>
                  <p className="decision-detail">{decision.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: SYSTEM TOPOLOGY & PIPELINE */}
        <section className="case-narrative-section topology-bg">
          <div className="section-label-col">
            <span className="section-step-num">04</span>
            <h2 className="section-heading">How it fits together</h2>
          </div>
          <div className="section-content-col">
            <p className="topology-lead">{study.architecture.overview}</p>

            <div className="pipeline-stepper">
              {study.architecture.stages.map((stage, idx) => (
                <div key={idx} className="pipeline-step-node">
                  <div className="step-node-spine">
                    <div className="step-circle">{stage.step}</div>
                    {idx < study.architecture.stages.length - 1 && (
                      <div className="step-connector-line"></div>
                    )}
                  </div>
                  <div className="step-node-body">
                    <h4 className="stage-name">{stage.name}</h4>
                    <p className="stage-desc">{stage.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHERE IT LANDED (PRODUCTION METRICS) */}
        <section className="case-narrative-section">
          <div className="section-label-col">
            <span className="section-step-num">05</span>
            <h2 className="section-heading">Where it landed</h2>
          </div>
          <div className="section-content-col">
            <div className="kpi-metrics-grid">
              {study.metrics.map((metric, idx) => (
                <div key={idx} className="kpi-card">
                  <span className="kpi-value">{metric.value}</span>
                  <span className="kpi-label">{metric.label}</span>
                  <p className="kpi-detail">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: COMPLETE TECH STACK */}
        <section className="case-narrative-section">
          <div className="section-label-col">
            <span className="section-step-num">06</span>
            <h2 className="section-heading">Tech Stack & Infra</h2>
          </div>
          <div className="section-content-col">
            <div className="tech-breakdown-grid">
              <div className="tech-group-card">
                <span className="group-label">FRONTEND LAYER</span>
                <div className="group-tags">
                  {study.techStack.frontend.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="tech-group-card">
                <span className="group-label">BACKEND & APIS</span>
                <div className="group-tags">
                  {study.techStack.backend.map((t) => (
                    <span key={t} className="tech-tag accent">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {study.techStack.aiMl && (
                <div className="tech-group-card">
                  <span className="group-label">AI & VECTOR ENGINE</span>
                  <div className="group-tags">
                    {study.techStack.aiMl.map((t) => (
                      <span key={t} className="tech-tag ai">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="tech-group-card">
                <span className="group-label">DATA & STATE STORAGE</span>
                <div className="group-tags">
                  {study.techStack.database.map((t) => (
                    <span key={t} className="tech-tag muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="tech-group-card">
                <span className="group-label">DEVOPS & DEPLOYMENT</span>
                <div className="group-tags">
                  {study.techStack.devops.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Case Navigator Bottom Bar */}
      <footer className="case-bottom-nav">
        <div className="case-nav-pair">
          <Link to={`/work/${prevStudy.slug}`} className="nav-pair-btn prev">
            <MdNavigateBefore className="nav-arrow-icon" />
            <div>
              <span className="pair-sub">PREVIOUS SYSTEM</span>
              <span className="pair-title">{prevStudy.title}</span>
            </div>
          </Link>

          <Link to={`/work/${nextStudy.slug}`} className="nav-pair-btn next">
            <div>
              <span className="pair-sub">NEXT SYSTEM</span>
              <span className="pair-title">{nextStudy.title}</span>
            </div>
            <MdNavigateNext className="nav-arrow-icon" />
          </Link>
        </div>

        {/* Bottom CTA */}
        <div className="case-contact-cta">
          <div className="contact-cta-left">
            <span className="cta-kicker">NEED ARCHITECTURE LIKE THIS?</span>
            <h3 className="cta-title">
              Ready to engineer your next AI agent, real-time platform, or scalable web application?
            </h3>
          </div>
          <div className="contact-cta-right">
            <Link to="/contact" className="cta-action-btn">
              Discuss Your Project <MdArrowOutward />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CaseStudyPage;

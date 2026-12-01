import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MdArrowOutward,
  MdArrowBack,
  MdSmartToy,
  MdSensors,
  MdPayments,
  MdHub,
  MdLayers,
} from "react-icons/md";
import { CASE_STUDIES, CaseStudy } from "../data/caseStudies";
import "./styles/WorkPage.css";

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredStudies =
    activeFilter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeFilter);

  const filterTabs = [
    { id: "all", label: "All Systems", count: CASE_STUDIES.length },
    { id: "ai", label: "AI & Agents", count: CASE_STUDIES.filter((c) => c.category === "ai").length },
    { id: "realtime", label: "Real-Time & Sockets", count: CASE_STUDIES.filter((c) => c.category === "realtime").length },
    { id: "fintech", label: "FinTech & Ledgers", count: CASE_STUDIES.filter((c) => c.category === "fintech").length },
    { id: "distributed", label: "APIs & Gateways", count: CASE_STUDIES.filter((c) => c.category === "distributed").length },
    { id: "web", label: "Full-Stack Web", count: CASE_STUDIES.filter((c) => c.category === "web").length },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "ai":
        return <MdSmartToy />;
      case "realtime":
        return <MdSensors />;
      case "fintech":
        return <MdPayments />;
      case "distributed":
        return <MdHub />;
      default:
        return <MdLayers />;
    }
  };

  return (
    <div className="work-page-container">
      {/* Editorial Navigation */}
      <header className="work-header">
        <Link to="/" className="work-logo">
          Naveen Reddy
        </Link>
        <a
          href="mailto:naveenreddy67045@gmail.com"
          className="work-header-email"
        >
          naveenreddy67045@gmail.com
        </a>
        <nav className="work-nav-links">
          <Link to="/#about" className="work-nav-link">
            ABOUT
          </Link>
          <Link to="/#techstack" className="work-nav-link">
            SKILLS
          </Link>
          <Link to="/work" className="work-nav-link active">
            WORK
          </Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="work-nav-link resume-pill"
          >
            RESUME <MdArrowOutward />
          </a>
          <Link to="/contact" className="work-contact-btn">
            CONTACT
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="work-hero-section">
        <div className="work-hero-inner">
          <div className="work-hero-badge">
            <span className="pulse-dot"></span>
            PRODUCTION REPOSITORY · 2024–2026
          </div>
          <h1 className="work-hero-title">
            SIX SYSTEMS.<br />
            <span className="accent-text">REAL PRODUCTION.</span>
          </h1>
          <p className="work-hero-subtitle">
            Autonomous AI agent pipelines, high-concurrency WebSocket clusters,
            FinTech double-entry settlement engines, and production web applications
            engineered from scratch with resilient code and strict constraints.
          </p>

          {/* Filter Bar */}
          <div className="work-filter-bar">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`work-filter-tab ${activeFilter === tab.id ? "active" : ""}`}
              >
                {tab.label}
                <span className="tab-count">{tab.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sequential One-by-One Project List (Devkiln Style) */}
      <section className="work-cases-list-section">
        <div className="work-cases-list-inner">
          {filteredStudies.map((item: CaseStudy) => (
            <article key={item.id} className="case hasShot">
              {/* Project Body Info */}
              <div className="caseBody">
                <span className="caseLabel">
                  <span className="case-category-icon">
                    {getCategoryIcon(item.category)}
                  </span>
                  {item.number} &middot; {item.badge}
                </span>

                <h2 className="caseTitle">
                  <Link to={`/work/${item.slug}`}>{item.title}</Link>
                </h2>

                <p className="caseDesc">{item.oneLiner}</p>

                {/* Tech Kit Pills */}
                <div className="caseKit">
                  {item.techStack.frontend.map((t) => (
                    <i key={t}>{t}</i>
                  ))}
                  {item.techStack.backend.map((t) => (
                    <i key={t} className="accent">{t}</i>
                  ))}
                  {item.techStack.aiMl?.map((t) => (
                    <i key={t} className="ai">{t}</i>
                  ))}
                  {item.techStack.database.map((t) => (
                    <i key={t}>{t}</i>
                  ))}
                </div>

                {/* Direct Action Link */}
                <Link to={`/work/${item.slug}`} className="caseMore">
                  <span>More on {item.title}</span>
                  <span className="caseMoreArrow">&rarr;</span>
                </Link>
              </div>

              {/* Realistic Desktop Browser Mockup Shot */}
              <Link
                to={`/work/${item.slug}`}
                className="caseShot"
                aria-label={`${item.title} — inspect architecture and case study`}
              >
                <div className="browser">
                  <div className="bbar" aria-hidden="true">
                    <i></i>
                    <i></i>
                    <i></i>
                    <span className="burl">https://{item.slug}.internal</span>
                  </div>
                  <img
                    src={item.desktopImage}
                    alt={item.altDesktop}
                    loading="lazy"
                    className="caseShotImg"
                  />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="work-cta-section">
        <div className="work-cta-inner">
          <span className="cta-kicker">WANT A SYSTEM BUILT LIKE THIS?</span>
          <h2 className="cta-heading">
            Have a complex architecture, AI pipeline, or scalable web application to build?
          </h2>
          <p className="cta-subtext">
            Let&apos;s discuss technical trade-offs, system throughput, and execution timelines.
          </p>
          <div className="cta-action-group">
            <Link to="/contact" className="cta-primary-btn">
              Start an Engineering Conversation <MdArrowOutward />
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="cta-secondary-btn"
            >
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="work-footer">
        <div className="work-footer-inner">
          <Link to="/" className="footer-back-link">
            <MdArrowBack /> Back to Main Portfolio
          </Link>
          <div className="footer-credits">
            © {new Date().getFullYear()} Kommidi Naveen Reddy · Full Stack & AI Engineer
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WorkPage;

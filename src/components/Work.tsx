import { Link } from "react-router-dom";
import {
  MdArrowOutward,
  MdHub,
  MdAutoGraph,
} from "react-icons/md";
import { CASE_STUDIES } from "../data/caseStudies";
import "./styles/Work.css";

const Work = () => {
  return (
    <section className="work-section" id="work">
      <div className="work-container">
        {/* Header Block */}
        <div className="work-header-block">
          <div className="work-header-top-row">
            <span className="work-kicker">03 · PRODUCTION REPOSITORY</span>
            <Link to="/work" className="work-explore-repo-link">
              View All 6 Architectural Specs on /work <MdArrowOutward />
            </Link>
          </div>
          <h2 className="work-display-title">
            SIX SYSTEMS. <span className="work-accent">REAL PRODUCTION.</span>
          </h2>
          <p className="work-sublede">
            Every system below was built for real production demands. Click any system below to inspect
            the full architecture, what was actually hard, and the engineering decisions.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="work-cases-grid">
          {CASE_STUDIES.map((project) => (
            <div key={project.id} className="work-case-card">
              <div className="work-case-top">
                <span className="work-case-num">{project.number}</span>
                <span className="work-case-badge">{project.badge}</span>
              </div>

              <h3 className="work-case-title">
                <Link to={`/work/${project.slug}`}>{project.title}</Link>
              </h3>
              <h4 className="work-case-subtitle">{project.subtitle}</h4>

              <p className="work-case-truth">
                &ldquo;{project.oneLiner}&rdquo;
              </p>

              {/* Architecture Pipeline Minimap */}
              <div className="work-pipeline-minimap">
                <span className="minimap-label">
                  <MdHub /> ARCHITECTURE FLOW:
                </span>
                <div className="minimap-nodes">
                  {project.architecture.stages.slice(0, 4).map((stage, i) => (
                    <span key={stage.name} className="minimap-node">
                      {stage.name}
                      {i < 3 && <span className="arrow">&rarr;</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="work-tools-row">
                {project.techStack.frontend.slice(0, 2).map((t) => (
                  <span key={t} className="work-tool-tag">
                    {t}
                  </span>
                ))}
                {project.techStack.backend.slice(0, 2).map((t) => (
                  <span key={t} className="work-tool-tag accent">
                    {t}
                  </span>
                ))}
                {project.techStack.aiMl?.slice(0, 2).map((t) => (
                  <span key={t} className="work-tool-tag ai">
                    {t}
                  </span>
                ))}
                {project.techStack.database.slice(0, 2).map((t) => (
                  <span key={t} className="work-tool-tag">
                    {t}
                  </span>
                ))}
              </div>

              {/* Card Footer Actions */}
              <div className="work-case-actions">
                <Link
                  to={`/work/${project.slug}`}
                  className="work-inspect-btn"
                >
                  <MdAutoGraph /> Inspect Architecture &amp; Case Study &rarr;
                </Link>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="work-live-btn"
                  >
                    Live Site <MdArrowOutward />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="work-bottom-catalog-cta">
          <Link to="/work" className="work-all-specs-btn">
            Explore All 6 Systems &amp; Engineering Case Studies &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Work;

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MdArrowBack, MdArrowOutward } from "react-icons/md";
import Contact from "./Contact";
import Cursor from "./Cursor";
import "./styles/ContactPage.css";

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page-wrapper">
      <Cursor />
      
      {/* Top Navigation Bar */}
      <header className="contact-page-header">
        <Link to="/" className="contact-brand-title">
          Naveen Reddy
        </Link>

        <nav className="contact-page-nav">
          <Link to="/" className="contact-nav-link">
            HOME
          </Link>
          <Link to="/#about" className="contact-nav-link">
            ABOUT
          </Link>
          <Link to="/#techstack" className="contact-nav-link">
            SKILLS
          </Link>
          <Link to="/work" className="contact-nav-link">
            WORK
          </Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="contact-nav-link resume-pill"
          >
            RESUME <MdArrowOutward />
          </a>
          <Link to="/" className="contact-back-btn">
            <MdArrowBack /> Back to Portfolio
          </Link>
        </nav>
      </header>

      {/* Main Contact Content */}
      <main className="contact-page-main">
        <Contact />
      </main>
    </div>
  );
};

export default ContactPage;

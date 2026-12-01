import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdEmail, MdArrowOutward, MdArrowForward } from "react-icons/md";
import "./styles/ContactCTA.css";

const ContactCTA = () => {
  const [liveTime, setLiveTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const istDate = new Date(utcMs + 330 * 60000);
      const hours = String(istDate.getHours()).padStart(2, "0");
      const minutes = String(istDate.getMinutes()).padStart(2, "0");
      setLiveTime(`${hours}:${minutes}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="contact-cta-section" id="contact">
      <div className="contact-cta-container">
        <div className="cta-head">
          <span className="cta-num">C</span>
          <span className="cta-label">One message, one working day</span>
        </div>

        <h2 className="cta-title">
          Send us the <span className="cta-wonk">messy</span> one.
        </h2>

        <p className="cta-lede">
          The project someone else quoted a year for. We reply within a working day &mdash;
          and if somebody else is a better fit, we will say so straight away.
        </p>

        <div className="cta-actions">
          <Link to="/contact" className="cta-main-btn">
            LET&apos;S TALK <MdArrowForward />
          </Link>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="cta-secondary-btn">
            VIEW RESUME <MdArrowOutward />
          </a>
        </div>

        <div className="cta-footer-bar">
          <div className="cta-socials">
            <a
              href="https://github.com/naveenreddy018"
              target="_blank"
              rel="noreferrer"
              className="cta-pill"
            >
              <FaGithub /> GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/kommidinaveen"
              target="_blank"
              rel="noreferrer"
              className="cta-pill"
            >
              <FaLinkedinIn /> LinkedIn <MdArrowOutward />
            </a>
            <a href="mailto:naveenreddy67045@gmail.com" className="cta-pill">
              <MdEmail /> Email Me <MdArrowOutward />
            </a>
          </div>

          <div className="cta-cols">
            <span>
              Hyderabad &middot; UTC+5:30 &middot; <b>{liveTime || "12:00"}</b>
            </span>
            <span>Kommidi Naveen Reddy</span>
            <span>&copy; {new Date().getFullYear()} All Rights Reserved</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;

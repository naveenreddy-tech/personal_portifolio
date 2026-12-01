import React, { useState, useEffect, useRef } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdEmail, MdArrowOutward } from "react-icons/md";
import "./styles/Contact.css";

const NEED_OPTIONS = [
  "a website for my business",
  "internal software or an ERP",
  "automation or an AI pipeline",
  "a white-label build for my agency",
  "something harder to describe",
];

const Contact = () => {
  const [name, setName] = useState("");
  const [kind, setKind] = useState("a website for my business");
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [isOpen, setIsOpen] = useState(false);
  const [cuedIndex, setCuedIndex] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formNote, setFormNote] = useState("Goes straight to our inbox.");
  const [badFields, setBadFields] = useState<{ [key: string]: boolean }>({});
  const [isNope, setIsNope] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [sentOk, setSentOk] = useState(false);

  const [liveTime, setLiveTime] = useState("");

  const selRef = useRef<HTMLDivElement>(null);
  const selBtnRef = useRef<HTMLButtonElement>(null);

  // Live clock (IST / UTC+5:30)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      // UTC + 330 minutes = UTC+5:30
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

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (selRef.current && !selRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, []);

  // Dropdown keyboard navigation
  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      selBtnRef.current?.focus();
      return;
    }
    if (!isOpen && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) {
      e.preventDefault();
      setIsOpen(true);
      const currentIdx = NEED_OPTIONS.indexOf(kind);
      setCuedIndex(currentIdx >= 0 ? currentIdx : 0);
      return;
    }
    if (isOpen) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setCuedIndex((prev) => (prev + 1) % NEED_OPTIONS.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setCuedIndex((prev) => (prev - 1 + NEED_OPTIONS.length) % NEED_OPTIONS.length);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setKind(NEED_OPTIONS[cuedIndex]);
        setIsOpen(false);
        selBtnRef.current?.focus();
      }
    }
  };

  const handleSelect = (option: string) => {
    setKind(option);
    setIsOpen(false);
    selBtnRef.current?.focus();
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (botcheck) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = msg.trim();

    const isNameValid = trimmedName.length > 1;
    const isEmailValid = emailRegex.test(trimmedEmail);
    const isMsgValid = trimmedMsg.length > 4;

    const bads = {
      name: !isNameValid,
      email: !isEmailValid,
      msg: !isMsgValid,
    };
    setBadFields(bads);

    if (!isNameValid || !isEmailValid || !isMsgValid) {
      setFormNote("Need your name, an email we can reply to, and a sentence about the messy part.");
      setIsNope(true);
      setTimeout(() => setIsNope(false), 500);
      return;
    }

    const fallbackMailto = (successMode: boolean) => {
      const subject = encodeURIComponent(`${kind} — ${trimmedName}`);
      const body = encodeURIComponent(`${trimmedMsg}\n\n— ${trimmedName}\n${trimmedEmail}`);
      window.location.href = `mailto:naveenreddy67045@gmail.com?subject=${subject}&body=${body}`;
      
      setIsSubmitting(false);
      setSentOk(successMode);
      setIsLeaving(true);
      setTimeout(() => {
        setIsSent(true);
      }, 380);
    };

    setIsSubmitting(true);
    setFormNote("Sending…");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "8b74c016-62a8-4232-a929-1aca089e1b52",
          subject: `New enquiry — ${kind} — ${trimmedName}`,
          from_name: "devkiln portfolio",
          name: trimmedName,
          email: trimmedEmail,
          need: kind,
          message: trimmedMsg,
          page: window.location.pathname,
          botcheck: false,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to submit");
      }

      setFormNote("Sent.");
      setSentOk(true);
      setIsLeaving(true);
      setTimeout(() => {
        setIsSent(true);
      }, 380);
    } catch {
      setFormNote("Our form service did not answer, so your mail app is opening instead.");
      fallbackMailto(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="in phead">
        <div className="head">
          <span className="num">C</span>
          <span className="label">One message, one working day</span>
        </div>

        <h1 className="display d2 title">
          Send us the <span className="wonk fill">messy</span> one.
        </h1>

        <p className="lede">
          The project someone else quoted a year for. We reply within a working day &mdash;
          and if somebody else is a better fit, we will say so straight away.
        </p>

        <div className="contact">
          {!isSent ? (
            <form
              className={`mad ${isLeaving ? "leaving" : ""}`}
              id="form"
              noValidate
              onSubmit={handleSubmit}
            >
              <input
                type="checkbox"
                name="botcheck"
                className="vh"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />

              {/* Line 1: Name */}
              <div className="madline">
                Hi &mdash; I&rsquo;m
                <label className="vh" htmlFor="f-name">
                  Your name
                </label>
                <input
                  id="f-name"
                  name="name"
                  size={11}
                  placeholder="your name"
                  required
                  autoComplete="name"
                  className={badFields.name ? "bad" : ""}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (badFields.name) setBadFields((p) => ({ ...p, name: false }));
                  }}
                />
                , and
              </div>

              {/* Line 2: What you need (custom select dropdown) */}
              <div className="madline">
                I need
                <span className="vh" id="f-kind-label">
                  What you need
                </span>
                <div
                  className={`sel ${isOpen ? "open" : ""}`}
                  id="sel"
                  ref={selRef}
                  onKeyDown={handleDropdownKeyDown}
                >
                  <button
                    type="button"
                    className="selBtn"
                    id="selBtn"
                    ref={selBtnRef}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    aria-labelledby="f-kind-label selVal"
                    onClick={() => {
                      setIsOpen(!isOpen);
                      const currentIdx = NEED_OPTIONS.indexOf(kind);
                      setCuedIndex(currentIdx >= 0 ? currentIdx : 0);
                    }}
                  >
                    <span id="selVal">{kind}</span>
                    <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
                      <path d="M1 1.5 6 6.5 11 1.5" />
                    </svg>
                  </button>

                  <ul
                    className="selList"
                    id="selList"
                    role="listbox"
                    aria-labelledby="f-kind-label"
                    hidden={!isOpen}
                  >
                    {NEED_OPTIONS.map((opt, idx) => (
                      <li
                        key={opt}
                        role="option"
                        tabIndex={-1}
                        aria-selected={opt === kind}
                        className={cuedIndex === idx ? "cued" : ""}
                        onClick={() => handleSelect(opt)}
                        onPointerEnter={() => setCuedIndex(idx)}
                      >
                        {opt}
                      </li>
                    ))}
                  </ul>
                  <input type="hidden" name="kind" id="selInput" value={kind} />
                </div>
              </div>

              {/* Line 3: The messy part (textarea) */}
              <div className="madline">
                The messy part is
                <label className="vh" htmlFor="f-msg">
                  The messy part
                </label>
                <textarea
                  id="f-msg"
                  name="msg"
                  rows={2}
                  placeholder="one or two lines is plenty"
                  required
                  className={badFields.msg ? "bad" : ""}
                  value={msg}
                  onChange={(e) => {
                    setMsg(e.target.value);
                    if (badFields.msg) setBadFields((p) => ({ ...p, msg: false }));
                  }}
                />
              </div>

              {/* Line 4: Email */}
              <div className="madline">
                Reach me at
                <label className="vh" htmlFor="f-email">
                  Email
                </label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  size={15}
                  placeholder="you@company.com"
                  required
                  autoComplete="email"
                  className={badFields.email ? "bad" : ""}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (badFields.email) setBadFields((p) => ({ ...p, email: false }));
                  }}
                />
                .
              </div>

              {/* Submit button */}
              <button
                className={`mag ${isSubmitting ? "busy" : ""} ${isNope ? "nope" : ""}`}
                id="mag"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending…" : "Send it"}
              </button>

              <p className="formNote label" id="formNote" aria-live="polite">
                {formNote}
              </p>
            </form>
          ) : (
            <div className="sent" id="sent" aria-live="polite">
              <svg className="sentTick" viewBox="0 0 52 52" width="52" height="52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-16" />
              </svg>
              <h2 className="display d3">On its way.</h2>
              {sentOk ? (
                <p id="sentOk">
                  It is in our inbox now. One of us replies within one working day, usually sooner.
                </p>
              ) : (
                <p id="sentMail">
                  Your mail app should have opened with everything filled in. If it did not, write to{" "}
                  <a href="mailto:naveenreddy67045@gmail.com">naveenreddy67045@gmail.com</a> and we will
                  pick it up from there.
                </p>
              )}
            </div>
          )}

          {/* Right sidebar */}
          <aside className="reply">
            <div className="faces">
              <img
                src="/images/profile1.jpg"
                width="160"
                height="160"
                alt="Naveen Reddy"
                className="face-img-1"
                loading="lazy"
              />
              <img
                src="/images/profile2.jpg"
                width="160"
                height="160"
                alt="Naveen Reddy"
                className="face-img-2"
                loading="lazy"
              />
            </div>
            <p>
              <b>I answer</b> &mdash; the same person who will write the code, usually the
              same working day and always within one.
            </p>
            <ol className="steps">
              <li>
                <b>You send it.</b> Two lines is plenty.
              </li>
              <li>
                <b>We answer straight.</b> Whether it is for us, and what we would do first.
              </li>
              <li>
                <b>Twenty minutes on a call</b>, if it helps. No deck.
              </li>
              <li>
                <b>A fixed number</b>, agreed before anyone starts.
              </li>
            </ol>
          </aside>
        </div>

        {/* Footer info bar */}
        <div className="devkiln-footer-bar">
          <div className="devkiln-socials">
            <a
              href="https://github.com/naveenreddy018"
              target="_blank"
              rel="noreferrer"
              className="devkiln-pill-link"
            >
              <FaGithub /> GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/kommidinaveen"
              target="_blank"
              rel="noreferrer"
              className="devkiln-pill-link"
            >
              <FaLinkedinIn /> LinkedIn <MdArrowOutward />
            </a>
            <a href="mailto:naveenreddy67045@gmail.com" className="devkiln-pill-link">
              <MdEmail /> Email Me <MdArrowOutward />
            </a>
          </div>

          <div className="cols">
            <span>
              Hyderabad &middot; UTC+5:30 &middot; <b id="clk">{liveTime || "12:00"}</b>
            </span>
            <span>Kommidi Naveen Reddy</span>
            <span>&copy; {new Date().getFullYear()} All Rights Reserved</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

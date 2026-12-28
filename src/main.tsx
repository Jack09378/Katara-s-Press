import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import useEmblaCarousel from "embla-carousel-react";
import { profile, projects, services } from "./content";
import { useMotion } from "./motion";
import "@fontsource/unifrakturmaguntia/latin-400.css";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/bodoni-moda/latin-900.css";
import "@fontsource/anton/latin-400.css";
import "lenis/dist/lenis.css";
import "./style.css";

type Project = (typeof projects)[number];
const art = (id: number) => import.meta.env.BASE_URL + "art" + id + ".webp";
const email = import.meta.env.VITE_CONTACT_EMAIL;
function Banner({ word }: { word: string }) {
  return (
    <svg className="banner" viewBox="0 0 400 84" role="img" aria-label={word}>
      <text x="4" y="77" textLength="386" lengthAdjust="spacingAndGlyphs">
        {word}
      </text>
    </svg>
  );
}
function Feature({
  open,
  reduced,
}: {
  reduced: boolean;
  open: (p: Project) => void;
}) {
  const [ref, api] = useEmblaCarousel({
    loop: true,
    duration: reduced ? 0 : 24,
    watchDrag: !reduced,
  });
  return (
    <section className="features" aria-label="Featured projects">
      <div ref={ref} className="viewport">
        <div className="track">
          {[0, 2].map((i) => (
            <div className="pair" key={i}>
              {projects.slice(i, i + 2).map((p) => (
                <button className="story" key={p.name} onClick={() => open(p)}>
                  <span className="frame">
                    <img draggable="false" src={art(p.art)} alt="" />
                  </span>
                  <span className="label">
                    {p.name} <small>Concept</small>
                    <span>↗</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="index">
        <span className="spark">✳</span>
        <a href="#work">Selected Work</a>
        <i>
          Four concepts for
          <br /> the web.
        </i>
        <div className="arrows">
          <button
            aria-label="Previous pair"
            onClick={() => api?.scrollPrev(reduced)}
          >
            ⟵
          </button>
          <span>{reduced ? "Browse projects" : "Drag sideways"}</span>
          <button
            aria-label="Next pair"
            onClick={() => api?.scrollNext(reduced)}
          >
            ⟶
          </button>
        </div>
      </div>
    </section>
  );
}
function App() {
  const { toggleMotion, reduced, landed } = useMotion();
  const nav = useRef<HTMLDialogElement>(null);
  const reader = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(projects[0]);

  const [paused, pause] = useState(false);
  function open(p: Project) {
    setCurrent(p);
    if (!reader.current?.open) reader.current?.showModal();
    reader.current?.scrollTo(0, 0);
  }
  return (
    <>
      <button
        className="motion-switch"
        role="switch"
        data-landed={landed}
        aria-label="Motion"
        aria-checked={!reduced}
        title={reduced ? "Turn motion on" : "Turn motion off"}
        onClick={toggleMotion}
      >
        <span>Motion</span>
        <b aria-hidden="true" />
        <span aria-hidden="true">{reduced ? "Off" : "On"}</span>
      </button>
      <div className="sheet" id="home">
        <header>
          <span className="location">
            <b />
            Ahmedabad, IN
          </span>
          <a href="#home" className="logo">
            The Katara Press
          </a>
          <button
            className="menu"
            aria-label="Open menu"
            onClick={() => nav.current?.showModal()}
          >
            <span />
            <span />
          </button>
        </header>
        <main>
          <Feature open={open} reduced={reduced} />
          <h1>
            <Banner word="KATARA" />
          </h1>
          <section className="spread" id="about">
            <article className="bio">
              <h2>
                Independent
                <br />
                <em>Developer</em>
              </h2>
              <img
                src={art(2) + "?portrait=arun"}
                alt="Engraved portrait of Arun Katara against a vermilion sun"
              />
              <p className="drop">
                I’m Arun Katara, a freelance web developer based in Ahmedabad. I
                design and build websites for people who run businesses, from a
                café opening its doors to a shop taking its first online orders.
              </p>
            </article>
            <article className="lead">
              <div className="eyes">
                <img
                  src={art(3) + "?eyes=arun"}
                  alt="Close-up engraving of Arun’s eyes looking left"
                />
              </div>
              <h2>
                <span>Web designer</span>
                <span>Creative developer</span>
                <span>Based in Ahmedabad, IN.</span>
              </h2>
              <a className="oval" href="#work">
                <span>Explore my work</span>
                <b aria-hidden="true">⟶</b>
              </a>
            </article>
          </section>
          <section id="services">
            <Banner word="SERVICES" />
            <div className="columns">
              {services.map(([title, body], i) => (
                <article key={title}>
                  <small>№ 0{i + 1}</small>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="process">
            <div>
              <small>From the desk of Arun Katara</small>
              <h2>How I work</h2>
            </div>
            <p className="drop">
              First we decide what a visitor should do, whether that’s booking a
              table, buying a product or asking for a quote. I sketch that
              journey, design the pages, then build and test them with you
              before launch.
            </p>
          </section>
          <section id="work">
            <div className="row">
              <h2>Project archive</h2>
              <small>Vol. 01 / 04 concepts</small>
            </div>
            <div className="shelf">
              {projects.map((p, i) => (
                <button key={p.name} onClick={() => open(p)}>
                  <div className="cover">
                    <img src={art(p.art)} alt="" />
                  </div>
                  <span>
                    0{i + 1} / {p.type}
                  </span>
                  <strong>
                    {p.name} <i aria-hidden="true">↗</i>
                  </strong>
                </button>
              ))}
            </div>
          </section>
          <section id="contact">
            <div className="ticker">
              <div
                style={{ animationPlayState: paused ? "paused" : undefined }}
              >
                {[0, 1, 2, 3].map((i) => (
                  <a
                    key={i}
                    href={email ? "mailto:" + email : profile}
                    aria-hidden={i !== 0}
                    tabIndex={i === 0 ? 0 : -1}
                  >
                    Let’s build something together{" "}
                    <b>{email ? "Email me" : "Find me on GitHub"} ↗</b> ✳{" "}
                  </a>
                ))}
              </div>
            </div>
            <button
              aria-label={paused ? "Play ticker" : "Pause ticker"}
              onClick={() => pause(!paused)}
            >
              {paused ? "▶" : "Ⅱ"}
            </button>
          </section>
          <footer>
            <span>Arun Katara © 2026</span>
            <a href={profile}>GitHub ↗</a>
            <a href="#home">Back to top ↑</a>
          </footer>
        </main>
      </div>
      <dialog ref={nav} className="drawer" aria-label="Navigation">
        <button
          className="close"
          onClick={() => nav.current?.close()}
          aria-label="Close menu"
        >
          ×
        </button>
        <nav>
          {["Home", "Work", "About", "Services", "Contact"].map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              onClick={() => nav.current?.close()}
            >
              {n}
            </a>
          ))}
        </nav>
        <a href={profile}>GitHub ↗</a>
      </dialog>
      <dialog
        className="reader"
        aria-label="Project concept"
        ref={reader}
        onClick={(e) => {
          if (e.target === reader.current) reader.current.close();
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Close project"
            onClick={() => reader.current?.close()}
          >
            ×
          </button>
          <div className="edition" key={current.name}>
            <small>{current.type} / Concept</small>
            <h2>{current.name}</h2>
            <img src={art(current.art)} alt="" />
            <p className="drop">{current.brief}</p>
            <p>{current.detail}</p>
          </div>
          <button
            className="next"
            onClick={() =>
              open(projects[(projects.indexOf(current) + 1) % projects.length])
            }
          >
            Next concept ⟶
          </button>
        </article>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

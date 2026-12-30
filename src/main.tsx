import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { projects, services, contact } from "./content";
import { useMotion } from "./motion";
import { Contact, whatsappUrl } from "./Contact";
import { Icon } from "./Icon";
import "@fontsource/unifrakturmaguntia/latin-400.css";
import "@fontsource/newsreader/latin-400.css";
import "@fontsource/newsreader/latin-400-italic.css";
import "@fontsource/bodoni-moda/latin-900.css";
import "@fontsource/anton/latin-400.css";
import "lenis/dist/lenis.css";
import "./style.css";

type Project = (typeof projects)[number];
const asset = (name: string) => import.meta.env.BASE_URL + name;
const navItems = [
  { id: "home", title: "Index", icon: "home" },
  { id: "services", title: "Services", icon: "services" },
  { id: "work", title: "Work", icon: null },
  { id: "contact", title: "Let's Talk", icon: "contact" },
] as const;
function Banner({ word }: { word: string }) {
  return (
    <svg className="banner" viewBox="0 0 400 84" role="img" aria-label={word}>
      <text x="4" y="77" textLength="386" lengthAdjust="spacingAndGlyphs">{word}</text>
    </svg>
  );
}
function Feature({ open }: { open: (p: Project) => void }) {
  return (
    <section className="features" aria-label="Featured projects">
      <div className="pair">
        {projects.slice(0, 2).map((p) => (
          <button className="story" key={p.name} onClick={() => open(p)}>
            <span className="frame"><img draggable="false" src={asset(p.image)} alt={p.name + " website screenshot"}/></span>
            <span className="label">{p.name} <small>{p.status}</small><span aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>
      <div className="index">
        <span className="spark">✳</span>
        <a href="#work">Selected Work</a>
        <i>Websites & demos.<br/>Open for a closer look.</i>
        <a className="feature-archive" href="#work">View archive ↓</a>
      </div>
    </section>
  );
}
function App() {
  const { toggleMotion, reduced, landed } = useMotion();
  const reader = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(projects[0]);
  const [active, setActive] = useState<string>("home");
  const [paused, pause] = useState(false);
  useEffect(() => {
    if (!landed) return;
    const sectionIds = ["intro", "services", "work", "contact"];
    const sync = () => {
      const readingLine = window.innerHeight * 0.2;
      let current = "home";
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= readingLine + 1) {
          current = id === "intro" ? "home" : id;
        }
      }
      setActive(current);
    };
    const observer = new IntersectionObserver(sync, {
      rootMargin: "-19% 0px -80% 0px",
      threshold: 0,
    });
    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("resize", sync);
    };
  }, [landed]);
  function open(p: Project) {
    setCurrent(p);
    if (!reader.current?.open) reader.current?.showModal();
    reader.current?.scrollTo(0, 0);
  }
  return (
    <>
      <div className="sheet" id="home">
        <header>
          <a href="#home" className="logo" aria-label="The Katara Press, home">The Katara Press</a>
          <div className="header-right">
            <nav className="desktop-nav" aria-label="Main navigation">
              {navItems.slice(0, 3).map((item) => <a key={item.id} href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}>{item.title}</a>)}
            </nav>
            <button className="motion-switch" role="switch" data-landed={landed} aria-label="Motion" aria-checked={!reduced} title={reduced ? "Turn motion on" : "Turn motion off"} onClick={toggleMotion}>
              <span>Motion</span><b aria-hidden="true"/><span aria-hidden="true">{reduced ? "Off" : "On"}</span>
            </button>
            <a className="talk-link" href="#contact" aria-current={active === "contact" ? "location" : undefined}>Let's Talk <span aria-hidden="true">↗</span></a>
          </div>
        </header>
        <main>
          <div id="intro">
            <Feature open={open}/>
            <h1><Banner word="KATARA"/></h1>
            <section className="spread" id="about">
              <article className="bio">
                <h2>Independent<br/><em>Developer</em></h2>
                <img src={asset("art2.webp") + "?portrait=arun"} alt="Engraved portrait of Arun Katara against a vermilion sun" width="1254" height="1254" decoding="async"/>
                <p className="drop">I’m Arun Katara, a freelance web developer based in Ahmedabad. I design and build websites for people who run businesses, from a café opening its doors to a shop taking its first online orders.</p>
              </article>
              <article className="lead">
                <div className="eyes">
                  <img src={asset("art3.webp") + "?eyes=arun"} alt="Close-up engraving of Arun’s eyes looking left" width="1881" height="836" fetchPriority="high"/>
                </div>
                <h2><span>Web designer</span><span>Creative developer</span><span>Based in Ahmedabad, IN.</span></h2>
                <a className="oval" href="#work"><span>Explore my work</span><b aria-hidden="true">⟶</b></a>
              </article>
            </section>
          </div>
          <section id="services">
            <Banner word="SERVICES"/>
            <div className="columns">{services.map(([title, body], i) => <article key={title}><small>№ 0{i+1}</small><h3>{title}</h3><p>{body}</p></article>)}</div>
          </section>
          <section className="process">
            <div><small>From the desk of Arun Katara</small><h2>How I work</h2></div>
            <p className="drop">First we decide what a visitor should do, whether that’s booking a table, buying a product or asking for a quote. I sketch that journey, design the pages, then build and test them with you before launch.</p>
          </section>
          <section id="work">
            <div className="row"><h2>Project archive</h2><small>{String(projects.length).padStart(2, "0")} projects</small></div>
            <div className="shelf">
              {projects.map((p) => <article className="project-card" key={p.name}>
                <button onClick={() => open(p)} aria-label={"Read about "+p.name}>
                  <div className="cover"><img src={asset(p.image)} alt={p.name + " website screenshot"} loading="lazy" decoding="async" width="1000" height="695"/></div>
                  <span>{p.type} · {p.status}</span><strong>{p.name} <i aria-hidden="true">↗</i></strong>
                </button>
                <p>{p.brief}</p>
                <a className="live-link" href={p.url} target="_blank" rel="noopener noreferrer">{p.status === "Demo" ? "Explore live demo ↗" : "Visit live website ↗"}</a>
              </article>)}
            </div>
          </section>
          <Contact/>
          <section className="ticker-row" aria-label="Start a project">
            <div className="ticker"><div style={{animationPlayState: paused ? "paused" : undefined}}>{[0,1,2,3].map(i => <a key={i} href="#contact" aria-hidden={i !== 0} tabIndex={i===0?0:-1}>Let’s build something together <b>Start a project ↗</b> ✳ </a>)}</div></div>
            <button className="ticker-toggle" aria-label={paused?"Play ticker":"Pause ticker"} onClick={() => pause(!paused)}>{paused?"▶":"Ⅱ"}</button>
          </section>
          <footer><span>Arun Katara © 2026</span><div className="footer-links">{whatsappUrl?<a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>:<a href="#contact">WhatsApp</a>}{contact.email?<a href={"mailto:"+contact.email}>Email ↗</a>:<a href="#contact">Email</a>}</div><a href="#home">Back to top ↑</a></footer>
        </main>
      </div>
      <nav className="mobile-nav" data-landed={landed} aria-label="Mobile navigation">
        {navItems.filter(item=>item.icon).map(item=><a key={item.id} href={"#"+item.id} aria-label={item.title} title={item.title} aria-current={active===item.id || (active==="work" && item.id==="home") ? "location":undefined}><Icon name={item.icon!}/></a>)}
      </nav>
      <dialog className="reader" aria-label="Project details" ref={reader} onClick={e=>{if(e.target===reader.current)reader.current.close();}}>
        <article>
          <button className="close" aria-label="Close project" onClick={()=>reader.current?.close()}>×</button>
          <div className="edition" key={current.name}>
            <small>{current.type} / {current.status === "Demo" ? "Unofficial concept demo" : "Live website"}</small><h2>{current.name}</h2>
            <img src={asset(current.image)} alt={current.name+" website screenshot"}/>
            <p className="drop">{current.brief}</p><p>{current.detail}</p>
            <small className="project-stack">{current.stack}</small>
            <a className="live-link" href={current.url} target="_blank" rel="noopener noreferrer">{current.status === "Demo" ? "Explore live demo ↗" : "Visit live website ↗"}</a>
          </div>
          <button className="next" onClick={()=>open(projects[(projects.indexOf(current)+1)%projects.length])}>Next project ⟶</button>
        </article>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App/>);

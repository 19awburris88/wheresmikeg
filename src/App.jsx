import { useState, useEffect, useRef } from "react";
import "./index.css";

import logo     from "./assets/mikeglogo.png";
import profile1 from "./assets/mikeg-profile1.png";
import profile2 from "./assets/mikeg-profile2.png";
import profile3 from "./assets/mikeg-profile3.png";
import flyer    from "./assets/sundayfunday.png";
import wdrfa1   from "./assets/wdrfa1.png";
import wdrfa2   from "./assets/wdrfa2.png";
import wdrfa3   from "./assets/wdrfa3.png";
import wdrfa4   from "./assets/wdrfa4.png";
import insta1 from "./assets/insta1.png";
import insta2 from "./assets/insta2.png";
import insta3 from "./assets/insta3.png";
import insta4 from "./assets/insta4.png";
import insta5 from "./assets/insta5.png";
import insta6 from "./assets/insta6.png";

import food1 from "./assets/food1.png";
import food2 from "./assets/food2.png";
import food3 from "./assets/food3.png";
import sundayfunday1 from "./assets/sundayfunday1.png";
import sunsetsunday  from "./assets/sunsetsunday.png";
import nyegala       from "./assets/nyegala.png";
import launchparties from "./assets/launchparties.png";
import reflection    from "./assets/reflection.png";
import sherrce       from "./assets/sherrce.png";

const TICKER = [
  "Restaurants","Nightlife Venues","Regional Brands","National Campaigns",
  "Event Organizers","Fashion Brands","Wine Collaborations","Culture Media",
];

const STATS = [
  { end: 10, suffix: "+", label: "Years in the Game" },
  { end: 50, suffix: "+", label: "Events Hosted" },
  { end: 2,  suffix: "",  label: "Custom Wine Labels" },
  { end: 30, suffix: "+", label: "Brand Partners" },
];

const MOMENTS = [profile1, flyer, profile2, wdrfa4, profile3, wdrfa1, wdrfa2, wdrfa3];

function App() {
  const [menuOpen, setMenuOpen]     = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [scrollPct, setScrollPct]   = useState(0);
  const [activeSection, setActive]  = useState("");
  const [count, setCount]           = useState(0);
  const [loaderOut, setLoaderOut]   = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [floatVisible, setFloat]    = useState(false);
  const [statNums, setStatNums]     = useState(STATS.map(() => 0));
  const [form, setForm]             = useState({ name: "", email: "", subject: "Brand Partnership", message: "" });
  const [formSent, setFormSent]     = useState(false);

  const statRef    = useRef(null);
  const statsRef   = useRef(null);
  const cursorDot  = useRef(null);
  const cursorRing = useRef(null);

  const close = () => setMenuOpen(false);

  /* loader — fades out after 700ms */
  useEffect(() => {
    const t = setTimeout(() => setLoaderOut(true), 700);
    return () => clearTimeout(t);
  }, []);

  /* scroll: nav + progress + active section + float CTA */
  useEffect(() => {
    const IDS = ["story","food","work","events","wdrfa","wine","instagram","contact"];
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setFloat(y > window.innerHeight * 0.75);
      const total = document.body.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? (y / total) * 100 : 0);
      for (const id of [...IDS].reverse()) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop - 160) { setActive(id); return; }
      }
      setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* scroll reveal */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal,.reveal-left,.reveal-right,.reveal-fade")
      .forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* story stat counter (the 10+) */
  useEffect(() => {
    const el = statRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let n = 0;
        const t = setInterval(() => { n++; setCount(n); if (n >= 10) clearInterval(t); }, 80);
        io.unobserve(el);
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* stats strip counters */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    let fired = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        STATS.forEach(({ end }, idx) => {
          let n = 0;
          const step = end > 20 ? 28 : 80;
          const t = setInterval(() => {
            n++;
            setStatNums(prev => { const next = [...prev]; next[idx] = n; return next; });
            if (n >= end) clearInterval(t);
          }, step);
        });
        io.unobserve(el);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* custom cursor — desktop only */
  useEffect(() => {
    const dot  = cursorDot.current;
    const ring = cursorRing.current;
    if (!dot || !ring) return;
    let tx = 0, ty = 0, rx = 0, ry = 0, raf;
    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY;
      dot.classList.add("cursor-active");
      ring.classList.add("cursor-active");
    };
    const tick = () => {
      rx += (tx - rx) * 0.12; ry += (ty - ry) * 0.12;
      dot.style.transform  = `translate(${tx - 4}px, ${ty - 4}px)`;
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      raf = requestAnimationFrame(tick);
    };
    document.querySelectorAll("a, button").forEach(el => {
      el.addEventListener("mouseenter", () => ring.classList.add("ring-grow"));
      el.addEventListener("mouseleave", () => ring.classList.remove("ring-grow"));
    });
    document.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  /* drag-to-scroll on moments track */
  useEffect(() => {
    const el = document.querySelector(".moments-track");
    if (!el) return;
    let isDown = false, startX = 0, scrollLeft = 0;
    const down  = (e) => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; };
    const up    = () => { isDown = false; };
    const move  = (e) => { if (!isDown) return; e.preventDefault(); const x = e.pageX - el.offsetLeft; el.scrollLeft = scrollLeft - (x - startX) * 1.2; };
    el.addEventListener("mousedown", down);
    el.addEventListener("mouseleave", up);
    el.addEventListener("mouseup", up);
    el.addEventListener("mousemove", move);
    return () => { el.removeEventListener("mousedown", down); el.removeEventListener("mouseleave", up); el.removeEventListener("mouseup", up); el.removeEventListener("mousemove", move); };
  }, []);

  const is   = (id) => activeSection === id ? "active" : "";
  const setF = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleForm = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <main>

      {/* LOADER */}
      {!loaderGone && (
        <div
          className={`loader${loaderOut ? " loader-out" : ""}`}
          onTransitionEnd={() => setLoaderGone(true)}
        >
          <img src={logo} className="loader-logo" alt="WheresMikeG" />
          <span className="loader-wordmark">WheresMikeG</span>
        </div>
      )}

      {/* SCROLL PROGRESS */}
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      {/* CUSTOM CURSOR */}
      <div ref={cursorDot}  className="cursor-dot" />
      <div ref={cursorRing} className="cursor-ring" />

      {/* FLOATING CTA */}
      <a href="#contact" className={`float-cta${floatVisible ? " float-visible" : ""}`}>
        Get in Touch ↗
      </a>

      {/* NAV */}
      <nav className={`nav${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
        <div className="nav-logo">
          <img src={logo} alt="WheresMikeG" className="nav-logo-img" />
          <span>WheresMikeG</span>
        </div>
        <button
          className={`nav-toggle${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
        <div className={`nav-links${menuOpen ? " open" : ""}`}>
          <a href="#story"   onClick={close} className={is("story")}>Story</a>
          <a href="#food"    onClick={close} className={is("food")}>Food</a>
          <a href="#events"  onClick={close} className={is("events")}>Events</a>
          <a href="#wdrfa"   onClick={close} className={is("wdrfa")}>WDRFA</a>
          <a href="#wine"    onClick={close} className={is("wine")}>Wine</a>
          <a href="#contact" onClick={close} className={`nav-cta${activeSection === "contact" ? " active" : ""}`}>Connect</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow reveal">Indianapolis · Food · Lifestyle · Culture</p>
          <h1 className="reveal" style={{ "--delay": "80ms" }}>Where culture becomes experience.</h1>
          <p className="hero-sub reveal" style={{ "--delay": "160ms" }}>
            Mike G is a digital marketing creator, entrepreneur, food and lifestyle
            influencer, event host, wine collaborator, and co-owner of WDRFA —
            building community through discovery, taste, and energy.
          </p>
          <div className="hero-buttons reveal" style={{ "--delay": "240ms" }}>
            <a href="https://www.instagram.com/wheresmikeg/" target="_blank" rel="noreferrer" className="btn-primary">
              Follow on Instagram
            </a>
            <a href="https://www.wdrfa.com" target="_blank" rel="noreferrer" className="btn-outline">
              Shop WDRFA
            </a>
          </div>
        </div>
        <div className="hero-visual reveal-right" style={{ "--delay": "200ms" }}>
          <div
            className="hero-card"
            style={{ backgroundImage: `linear-gradient(180deg, rgba(27,23,19,0.08) 0%, rgba(27,23,19,0.68) 60%, rgba(27,23,19,0.88) 100%), url(${profile1})` }}
          >
            <div className="hero-card-badge">Indianapolis, IN</div>
            <div className="hero-card-bottom">
              <h2>WheresMikeG</h2>
              <p>Food finds. Brand moments. Wine drops. Events people remember.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="stats-strip" ref={statsRef}>
        {STATS.map(({ suffix, label }, i) => (
          <div key={label} className="stats-item reveal-fade" style={{ "--delay": `${i * 70}ms` }}>
            <span className="stats-num">{statNums[i]}{suffix}</span>
            <span className="stats-label">{label}</span>
          </div>
        ))}
      </div>

      {/* STORY */}
      <section id="story" className="story-section">
        <div className="story-left reveal-left">
          <p className="eyebrow">The Creator</p>
          <h2>From East Chicago to the center of Indy culture.</h2>
          <p>
            Mike G started where most creators do — with a genuine love for something. For him,
            it was food. He began documenting his own dining experiences around Indianapolis:
            the upscale cocktail lounges, the weekend brunch spots, the hidden gems that locals
            swear by, and the photogenic plates that deserve to be shared.
          </p>
          <p>
            That authentic perspective, rooted in East Chicago grit and seasoned by Indy's
            evolving food and nightlife scene, grew into something far bigger. Today,
            WheresMikeG is a trusted local platform people follow to discover where to eat,
            what to drink, where to go, and how to show up.
          </p>
          <p>
            Featured on <strong>Indy Now</strong> and recognized by restaurants and brands
            across the region, Mike G has become more than an influencer — he's a tastemaker,
            marketer, event host, product collaborator, and community builder.
          </p>
        </div>
        <div className="story-right reveal-right">
          <div className="story-image-stack">
            <div className="story-img story-img-1" style={{ backgroundImage: `url(${profile2})` }} />
            <div className="story-stat" ref={statRef}>
              <span className="stat-num">{count}<span className="stat-plus">+</span></span>
              <span className="stat-label">Years Building<br />the Brand</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD & LIFESTYLE */}
      <section id="food" className="food-section">
        <div className="section-header reveal">
          <p className="eyebrow">Food &amp; Lifestyle</p>
          <h2>Indianapolis through Mike G's lens.</h2>
          <p className="section-sub">
            From upscale dining rooms and craft cocktail lounges to neighborhood brunch spots,
            international street food, and the city's best hidden gems — Mike G covers the full
            spectrum of Indy's food scene.
          </p>
        </div>
        <div className="food-grid">
          <div className="food-card food-card-large reveal-fade" style={{ "--delay": "0ms" }}>
            <div className="food-card-img" style={{ backgroundImage: `url(${food1})` }} />
            <div className="food-card-content">
              <span className="food-tag">Fine Dining</span>
              <h3>Upscale Dining &amp; Cocktail Lounges</h3>
              <p>The premium restaurant experiences and craft cocktail destinations defining Indy's culinary scene.</p>
            </div>
          </div>
          <div className="food-card reveal-fade" style={{ "--delay": "100ms" }}>
            <div className="food-card-img" style={{ backgroundImage: `url(${food2})` }} />
            <div className="food-card-content">
              <span className="food-tag">Local Gems</span>
              <h3>Hidden Gems &amp; Local Favorites</h3>
              <p>The spots only regulars know. The places worth hunting down.</p>
            </div>
          </div>
          <div className="food-card reveal-fade" style={{ "--delay": "200ms" }}>
            <div className="food-card-img" style={{ backgroundImage: `url(${food3})` }} />
            <div className="food-card-content">
              <span className="food-tag">Brunch Culture</span>
              <h3>Weekend Brunch &amp; Day Vibes</h3>
              <p>The best brunch destinations, bottomless mimosas, and Sunday morning traditions.</p>
            </div>
          </div>
        </div>
        <div className="media-badge reveal" style={{ "--delay": "100ms" }}>
          <span className="media-badge-label">As seen on</span>
          <span className="media-badge-name">Indy Now</span>
          <p>Sharing restaurant recommendations, event previews, and cultural happenings across Indianapolis.</p>
        </div>
      </section>

      {/* DIGITAL MARKETING */}
      <section id="work" className="marketing-section dark-section">
        <div className="section-header light reveal">
          <p className="eyebrow light-eyebrow">Digital Marketing &amp; Brand Strategy</p>
          <h2>More than influence — Mike builds brands.</h2>
          <p className="section-sub light-sub">
            Mike G works with restaurants, regional businesses, and national brands to create
            real awareness, authentic content, and memorable campaigns.
          </p>
        </div>
        <div className="services-grid">
          {[
            { n:"01", title:"Influencer Campaigns", body:"Authentic content partnerships that drive real reach and engagement for restaurant and brand clients." },
            { n:"02", title:"Event Promotion",      body:"Building buzz for openings, launches, and pop-ups through strategic social content and community activation." },
            { n:"03", title:"Brand Storytelling",   body:"Creative narrative strategies that connect brands to the Indianapolis lifestyle and culture scene." },
            { n:"04", title:"Product Collaborations", body:"From custom wine labels to capsule collections — co-creating products that carry real cultural weight." },
          ].map(({ n, title, body }, i) => (
            <div key={n} className="service-card reveal-fade" style={{ "--delay": `${i * 80}ms` }}>
              <div className="service-icon">{n}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className="ticker-wrap reveal">
          <div className="ticker-track">
            {[...TICKER, ...TICKER].map((item, i) => (
              <span key={i} className="ticker-item">
                {item}<span className="ticker-dot">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="events-section">
        <div className="section-header reveal">
          <p className="eyebrow">Events</p>
          <h2>High-energy experiences with real community pull.</h2>
          <p className="section-sub">
            From vineyard outdoor parties to upscale New Year's Eve galas, Mike G produces
            events that feel personal, premium, and unforgettable.
          </p>
        </div>

        <div className="event-featured reveal">
          <div className="event-featured-flyer">
            <img src={flyer} alt="Sunday Funday – Summer Kickoff Music Festival" />
          </div>
          <div className="event-featured-details">
            <span className="event-tag-dark">Upcoming · July 12</span>
            <h3>Sunday Funday</h3>
            <p className="event-featured-subtitle">Summer Kickoff Music Festival</p>
            <div className="event-featured-meta">
              <div className="event-meta-row">
                <span className="event-meta-label">When</span>
                <span>Sunday, July 12th · 4PM – 10PM</span>
              </div>
              <div className="event-meta-row">
                <span className="event-meta-label">Where</span>
                <span>Hi-Fi Annex · Fountain Square, Indianapolis</span>
              </div>
              <div className="event-meta-row">
                <span className="event-meta-label">Sounds</span>
                <span>DJ Solo · DJ Metrognome · Ferris · Cheech Beats · Trilli · DJ Draftpick · DJ Sounds by Cam · DJ Strick · DJ Pimp Cee &amp; B-Swift</span>
              </div>
            </div>
            <div className="event-featured-tags">
              <span>Music</span><span>Drinks</span><span>Food</span><span>Shopping</span><span>Art</span>
            </div>
            <a href="https://www.instagram.com/wheresmikeg/" target="_blank" rel="noreferrer" className="btn-primary">
              Get Details on Instagram
            </a>
          </div>
        </div>

        <div className="events-grid">
          {[
            { url: sundayfunday1, tag:"Flagship Event",      cls:"event-card-feature", title:"Sunday Funday",      body:"Day parties with live DJs, food truck pop-ups, wine, and the kind of social energy that keeps people coming back all summer." },
            { url: sunsetsunday,  tag:"Daniel's Vineyard",   cls:"",                  title:"Sunset Sundays",     body:"Outdoor vineyard experiences — live music, wine tastings, and golden hour." },
            { url: nyegala,       tag:"Annual",              cls:"",                  title:"New Year's Eve Gala",body:"Upscale social experiences ringing in the new year with Indy's community." },
            { url: launchparties, tag:"Brand Activations",   cls:"",                  title:"Launch Parties",     body:"Wine drops, WDRFA pop-ups, and brand moments that drive attention and culture." },
          ].map(({ url, tag, cls, title, body }, i) => (
            <div
              key={title}
              className={`event-card ${cls} reveal-fade`.trim()}
              style={{ backgroundImage: `url(${url})`, "--delay": `${i * 80}ms` }}
            >
              <div className="event-card-content">
                <span className="event-tag">{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WDRFA */}
      <section id="wdrfa" className="wdrfa-section dark-section">
        <div className="wdrfa-inner">
          <div className="wdrfa-text reveal-left">
            <p className="eyebrow light-eyebrow">Clothing Line</p>
            <h2>We Don't Run From Adversity.</h2>
            <p>
              WDRFA is more than a clothing line — it's a philosophy. Co-founded by Mike G and
              his cousin, the brand is built on the belief that adversity isn't something you
              avoid. It's something you move through.
            </p>
            <p>
              In 2026, WDRFA celebrates its <strong>10-year anniversary</strong>{" "}
              with capsule collections dropping throughout the year. Each release connects to
              culture, community, and the journey. The WDRFA storefront is located at{" "}
              <strong>The Stutz building</strong> in downtown Indianapolis — one of the city's
              most recognized creative and cultural hubs.
            </p>
            <div className="wdrfa-anniversary">
              <span className="anniv-num">10</span>
              <div>
                <strong>Years of WDRFA</strong>
                <p>Capsule collections dropping all year — 2026</p>
              </div>
            </div>
            <a href="https://www.wdrfa.com" target="_blank" rel="noreferrer" className="btn-light">
              Shop WDRFA
            </a>
          </div>
          <div className="wdrfa-visual reveal-right">
            <div className="wdrfa-img" style={{ backgroundImage: `url(${profile3})` }} />
            <div className="wdrfa-quote">"We Don't Run<br />From Adversity."</div>
          </div>
        </div>
      </section>

      {/* WDRFA SHOP */}
      <section id="wdrfa-shop" className="shop-section">
        <div className="shop-header reveal">
          <div>
            <p className="eyebrow">Shop WDRFA</p>
            <h2>Available Now.</h2>
          </div>
          <a href="https://www.wdrfa.com" target="_blank" rel="noreferrer" className="shop-all-link">
            View All at wdrfa.com ↗
          </a>
        </div>
        <div className="shop-grid">
          {[
            { href:"https://www.wdrfa.com/products/wdrfa-hockey-jersey-alternate-ii-green", img:wdrfa4, alt:"WDRFA Hockey Jersey Alternate II (Green)", name:"WDRFA Hockey Jersey Alternate II (Green)" },
            { href:"https://www.wdrfa.com/products/presidents-are-temporary-tee-black",      img:wdrfa1, alt:"Presidents' Are Temporary Tee Black",      name:"Presidents' Are Temporary Tee Black" },
            { href:"https://www.wdrfa.com/products/bradley-shirt-maroon-pinstripe",          img:wdrfa2, alt:"Bradley Pinstripe Shirt - Maroon",          name:"Bradley Pinstripe Shirt — Maroon" },
            { href:"https://www.wdrfa.com/products/black-nylon-pant-taupe-brown",            img:wdrfa3, alt:"Block Ripstop Nylon Pant - Taupe / Brown",  name:"Block Ripstop Nylon Pant — Taupe / Brown" },
          ].map(({ href, img, alt, name }, i) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" className="shop-card reveal-fade" style={{ "--delay": `${i * 80}ms` }}>
              <div className="shop-card-img"><img src={img} alt={alt} /></div>
              <div className="shop-card-info">
                <span className="shop-card-name">{name}</span>
                <span className="shop-card-cta">Shop Now ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* DANIEL'S VINEYARD */}
      <section id="wine" className="wine-section">
        <div className="section-header reveal">
          <p className="eyebrow">Daniel's Vineyard Collaboration</p>
          <h2>Custom wine. Community events. Real partnership.</h2>
          <p className="section-sub">
            Mike G didn't just partner with Daniel's Vineyard for a mention — he co-created
            products and built an entire event ecosystem around a 22-acre family-owned winery
            in McCordsville, Indiana.
          </p>
        </div>

        <div className="wine-feature wine-feature-red reveal">
          <div className="wine-feature-img" style={{ backgroundImage: `url(${reflection})` }} />
          <div className="wine-feature-body">
            <div className="wine-feature-header">
              <span className="wine-label red">Red Blend · 14% ABV</span>
              <h3>Reflection</h3>
              <p className="wine-description">
                A unique blend of barrel aged, vintage wine and freshly fermented wine made with
                grapes from Indiana blended with grapes from the West Coast — complex and balanced
                with a warm finish that lingers.
              </p>
            </div>
            <div className="wine-notes-grid">
              <div className="wine-notes-panel">
                <p className="wine-notes-label">On the Nose</p>
                <ul className="wine-notes-list"><li>Blackberry Jam</li><li>Tobacco</li><li>Caramel</li></ul>
              </div>
              <div className="wine-notes-panel">
                <p className="wine-notes-label">On the Palate</p>
                <ul className="wine-notes-list"><li>Black Cherries</li><li>Blueberry</li><li>Vanilla Bean</li></ul>
              </div>
              <div className="wine-notes-panel">
                <p className="wine-notes-label">Character</p>
                <ul className="wine-notes-list"><li>Full Body</li><li>Velvety Smooth Tannins</li><li>Warming Finish</li></ul>
              </div>
            </div>
            <div className="wine-blend">
              <p className="wine-notes-label">The Blend</p>
              <div className="wine-blend-rows">
                <div className="wine-blend-row">
                  <div className="wine-blend-bar" style={{ width: "50%" }} />
                  <div className="wine-blend-info"><strong>50%</strong> 2021 Teroldego<span>North Coast, CA · Northern Italian variety</span></div>
                </div>
                <div className="wine-blend-row">
                  <div className="wine-blend-bar" style={{ width: "25%" }} />
                  <div className="wine-blend-info"><strong>25%</strong> 2020 Cabernet Sauvignon<span>Yakima Valley, WA</span></div>
                </div>
                <div className="wine-blend-row">
                  <div className="wine-blend-bar" style={{ width: "25%" }} />
                  <div className="wine-blend-info"><strong>25%</strong> 2020 Daniel's Estate Vineyard<span>Indiana · Marquette, Chambourcin &amp; Noriet</span></div>
                </div>
              </div>
            </div>
            <blockquote className="wine-quote red-quote">
              "Something new with something aged, something near with something far — the perfect wine for reflection."
            </blockquote>
          </div>
        </div>

        <div className="wine-feature wine-feature-white reveal" style={{ "--delay": "100ms" }}>
          <div className="wine-feature-img" style={{ backgroundImage: `url(${sherrce})` }} />
          <div className="wine-feature-body">
            <div className="wine-feature-header">
              <span className="wine-label white">White Blend · Summer Release</span>
              <h3>Sherrce</h3>
              <p className="wine-description">
                A unique blend of Riesling and Pinot Grigio from the West Coast and barrel aged
                cider made from Indiana apples — medium bodied with just enough sweetness to
                balance bright acidity. With notes of Peach, Apricot, and Pineapple, it might
                just take you back to drinking the juice out of the bottom of your fruit cup.
              </p>
            </div>
            <div className="wine-notes-grid">
              <div className="wine-notes-panel">
                <p className="wine-notes-label">Tasting Notes</p>
                <ul className="wine-notes-list"><li>Peach</li><li>Apricot</li><li>Pineapple</li></ul>
              </div>
              <div className="wine-notes-panel">
                <p className="wine-notes-label">Character</p>
                <ul className="wine-notes-list"><li>Medium Bodied</li><li>Bright Acidity</li><li>Crisp Finish</li></ul>
              </div>
              <div className="wine-notes-panel">
                <p className="wine-notes-label">The Blend</p>
                <ul className="wine-notes-list"><li>Pinot Grigio · West Coast</li><li>Riesling · West Coast</li><li>Barrel Aged Apple Cider · Indiana</li></ul>
              </div>
            </div>
            <div className="wine-collab-strip">
              <div className="wine-collab-item">
                <span className="wine-collab-role">Winemaker</span>
                <span className="wine-collab-name">Blake Trobaugh</span>
              </div>
              <div className="wine-collab-divider" />
              <div className="wine-collab-item">
                <span className="wine-collab-role">Label Artist</span>
                <span className="wine-collab-name">Jenna Cook · @jennasart_com</span>
              </div>
              <div className="wine-collab-divider" />
              <div className="wine-collab-item">
                <span className="wine-collab-role">Label</span>
                <span className="wine-collab-name">A crown fit for every Queen</span>
              </div>
            </div>
            <blockquote className="wine-quote white-quote">
              "I named this wine after my mom — without her unconditional love I wouldn't be
              the man I am today. Any time I can see her smile makes me happy."
              <cite>— Mike G</cite>
            </blockquote>
          </div>
        </div>

        <div className="vineyard-banner reveal">
          <div className="vineyard-banner-img" />
          <div className="vineyard-banner-content">
            <h3>Daniel's Vineyard</h3>
            <p>
              A 22-acre family-owned winery in McCordsville, Indiana — just northeast of
              Indianapolis. Home to Sunset Sundays, wine tastings, and community-first lifestyle
              events that draw hundreds of guests each season.
            </p>
          </div>
        </div>
      </section>

      {/* INSTAGRAM FEED */}
      <section id="instagram" className="insta-section">
        <div className="insta-header reveal">
          <p className="eyebrow">Instagram</p>
          <h2>Follow the Feed.</h2>
          <p className="section-sub">
            Food finds, brand moments, event previews, and culture — live every day on Instagram.
          </p>
          <a href="https://www.instagram.com/wheresmikeg/" target="_blank" rel="noreferrer" className="insta-handle">
            @wheresmikeg ↗
          </a>
        </div>
        <div className="insta-grid">
          {[insta1,insta2,insta3,insta4,insta5,insta6].map((src, i) => (
            <a
              key={i}
              href="https://www.instagram.com/wheresmikeg/"
              target="_blank"
              rel="noreferrer"
              className="insta-tile reveal-fade"
              style={{ "--delay": `${i * 60}ms` }}
            >
              <img src={src} alt={`Instagram post ${i + 1}`} />
            </a>
          ))}
        </div>
      </section>

      {/* MOMENTS — HORIZONTAL SCROLL STRIP */}
      <section className="moments-section">
        <div className="moments-header reveal">
          <p className="eyebrow">Moments</p>
          <h2>Captured in the city.</h2>
          <p className="section-sub">
            A decade of showing up — at the table, at the venue, at the drop, at the event.
          </p>
        </div>
        <div className="moments-track">
          {MOMENTS.map((src, i) => (
            <div key={i} className="moments-card">
              <img src={src} alt={`Moment ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section dark-section">
        <div className="contact-inner">
          <div className="reveal">
            <p className="eyebrow light-eyebrow">Connect with Mike G</p>
            <h2>Where's Mike G?</h2>
            <p className="contact-sub">
              At the center of food, culture, business, and community in Indianapolis.
              Follow along, book a collaboration, or show up to the next event.
            </p>
            <div className="contact-actions">
              <a href="https://www.instagram.com/wheresmikeg/" target="_blank" rel="noreferrer" className="contact-btn primary">
                Follow on Instagram
              </a>
              <a href="https://www.wdrfa.com" target="_blank" rel="noreferrer" className="contact-btn secondary">
                Shop WDRFA
              </a>
            </div>
            <div className="contact-grid">
              <div className="contact-info-card">
                <h4>Brand Partnerships</h4>
                <p>Restaurants, retail brands, local businesses, and regional campaigns looking for authentic influencer reach.</p>
              </div>
              <div className="contact-info-card">
                <h4>Event Bookings</h4>
                <p>Sunday Funday, Sunset Sundays, New Year's Eve events, launch parties, and curated Indy experiences.</p>
              </div>
              <div className="contact-info-card">
                <h4>Media &amp; Features</h4>
                <p>As featured on Indy Now — available for restaurant spotlights, event previews, and cultural storytelling.</p>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-wrap reveal" style={{ "--delay": "100ms" }}>
            {formSent ? (
              <div className="form-success">
                <div className="form-success-check">✓</div>
                <h3>Message received.</h3>
                <p>Mike G will be in touch soon.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleForm}>
                <p className="form-eyebrow">Send a Direct Message</p>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="cf-name">Name</label>
                    <input
                      id="cf-name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={setF("name")}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="cf-email">Email</label>
                    <input
                      id="cf-email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={setF("email")}
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="cf-subject">Subject</label>
                  <select id="cf-subject" value={form.subject} onChange={setF("subject")}>
                    <option>Brand Partnership</option>
                    <option>Event Booking</option>
                    <option>Media &amp; Press</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea
                    id="cf-message"
                    placeholder="Tell Mike G what you have in mind..."
                    rows={5}
                    value={form.message}
                    onChange={setF("message")}
                    required
                  />
                </div>
                <button type="submit" className="form-submit">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-logo">
            <img src={logo} alt="WheresMikeG" className="footer-logo-img" />
            <span>WheresMikeG</span>
          </div>
          <nav className="footer-links">
            <a href="#story">Story</a>
            <a href="#food">Food</a>
            <a href="#events">Events</a>
            <a href="#wdrfa">WDRFA</a>
            <a href="#wine">Wine</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="footer-external">
            <a href="https://www.instagram.com/wheresmikeg/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.wdrfa.com" target="_blank" rel="noreferrer">WDRFA</a>
          </div>
        </div>
        <p className="footer-copy">© 2026 WheresMikeG · Indianapolis, Indiana</p>
      </footer>

    </main>
  );
}

export default App;

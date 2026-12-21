import React, { useEffect, useRef, useState } from "react";
import { Link } from "../components/Router.jsx";
import { useApp } from "../components/AppContext.jsx";
import { PAGES_COPY } from "../i18n/pages.js";
import BeforeAfter from "../components/BeforeAfter.jsx";
import FaqAccordion from "../components/FaqAccordion.jsx";

import heroBackdropImg from "../assets/images/bg_hero_projection_1797872437478.jpg";
import opticsBackdropImg from "../assets/images/bg_optics_macro_1797872437613.jpg";
import glassBackdropImg from "../assets/images/bg_studio_glass_1797872439904.jpg";

import heroStudioImg from "../assets/images/hero_desktop_studio_1797872122797.jpg";
import mobileHandImg from "../assets/images/mobile_creator_hand_1797872123349.jpg";
import templeReelImg from "../assets/images/reel_portrait_temple_1797872123296.jpg";
import cityReelImg from "../assets/images/reel_portrait_city_1797872123106.jpg";
import hostReelImg from "../assets/images/reel_portrait_studio_1797872123614.jpg";

const REEL_IMAGES = [templeReelImg, cityReelImg, hostReelImg];

function MediaFrame({ src, alt, className, fallbackTitle }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={className} style={{ display: "grid", placeItems: "center", background: "#141417", color: "#8b8b96", fontSize: 13 }}>
        <span>{fallbackTitle}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}

/** Scroll-triggered reveal: immediate when reduced-motion is preferred, unobtrusive settle once entered. */
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shown]);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const { lang, t, user } = useApp();
  const s = t.studio;
  const pc = PAGES_COPY[lang];
  const start = user ? "/account" : "/signup";
  const [viewMode, setViewMode] = useState("desktop");

  useEffect(() => {
    document.title = "JugnuClip — Video Editor for Desktop & Mobile Creators";
  }, []);

  const capabilities = [
    { num: "01", title: t.f1t, desc: t.f1d, meta: t.f1m, span2: true },
    { num: "02", title: t.f2t, desc: t.f2d, meta: t.f2m, span2: false },
    { num: "03", title: t.f3t, desc: t.f3d, meta: t.f3m, span2: false },
    { num: "04", title: t.f4t, desc: t.f4d, meta: t.f4m, span2: true },
    { num: "05", title: t.f5t, desc: t.f5d, meta: t.f5m, span2: false },
    { num: "06", title: t.f6t, desc: t.f6d, meta: t.f6m, span2: true },
  ];

  const filmstripFrames = [
    { src: templeReelImg, title: s.scenes[0].title, tc: "00:00:01", ratio: "portrait" },
    { src: heroStudioImg, title: t.platDesktopTitle, tc: "00:06:14", ratio: "wide" },
    { src: cityReelImg, title: s.scenes[1].title, tc: "00:12:08", ratio: "portrait" },
    { src: mobileHandImg, title: t.platMobileTitle, tc: "00:18:22", ratio: "wide" },
    { src: hostReelImg, title: s.scenes[2].title, tc: "00:24:05", ratio: "portrait" },
  ];

  return (
    <main className="page-enter">
      {/* 1. Full-Bleed Projection Room Hero */}
      <section className="cinema-hero">
        <div className="cinema-bg" aria-hidden="true">
          <img src={heroBackdropImg} alt="" className="cinema-bg-img drift-hero" referrerPolicy="no-referrer" />
          <div className="cinema-scrim hero-scrim" />
          <div className="film-grain" />
        </div>

        <div className="container cinema-hero-in">
          <div className="cinema-hero-copy">
            <div className="hero-meta hero-enter" style={{ animationDelay: "40ms" }}>{t.heroMeta}</div>
            <h1 className="cinema-title hero-enter" style={{ animationDelay: "120ms" }}>{t.heroTitle}</h1>
            <p className="lead cinema-lead hero-enter" style={{ animationDelay: "200ms" }}>{t.heroText}</p>
            <div className="hero-cta hero-enter" style={{ animationDelay: "280ms" }}>
              <Link to={start} className="btn btn-primary btn-lg">{t.heroCta}</Link>
              <Link to="/features" className="link-quiet">{t.navFeatures}</Link>
            </div>
          </div>

          <div className="reel-stack hero-enter" style={{ animationDelay: "240ms" }} aria-label="Featured creator reel frames">
            {s.scenes.map((sc, idx) => (
              <figure key={sc.id} className={`stack-card stack-${idx}`}>
                <MediaFrame src={REEL_IMAGES[idx]} alt={sc.title} fallbackTitle={sc.title} />
                <figcaption className="stack-caption">
                  <strong>{sc.title}</strong>
                  <span className="mono">{`00:0${(idx + 1) * 6}:00`}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="beam-rail" aria-hidden="true">
          <span className="beam-sweep" />
        </div>
      </section>

      {/* 2. Key Software Specs Strip */}
      <section className="specs-band" aria-label="Key specifications">
        <div className="container">
          <div className="specs-strip">
            {t.specs.map((sp, i) => (
              <Reveal key={sp.label} delay={i * 60} className="spec-cell">
                <div className="spec-val">{sp.value}</div>
                <div className="spec-label">{sp.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Infinite Cinema Filmstrip Marquee */}
      <section className="marquee-band" aria-label="Creator reel showcase">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
              {filmstripFrames.map((fr, i) => (
                <figure key={`${dup}-${i}`} className={`marquee-frame ${fr.ratio}`}>
                  <div className="marquee-img-wrap">
                    <MediaFrame src={fr.src} alt={fr.title} fallbackTitle={fr.title} />
                  </div>
                  <figcaption className="marquee-cap">
                    <span>{fr.title}</span>
                    <span className="mono">{fr.tc}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Before / After Cut & Grade Comparison */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-kicker">{pc.beforeAfter.kicker}</div>
                <h2 className="section-title">{pc.beforeAfter.title}</h2>
              </div>
              <p className="section-sub">{pc.beforeAfter.sub}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <BeforeAfter
              images={{
                temple: templeReelImg,
                market: cityReelImg,
                studio: hostReelImg,
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* 5. Full-Bleed Optics Macro Backdrop — Capabilities Bento */}
      <section id="features" className="atmosphere-section">
        <div className="cinema-bg" aria-hidden="true">
          <img src={opticsBackdropImg} alt="" className="cinema-bg-img static-soft" referrerPolicy="no-referrer" />
          <div className="cinema-scrim optics-scrim" />
        </div>

        <div className="container atmosphere-in">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-kicker">{t.featuresKicker}</div>
                <h2 className="section-title">{t.featuresTitle}</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
                <p className="section-sub">{t.featuresSub}</p>
                <Link to="/features" className="link-quiet">{pc.nav.features} →</Link>
              </div>
            </div>
          </Reveal>

          <div className="bento-grid">
            {capabilities.map((c, idx) => (
              <Reveal key={c.num} delay={(idx % 3) * 70} className={c.span2 ? "span-2-wrap" : ""}>
                <article className="bento-card glass-card">
                  <div>
                    <div className="bento-num" style={{ marginBottom: 14 }}>{c.num}</div>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                  </div>
                  <div className="bento-foot">{c.meta}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Desktop & Mobile Platforms Switcher */}
      <section id="platforms" className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-kicker">{t.platformsKicker}</div>
                <h2 className="section-title">{t.platformsTitle}</h2>
              </div>
              <div className="seg seg-lg" role="tablist" aria-label="Platform view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "desktop"}
                  className={viewMode === "desktop" ? "active" : ""}
                  onClick={() => setViewMode("desktop")}
                >
                  {s.modeDesktop}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "mobile"}
                  className={viewMode === "mobile" ? "active" : ""}
                  onClick={() => setViewMode("mobile")}
                >
                  {s.modeMobile}
                </button>
              </div>
            </div>
          </Reveal>

          <div className="studio-shell">
            {viewMode === "desktop" ? (
              <div key="desktop" className="panel-in showcase-split">
                <div className="showcase-split-media">
                  <MediaFrame
                    src={heroStudioImg}
                    alt="JugnuClip running on a dark calibrated desktop editing monitor"
                    fallbackTitle="JugnuClip Desktop Studio"
                  />
                </div>
                <div className="showcase-split-copy">
                  <div className="platform-meta">{t.platDesktopMeta}</div>
                  <h3>{t.platDesktopTitle}</h3>
                  <p>{t.platDesktopDesc}</p>
                  <ul className="platform-points">
                    {t.platDesktopPoints.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <div style={{ marginTop: 10 }}>
                    <Link to="/platforms" className="link-quiet">{pc.featuresPage.ctaBtn}</Link>
                  </div>
                </div>
              </div>
            ) : (
              <div key="mobile" className="panel-in showcase-split reverse">
                <div className="showcase-split-media">
                  <MediaFrame
                    src={mobileHandImg}
                    alt="Creator holding an Android phone outdoors editing a vertical video"
                    fallbackTitle="JugnuClip Mobile Editor"
                  />
                </div>
                <div className="showcase-split-copy">
                  <div className="platform-meta">{t.platMobileMeta}</div>
                  <h3>{t.platMobileTitle}</h3>
                  <p>{t.platMobileDesc}</p>
                  <ul className="platform-points">
                    {t.platMobilePoints.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <div style={{ marginTop: 10 }}>
                    <Link to="/platforms" className="link-quiet">{pc.featuresPage.ctaBtn}</Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6.5 Wireframe Specification V26 Preview */}
      <section className="section wf-home-band">
        <div className="container">
          <Reveal>
            <div className="cta-inner wf-banner">
              <div>
                <div className="section-kicker">JugnuClip Desktop Pro · V26</div>
                <h2 style={{ marginBottom: 10 }}>
                  {lang === "hi"
                    ? "61 सेव किए गए वायरफ्रेम और पूरा UI/UX आर्किटेक्चर"
                    : "61 saved wireframes & full developer-ready UI/UX spec"}
                </h2>
                <p>
                  {lang === "hi"
                    ? "Video Scopes, Auto-Reframe, Motion Tracking, Text-Based Editing, Multi-Cam Sync, Audio Ducking, Nested Tabs, Markers और Batch Export का पूरा वर्किंग फ्लो देखें।"
                    : "Explore Video Scopes, Auto-Reframe, Motion Tracking, Text-Based Editing, Multi-Cam Sync, Auto Audio Ducking, Nested Tabs, Beat Markers, and Export Queue flows."}
                </p>
              </div>
              <Link to="/wireframes" className="btn btn-primary btn-lg">
                {lang === "hi" ? "वायरफ्रेम देखें" : "Explore Wireframes"}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FAQ Preview */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <div className="section-kicker">{pc.faqPage.kicker}</div>
                <h2 className="section-title">{pc.faqPage.title}</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
                <p className="section-sub">{pc.faqPage.sub}</p>
                <Link to="/faq" className="link-quiet">{pc.faqPage.viewAll}</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <FaqAccordion items={pc.faqPage.items.slice(0, 4)} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* 8. Full-Bleed Architectural Film House Backdrop — Privacy & Closing CTA */}
      <section id="privacy" className="atmosphere-section">
        <div className="cinema-bg" aria-hidden="true">
          <img src={glassBackdropImg} alt="" className="cinema-bg-img static-soft" referrerPolicy="no-referrer" />
          <div className="cinema-scrim glass-scrim" />
        </div>

        <div className="container atmosphere-in">
          <div className="privacy-grid">
            <Reveal>
              <div className="section-kicker">{t.privacyKicker}</div>
              <h2 className="section-title" style={{ marginBottom: 18 }}>{t.privacyTitle}</h2>
              <p className="section-sub">{t.privacyText}</p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="privacy-list glass-list">
                {t.privacyItems.map(([heading, body]) => (
                  <li key={heading}>
                    <strong>{heading}</strong>
                    <span>{body}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="cta-inner glass-cta">
              <div>
                <h2>{t.ctaTitle}</h2>
                <p>{t.ctaSub}</p>
              </div>
              <Link to={start} className="btn btn-primary btn-lg">{t.ctaBtn}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

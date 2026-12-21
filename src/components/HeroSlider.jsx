import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "./Router.jsx";

import heroBackdropImg from "../assets/images/bg_hero_projection_1797872437478.jpg";
import opticsBackdropImg from "../assets/images/bg_optics_macro_1797872437613.jpg";
import glassBackdropImg from "../assets/images/bg_studio_glass_1797872439904.jpg";
import heroStudioImg from "../assets/images/hero_desktop_studio_1797872122797.jpg";
import mobileHandImg from "../assets/images/mobile_creator_hand_1797872123349.jpg";
import templeReelImg from "../assets/images/reel_portrait_temple_1797872123296.jpg";
import cityReelImg from "../assets/images/reel_portrait_city_1797872123106.jpg";
import hostReelImg from "../assets/images/reel_portrait_studio_1797872123614.jpg";

const SLIDE_DURATION = 6000;

export default function HeroSlider({ lang, t, start, scenes }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dir, setDir] = useState(1); // 1 = forward, -1 = backward
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const touchStartX = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const slides = [
    {
      id: "studio",
      bg: heroBackdropImg,
      kicker: t.heroMeta,
      label: lang === "hi" ? "स्टूडियो" : "Studio",
      title: t.heroTitle,
      text: t.heroText,
      ctaLabel: t.heroCta,
      ctaTo: start,
      secLabel: t.navFeatures,
      secTo: "/features",
      visual: "stack",
    },
    {
      id: "desktop-wf",
      bg: heroStudioImg,
      kicker: lang === "hi" ? "Desktop Pro · V30 स्पेसिफिकेशन" : "Desktop Pro · V30 Spec",
      label: lang === "hi" ? "डेस्कटॉप V30" : "Desktop V30",
      title:
        lang === "hi"
          ? "ब्लैंक स्क्रीन से प्रो एडिट तक — 23 लिंक्ड वायरफ़्रेम"
          : "Blank canvas to pro cut — 23 linked wireframes",
      text:
        lang === "hi"
          ? "Video Scopes, Auto-Reframe, Motion Tracking, Multi-Cam Sync और Batch Export का पूरा इंटरएक्टिव ट्यूटोरियल और वर्किंग फ़्लो।"
          : "Explore Video Scopes, Auto-Reframe, Motion Tracking, Multi-Cam Sync, and Batch Export in a step-by-step interactive blueprint.",
      ctaLabel: lang === "hi" ? "Desktop वायरफ़्रेम खोलें" : "Explore Desktop Spec",
      ctaTo: "/wireframes",
      secLabel: lang === "hi" ? "प्लेटफ़ॉर्म देखें" : "Platforms",
      secTo: "/platforms",
      visual: "card",
      cardImg: heroStudioImg,
      cardTag: "V30 · 5 Chapters",
      cardMeta: "4K 60fps · Rec.709",
    },
    {
      id: "mobile-wf",
      bg: glassBackdropImg,
      kicker: lang === "hi" ? "Mobile App (Android) · 8 स्पेक्स" : "Mobile App (Android) · 8 Specs",
      label: lang === "hi" ? "मोबाइल ऐप" : "Mobile App",
      title:
        lang === "hi"
          ? "पॉकेट में प्रो एडिटर — 85 वेरिफ़ाइड मोबाइल UI स्क्रीन्स"
          : "Pro editing in your pocket — 85 mobile UI screens",
      text:
        lang === "hi"
          ? "Text, Overlay V3, Sticker, AI Captions, Voiceover, BG और Ratio के Final UI (9:16) व Wireframe Spec (16:9) एक साथ।"
          : "Switch between Final UI (9:16) mockups and side-by-side Wireframe Specs for Text, Overlay V3, Captions, Voiceover, BG, and Ratio.",
      ctaLabel: lang === "hi" ? "Mobile वायरफ़्रेम देखें" : "Open Mobile Specs",
      ctaTo: "/wireframes?platform=mobile",
      secLabel: lang === "hi" ? "फ़ीचर्स देखें" : "Features",
      secTo: "/features",
      visual: "mobile",
      cardImg: mobileHandImg,
      cardTag: "V4 Rules + #8",
      cardMeta: "42 Final + 43 Wireframes",
    },
    {
      id: "optics",
      bg: opticsBackdropImg,
      kicker: lang === "hi" ? "AI व कलर इंजन" : "AI & Color Pipeline",
      label: lang === "hi" ? "कलर व AI" : "Color & AI",
      title:
        lang === "hi"
          ? "हर फ़्रेम पर सटीक ग्रेड, हिंदी कैप्शन और स्मार्ट रीफ़्रेम"
          : "Frame-exact color, Hindi captions & smart reframe",
      text:
        lang === "hi"
          ? "बायलिंगुअल देवनागरी सबटाइटल्स, 9:16 से 16:9 लाइव रीफ़्रेमिंग, और ऑटो ऑडियो डकिंग के साथ बिना लैग तेज़ एक्सपोर्ट।"
          : "Bilingual Devanagari subtitles, live 9:16 to 16:9 reframing, and auto audio ducking engineered for smooth creator exports.",
      ctaLabel: lang === "hi" ? "सभी फ़ीचर्स देखें" : "Explore Features",
      ctaTo: "/features",
      secLabel: t.heroCta,
      secTo: start,
      visual: "card",
      cardImg: cityReelImg,
      cardTag: "Auto-Duck −12 dB",
      cardMeta: "Devanagari + English",
    },
  ];

  const total = slides.length;

  const goTo = useCallback(
    (nextIdx, nextDir) => {
      const normalized = ((nextIdx % total) + total) % total;
      setDir(nextDir ?? (normalized > active ? 1 : -1));
      setActive(normalized);
    },
    [active, total]
  );

  const next = useCallback(() => goTo(active + 1, 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1, -1), [active, goTo]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setDir(1);
      setActive((cur) => (cur + 1) % total);
    }, SLIDE_DURATION);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, total]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) next();
      else prev();
    }
  };

  const current = slides[active];
  const reelImages = [templeReelImg, cityReelImg, hostReelImg];

  return (
    <section
      className="hslider"
      aria-roledescription="carousel"
      aria-label="JugnuClip featured highlights"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Cross-fading full-bleed Ken Burns backdrops */}
      <div className="hslider-bgs" aria-hidden="true">
        {slides.map((sl, idx) => (
          <div
            key={sl.id}
            className={"hslider-bg" + (idx === active ? " active" : "")}
          >
            <img src={sl.bg} alt="" className="hslider-bg-img" referrerPolicy="no-referrer" />
          </div>
        ))}
        <div className="cinema-scrim hslider-scrim" />
        <div className="film-grain" />
      </div>

      {/* Main animated slide content */}
      <div className="container hslider-in">
        <div
          key={current.id}
          className={`hslider-grid ${dir > 0 ? "from-right" : "from-left"}`}
        >
          <div className="hslider-copy">
            <div className="hero-meta hslider-stagger s1">{current.kicker}</div>
            <h1 className="cinema-title hslider-stagger s2">{current.title}</h1>
            <p className="lead cinema-lead hslider-stagger s3">{current.text}</p>
            <div className="hero-cta hslider-stagger s4">
              <Link to={current.ctaTo} className="btn btn-primary btn-lg">
                {current.ctaLabel}
              </Link>
              <Link to={current.secTo} className="link-quiet">
                {current.secLabel}
              </Link>
            </div>
          </div>

          {/* Right visual showcase unique per slide */}
          <div className="hslider-visual hslider-stagger s3">
            {current.visual === "stack" && (
              <div className="reel-stack" aria-label="Featured creator reel frames">
                {scenes.map((sc, idx) => (
                  <figure key={sc.id} className={`stack-card stack-${idx}`}>
                    <img src={reelImages[idx]} alt={sc.title} referrerPolicy="no-referrer" />
                    <figcaption className="stack-caption">
                      <strong>{sc.title}</strong>
                      <span className="mono">{`00:0${(idx + 1) * 6}:00`}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {current.visual === "card" && (
              <div className="hslider-feature-frame">
                <img src={current.cardImg} alt={current.title} referrerPolicy="no-referrer" />
                <div className="hslider-frame-scrim">
                  <span className="mono hslider-frame-tag">{current.cardTag}</span>
                  <span className="mono hslider-frame-meta">{current.cardMeta}</span>
                </div>
              </div>
            )}

            {current.visual === "mobile" && (
              <div className="hslider-mobile-duo">
                <div className="hslider-phone-shot">
                  <img src={current.cardImg} alt={current.title} referrerPolicy="no-referrer" />
                  <div className="hslider-frame-scrim">
                    <span className="mono hslider-frame-tag">{current.cardTag}</span>
                    <span className="mono hslider-frame-meta">{current.cardMeta}</span>
                  </div>
                </div>
                <div className="hslider-reel-peek" aria-hidden="true">
                  <img src={templeReelImg} alt="" referrerPolicy="no-referrer" />
                  <span className="mono">9:16</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modern Bottom Control Bar: Slide Tabs + Progress + Arrows */}
        <div className="hslider-controls">
          <div className="hslider-tabs" role="tablist" aria-label="Select slide">
            {slides.map((sl, idx) => {
              const isAct = idx === active;
              return (
                <button
                  key={sl.id}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  className={"hslider-tab" + (isAct ? " active" : "")}
                  onClick={() => goTo(idx)}
                >
                  <div className="hslider-tab-row">
                    <span className="mono">{`0${idx + 1}`}</span>
                    <strong>{sl.label}</strong>
                  </div>
                  <div className="hslider-progress" aria-hidden="true">
                    <i
                      key={isAct ? `${active}-${paused}` : "idle"}
                      className={isAct ? (paused || reducedMotion ? "hold" : "run") : ""}
                      style={isAct ? { animationDuration: `${SLIDE_DURATION}ms` } : undefined}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hslider-arrows">
            <span className="mono hslider-counter">{`0${active + 1} / 0${total}`}</span>
            <button
              type="button"
              className="hslider-arrow"
              onClick={prev}
              aria-label={lang === "hi" ? "पिछली स्लाइड" : "Previous slide"}
            >
              ‹
            </button>
            <button
              type="button"
              className="hslider-arrow"
              onClick={next}
              aria-label={lang === "hi" ? "अगली स्लाइड" : "Next slide"}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

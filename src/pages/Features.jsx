import React, { useEffect } from "react";
import { Link } from "../components/Router.jsx";
import { useApp } from "../components/AppContext.jsx";
import { PAGES_COPY } from "../i18n/pages.js";

import opticsBackdropImg from "../assets/images/bg_optics_macro_1797872437613.jpg";
import templeReelImg from "../assets/images/reel_portrait_temple_1797872123296.jpg";
import cityReelImg from "../assets/images/reel_portrait_city_1797872123106.jpg";
import hostReelImg from "../assets/images/reel_portrait_studio_1797872123614.jpg";
import heroStudioImg from "../assets/images/hero_desktop_studio_1797872122797.jpg";

const CHAPTER_IMAGES = [templeReelImg, cityReelImg, hostReelImg, heroStudioImg];

export default function Features() {
  const { lang, t, user } = useApp();
  const c = PAGES_COPY[lang].featuresPage;
  const start = user ? "/account" : "/signup";

  useEffect(() => {
    document.title = `${PAGES_COPY[lang].nav.features} · JugnuClip`;
  }, [lang]);

  return (
    <main className="page-enter">
      {/* Full-Bleed Page Hero */}
      <section className="page-hero">
        <div className="cinema-bg" aria-hidden="true">
          <img src={opticsBackdropImg} alt="" className="cinema-bg-img drift-hero" referrerPolicy="no-referrer" />
          <div className="cinema-scrim optics-scrim" />
        </div>
        <div className="container page-hero-in">
          <div className="section-kicker">{c.kicker}</div>
          <h1>{c.title}</h1>
          <p className="lead cinema-lead">{c.sub}</p>
          <div className="hero-cta">
            <Link to={start} className="btn btn-primary btn-lg">{t.heroCta}</Link>
            <Link to="/platforms" className="link-quiet">{c.explorePlatforms}</Link>
          </div>
        </div>
      </section>

      {/* Deep-Dive Editorial Feature Chapters */}
      <section className="section">
        <div className="container chapters-wrap">
          {c.sections.map((sec, idx) => (
            <article key={sec.num} className={"chapter-row" + (idx % 2 === 1 ? " reverse" : "")}>
              <div className="chapter-copy">
                <div className="bento-num">{sec.num}</div>
                <h2>{sec.title}</h2>
                <p className="chapter-body">{sec.body}</p>
                <ul className="platform-points">
                  {sec.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className="chapter-meta">{sec.meta}</div>
              </div>
              <div className="chapter-media">
                <img src={CHAPTER_IMAGES[idx]} alt={sec.title} referrerPolicy="no-referrer" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-inner">
            <div>
              <h2>{c.ctaTitle}</h2>
              <p>{c.ctaSub}</p>
            </div>
            <Link to="/platforms" className="btn btn-primary btn-lg">{c.ctaBtn}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

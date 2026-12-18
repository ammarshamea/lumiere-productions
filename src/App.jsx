import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { root, reduced } from './lib/env.js';
import { ScrollTrigger } from './lib/motion.js';
import { useLang } from './i18n.jsx';
import { loadDraft } from './lib/draft.js';
import LogoDefs from './components/LogoDefs.jsx';
import Intro from './components/Intro.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Clients from './components/Clients.jsx';
import Services from './components/Services.jsx';
import Results from './components/Results.jsx';
import Work from './components/Work.jsx';
import Why from './components/Why.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // The intro plays on load unless the visitor asked for less motion (index.html decides, before the first paint).
  // `run` counts the plays: a new number mounts a fresh <Intro>, which starts its CSS sequence over.
  const [intro, setIntro] = useState(() => ({ on: root.classList.contains('intro-on'), run: 0 }));
  // the service picked from a service sheet, shared with the quote form
  const [service, setService] = useState(() => loadDraft().service || '');

  const endIntro = useCallback(() => setIntro(s => (s.on ? { ...s, on: false } : s)), []);
  const replayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntro(s => ({ on: true, run: s.run + 1 }));
  }, []);

  // site.css keys the intro, and the hero text waiting behind it, off classes on <html>
  useLayoutEffect(() => {
    root.classList.remove('intro-out', 'intro-skip');
    root.classList.toggle('intro-on', intro.on);
  }, [intro.on, intro.run]);

  // The scroll entrances (lib/motion.js) are placed by measuring the page: measure again when the text
  // changes language, when the web fonts arrive, and when the intro lets go of the page.
  const { lang } = useLang();
  useEffect(() => { ScrollTrigger.refresh(); }, [lang, intro.on]);
  useEffect(() => {
    let live = true;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (live) ScrollTrigger.refresh(); });
    return () => { live = false; };
  }, []);

  return (
    <>
      <LogoDefs />
      {intro.on && <Intro key={intro.run} onEnd={endIntro} />}
      <Nav />
      {/* the hero signature waits for the curtain to be gone, so the two motions never run together */}
      <Hero live={!intro.on && !reduced} />
      <Clients />
      <Services onPick={setService} />
      <Results />
      <Work />
      <Why />
      <Contact service={service} setService={setService} />
      <Footer onReplay={replayIntro} />
    </>
  );
}

import { useEffect, useLayoutEffect, useRef } from 'react';
import { root } from '../lib/env.js';
import { Logo } from './bits.jsx';

/* The intro: the signature is written in light, the dot of the "i" floods the
   stage, the curtain lifts. site.css runs the whole sequence; this places the
   flood, rides the pen's tip with a point of light, and says when it is over.
   Esc skips it. */

const STROKES = ['l', 'body', 'dot', 'acc'];
const isLift = e => e.target === e.currentTarget && (e.animationName === 'lm-lift' || e.animationName === 'lm-lift-skip');

export default function Intro({ onEnd }) {
  const boxRef = useRef(null), logoRef = useRef(null), floodRef = useRef(null), nibRef = useRef(null);

  // the flood opens from the centre of the dot on the "i", in the logo's own 1275 x 641.5 box
  useLayoutEffect(() => {
    const place = () => {
      const r = logoRef.current.getBoundingClientRect();
      if (!r.width) return;
      floodRef.current.style.setProperty('--fx', (r.left + r.width * 747 / 1275).toFixed(1) + 'px');
      floodRef.current.style.setProperty('--fy', (r.top + r.height * 256 / 641.5).toFixed(1) + 'px');
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, []);

  useEffect(() => {
    const failsafe = setTimeout(onEnd, 11000);     // if the animations never report back
    const onKey = e => { if (e.key === 'Escape') root.classList.add('intro-skip'); };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(failsafe);
      document.removeEventListener('keydown', onKey);
    };
  }, [onEnd]);

  // A point of light that sits on the tip of whichever pen stroke is being drawn.
  // CSS draws the strokes; this reads how far each has got and follows it.
  useEffect(() => {
    const nib = nibRef.current;
    const strokes = STROKES.map(k => {
      const path = document.getElementById('pen-' + k);
      return { use: boxRef.current.querySelector('.pen--' + k), path, length: path.getTotalLength() };
    });
    let raf = 0;
    const tick = () => {
      let tip = null;
      for (const st of strokes) {
        const off = parseFloat(getComputedStyle(st.use).strokeDashoffset);
        if (off > 0.0005 && off < 1) tip = st.path.getPointAtLength((1 - off) * st.length);
      }
      nib.classList.toggle('is-on', !!tip);
      if (tip) nib.setAttribute('transform', 'translate(' + tip.x.toFixed(1) + ' ' + tip.y.toFixed(1) + ')');
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="intro" id="intro" aria-hidden="true" ref={boxRef}
      onAnimationStart={e => { if (isLift(e)) root.classList.add('intro-out'); }}
      onAnimationEnd={e => { if (isLift(e)) onEnd(); }}
    >
      <div className="intro__layer intro__layer--dark">
        <div className="intro__lock">
          <div className="intro__logo" id="introLogo" ref={logoRef}>
            <svg className="intro__write" viewBox="0 0 1275 641.5">
              <defs>
                <radialGradient id="nibGlow">
                  <stop offset="0" stopColor="#fff6c8" stopOpacity=".95"/>
                  <stop offset=".35" stopColor="#ffe033" stopOpacity=".4"/>
                  <stop offset="1" stopColor="#ffe033" stopOpacity="0"/>
                </radialGradient>
                {/* the pen: four strokes along the centre of the letters, drawn in writing order */}
                <mask id="introPen" maskUnits="userSpaceOnUse" x="0" y="0" width="1275" height="641.5">
                  {STROKES.map(k => <use key={k} className={'pen pen--' + k} href={'#pen-' + k}/>)}
                </mask>
              </defs>
              <g className="intro__inked" mask="url(#introPen)"><use className="intro__ink" href="#lm-logo"/></g>
              <g className="intro__nib" id="introNib" ref={nibRef}><circle className="intro__nib-halo" r="58"/><circle className="intro__nib-core" r="7"/></g>
            </svg>
            <span className="intro__tag">PRODUCTIONS</span>
          </div>
        </div>
      </div>
      <div className="intro__layer intro__layer--flood" id="introFlood" ref={floodRef}>
        <div className="intro__lock">
          <div className="intro__logo">
            <Logo />
            <span className="intro__tag intro__tag--still">PRODUCTIONS</span>
          </div>
        </div>
      </div>
    </div>
  );
}

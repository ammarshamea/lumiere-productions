import { useEffect, useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, reduced } from '../lib/env.js';
import { Arrow, Eyebrow } from './bits.jsx';
import HeroSignature from './HeroSignature.jsx';

// The wall of work behind the hero: three columns that drift, each listed twice so the loop has no seam.
const WALL = [[2, 8, 5, 11], [9, 4, 12, 1], [6, 10, 7, 3]];

// A light on the wall that follows the pointer, and drifts on its own when the pointer rests.
function useSpotlight(heroRef, wallRef) {
  useEffect(() => {
    const hero = heroRef.current, wall = wallRef.current;
    let tx = .5, ty = .42, x = tx, y = ty, lastMove = -1e9, visible = true, raf = 0;

    const paint = () => {
      wall.style.setProperty('--mx', (x * 100).toFixed(2) + '%');
      wall.style.setProperty('--my', (y * 100).toFixed(2) + '%');
    };
    const onMove = e => {
      if (e.pointerType === 'touch') return;
      const r = wall.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      lastMove = performance.now();
      if (reduced) { x = tx; y = ty; paint(); }
    };
    hero.addEventListener('pointermove', onMove);

    if (reduced) {
      paint();
      return () => hero.removeEventListener('pointermove', onMove);
    }

    const tick = now => {
      if (now - lastMove > 2400) {
        const s = now / 1000;
        tx = .5 + .30 * Math.sin(s * .42);
        ty = .5 + .24 * Math.sin(s * .29 + 1.3);
      }
      x += (tx - x) * .07;
      y += (ty - y) * .07;
      paint();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    let watch = null;
    if ('IntersectionObserver' in window) {
      watch = new IntersectionObserver(en => {
        visible = en[0].isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      });
      watch.observe(hero);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      hero.removeEventListener('pointermove', onMove);
      if (watch) watch.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [heroRef, wallRef]);
}

export default function Hero({ live }) {
  const { tr } = useLang();
  const heroRef = useRef(null), wallRef = useRef(null);
  useSpotlight(heroRef, wallRef);

  return (
    <header className="hero" id="top" ref={heroRef}>
      <div className="wall" id="wall" aria-hidden="true" ref={wallRef}>
        <div className="wall__tilt">
          {WALL.map((col, c) => (
            <div key={c} className={c === 1 ? 'wall__col wall__col--rev' : 'wall__col'}>
              {[...col, ...col].map((n, i) => <img key={i} src={asset('grid-' + n + '.jpg')} alt="" />)}
            </div>
          ))}
        </div>
        <div className="wall__dark"></div>
        <div className="wall__glow"></div>
      </div>

      <div className="hero__sigwrap">
        <HeroSignature live={live} />
      </div>

      <div className="wrap hero__inner">
        <Eyebrow className="rise" style={{ '--i': 0 }}>{tr('إنتاج إبداعي وتسويق · دمشق', 'Creative production & marketing · Damascus')}</Eyebrow>
        <h1 className="hero__title rise" style={{ '--i': 1 }}>
          {tr(<>نضع علامتك <em>في الضوء</em></>, <>We put your brand <em>in the light</em></>)}
        </h1>
        <p className="hero__sub rise" style={{ '--i': 2 }}>
          {tr(
            'استوديو إبداعي وتسويقي متكامل: هوية بصرية، إعلانات مدفوعة، سوشال ميديا، مواقع وتطبيقات، SEO، وتصوير فوتوغرافي وفيديو. كل ذلك تحت سقف واحد.',
            'A full-service creative and marketing studio: brand identity, paid advertising, social media, websites and apps, SEO, photography and video. All under one roof.'
          )}
        </p>
        <div className="hero__cta rise" style={{ '--i': 3 }}>
          <a className="btn btn--light" href="#contact"><span>{tr('اطلب عرض سعر', 'Get a quote')}</span><Arrow /></a>
          <a className="btn btn--ghost" href="#services"><span>{tr('تصفّح الخدمات', 'Browse the services')}</span></a>
        </div>
        <dl className="hero__facts rise" style={{ '--i': 4 }}>
          <div><dt>08</dt><dd>{tr('خدمات متكاملة', 'integrated services')}</dd></div>
          <div><dt>24</dt><dd>{tr('علامة تجارية وثقت بنا', 'brands that trusted us')}</dd></div>
          <div><dt>15.1K</dt><dd>{tr('عميل محتمل من حملة Google Ads واحدة', 'leads from one Google Ads campaign')}</dd></div>
        </dl>
      </div>
      <p className="hero__hint" aria-hidden="true"><span className="hero__hint-ring"></span><span>{tr('حرّك المؤشّر لتُضيء الأعمال', 'Move the cursor to light up the work')}</span></p>
    </header>
  );
}

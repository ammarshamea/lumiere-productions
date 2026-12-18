import { useEffect, useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, reduced, root } from '../lib/env.js';
import { WORK } from '../data.js';
import { rise, useMotion } from '../lib/motion.js';
import { Arrow, Eyebrow, Play } from './bits.jsx';

// The gallery is a native sideways scroller: touch and trackpads scroll it as they are,
// arrow keys step it one project at a time, and a mouse gets to drag it.
function useGallery(galRef) {
  useEffect(() => {
    const gal = galRef.current;

    // dir: 1 next, -1 previous, 0 settle on the nearest project
    const step = dir => {
      const items = Array.from(gal.querySelectorAll('.gal__item'));
      if (!items.length) return;
      const rtl = root.dir === 'rtl';
      const box = gal.getBoundingClientRect();
      const edge = rtl ? box.right : box.left;
      let cur = 0, best = Infinity;
      items.forEach((it, i) => {
        const r = it.getBoundingClientRect();
        const d = Math.abs((rtl ? r.right : r.left) - edge);
        if (d < best) { best = d; cur = i; }
      });
      const next = Math.max(0, Math.min(items.length - 1, cur + dir));
      // move the row only, never the page: bring that project's leading edge to the gutter
      const r = items[next].getBoundingClientRect(), gutter = parseFloat(getComputedStyle(gal).paddingInlineStart) || 0;
      const by = rtl ? r.right - box.right + gutter : r.left - box.left - gutter;
      gal.scrollBy({ left: by, behavior: reduced ? 'auto' : 'smooth' });
    };

    const onKey = e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const forward = (e.key === 'ArrowRight') !== (root.dir === 'rtl');
      step(forward ? 1 : -1);
    };

    let down = false, moved = false, x0 = 0, s0 = 0, freeTimer = 0;
    const onDown = e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; x0 = e.clientX; s0 = gal.scrollLeft;
    };
    const onMove = e => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; clearTimeout(freeTimer); gal.classList.add('is-drag', 'is-free'); }
      gal.scrollLeft = s0 - dx;
    };
    const onDrop = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      gal.classList.remove('is-drag');
      step(0);                                    // glide to the nearest project, then let snapping back in
      freeTimer = setTimeout(() => gal.classList.remove('is-free'), 650);
    };
    const noDrag = e => e.preventDefault();

    gal.addEventListener('keydown', onKey);
    gal.addEventListener('pointerdown', onDown);
    gal.addEventListener('dragstart', noDrag);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onDrop);
    window.addEventListener('pointercancel', onDrop);
    return () => {
      clearTimeout(freeTimer);
      gal.classList.remove('is-drag', 'is-free');
      gal.removeEventListener('keydown', onKey);
      gal.removeEventListener('pointerdown', onDown);
      gal.removeEventListener('dragstart', noDrag);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onDrop);
      window.removeEventListener('pointercancel', onDrop);
    };
  }, [galRef]);
}

export default function Work() {
  const { t, tr } = useLang();
  const secRef = useRef(null), galRef = useRef(null);
  useGallery(galRef);
  useMotion(secRef, () => {
    rise('.sec__head .eyebrow, .sec__head h2', '.sec__head');
    rise('.gal__item', '.gal', { y: 64, stagger: .08, start: 'top 80%' });
    rise('.reel', '.reel', { y: 56, duration: 1.1, start: 'top 90%' });
  });

  return (
    <section className="sec sec--ink work" id="work" ref={secRef}>
      <div className="wrap">
        <header className="sec__head">
          <div>
            <Eyebrow>{tr('الأعمال', 'Work')}</Eyebrow>
            <h2>{tr(<>أعمال <em>نفخر بها</em></>, <>Work we are <em>proud of</em></>)}</h2>
          </div>
        </header>
      </div>
      <div className="gal" id="gal" tabIndex={0} aria-label="Projects" ref={galRef}>
        {WORK.map(w => (
          <article className="gal__item" key={w.img}>
            <div className="gal__fig"><img src={asset(w.img)} alt={t(w.name)} loading="lazy" width="1000" height="1276" /></div>
            <div className="gal__meta"><span className="gal__cat">{t(w.cat)}</span>{t(w.place) ? <span>{t(w.place)}</span> : null}</div>
            <h3>{t(w.name)}</h3>
            <p>{t(w.desc)}</p>
          </article>
        ))}
      </div>

      <div className="wrap">
        <a className="reel" href="https://vimeo.com/1006558350" target="_blank" rel="noopener">
          <img src={asset('video-thumb.jpg')} alt="" loading="lazy" width="1500" height="844" />
          <span className="reel__shade"></span>
          <span className="reel__play" aria-hidden="true"><Play /></span>
          <span className="reel__text">
            <span className="reel__kicker"><span>{tr('فيلم', 'Film')}</span> · 05:00</span>
            <span className="reel__title">Apice</span>
            <span className="reel__go"><span>{tr('شاهده على Vimeo', 'Watch on Vimeo')}</span><Arrow /></span>
          </span>
        </a>
      </div>
    </section>
  );
}

import { useLayoutEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { asset, pad, reduced } from '../lib/env.js';
import { rise, useMotion } from '../lib/motion.js';
import { LABELS, SERVICES } from '../data.js';
import { Arrow, Cross, Eyebrow } from './bits.jsx';

/* A mosaic of cards; a card grows into a sheet with everything about that
   service, and the sheet folds back into the card it came from. */

const wrapIndex = i => ((i % SERVICES.length) + SERVICES.length) % SERVICES.length;

const Pic = ({ s }) => <img src={asset(s.img)} alt="" style={s.pos ? { objectPosition: s.pos } : undefined} />;

function List({ kind, items }) {
  const { t } = useLang();
  const Tag = kind === 'steps' ? 'ol' : 'ul';
  return (
    <div className={'sv-list is-' + kind}>
      <h4>{t(LABELS[kind])}</h4>
      <Tag>{items.map((x, i) => <li key={i}>{t(x)}</li>)}</Tag>
    </div>
  );
}

// The full detail of one service: what the sheet shows.
function Sheet({ index, onStep, onClose, onPick, closeRef, stepRefs }) {
  const { t, tr } = useLang();
  const s = SERVICES[index];
  return (
    <>
      <figure className="bento__fig"><Pic s={s} /></figure>
      <div className="bento__info">
        <div className="sheet__head">
          <p className="sheet__num"><b>{pad(index + 1)}</b><span> / {pad(SERVICES.length)}</span></p>
          <div className="sheet__nav">
            <button className="sheet-btn" type="button" ref={el => { stepRefs.current[-1] = el; }} onClick={() => onStep(-1)} aria-label={tr('الخدمة السابقة', 'Previous service')}><Arrow back /></button>
            <button className="sheet-btn" type="button" ref={el => { stepRefs.current[1] = el; }} onClick={() => onStep(1)} aria-label={tr('الخدمة التالية', 'Next service')}><Arrow /></button>
            <button className="sheet-btn" type="button" ref={closeRef} onClick={onClose} aria-label={tr('العودة إلى كل الخدمات', 'Back to all services')}><Cross /></button>
          </div>
        </div>
        <div><h3>{t(s.name)}</h3><p className="sheet__tag">{t(s.tag)}</p></div>
        <div className="sv-lists">
          {s.steps
            ? <List kind="steps" items={s.steps} />
            : <><List kind="offer" items={s.offer} />{s.gain && <List kind="gain" items={s.gain} />}</>}
        </div>
        <a className="btn btn--light" href="#contact" onClick={() => onPick(s.id)}><span>{t(LABELS.quote)}</span><Arrow /></a>
      </div>
    </>
  );
}

export default function Services({ onPick }) {
  const { t, tr } = useLang();
  const [index, setIndex] = useState(null);     // the service in the sheet; kept after closing, so the sheet folds away with its content
  const [open, setOpen] = useState(false);
  const secRef = useRef(null), bentoRef = useRef(null), sheetRef = useRef(null), closeRef = useRef(null);
  const cardRefs = useRef([]), stepRefs = useRef({});
  const focusNext = useRef(null);               // where the keyboard goes once the change is on screen

  // the heading comes up, then the cards one after another
  useMotion(secRef, () => {
    rise('.sec__head > *', '.sec__head');
    rise('.bento__card', '.bento', { y: 56, scale: .96, stagger: .07, start: 'top 78%' });
  });

  // The rectangle of a card inside the mosaic, handed to site.css as the sheet's clip.
  function clipTo(card) {
    const sheet = sheetRef.current;
    const b = bentoRef.current.getBoundingClientRect(), c = card.getBoundingClientRect();
    sheet.style.setProperty('--ct', (c.top - b.top).toFixed(1) + 'px');
    sheet.style.setProperty('--cr', (b.right - c.right).toFixed(1) + 'px');
    sheet.style.setProperty('--cb', (b.bottom - c.bottom).toFixed(1) + 'px');
    sheet.style.setProperty('--cl', (c.left - b.left).toFixed(1) + 'px');
    return b;
  }

  function openSheet(i) {
    const sheet = sheetRef.current;
    // start the opening from the pressed card's own rectangle, not from wherever the sheet last folded to
    sheet.style.transition = 'none';
    const b = clipTo(cardRefs.current[i]);
    void sheet.offsetWidth;
    sheet.style.transition = '';
    focusNext.current = 'close';
    setIndex(i);
    setOpen(true);
    if (b.top < 80 || b.top > window.innerHeight * .45) {
      window.scrollTo({ top: window.scrollY + b.top - 96, behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function closeSheet() {
    if (!open) return;
    clipTo(cardRefs.current[index]);
    focusNext.current = 'card';
    setOpen(false);
  }

  function step(dir) {
    focusNext.current = dir;                     // the pressed arrow is redrawn with the next service: keep focus on it
    setIndex(i => wrapIndex(i + dir));
  }

  useLayoutEffect(() => {
    const to = focusNext.current;
    focusNext.current = null;
    const el = to === 'close' ? closeRef.current : to === 'card' ? cardRefs.current[index] : to ? stepRefs.current[to] : null;
    if (el) el.focus({ preventScroll: true });
  }, [open, index]);

  return (
    <section className="sec sec--paper services" id="services" ref={secRef}>
      <div className="wrap">
        <header className="sec__head">
          <Eyebrow>{tr('الخدمات', 'Services')}</Eyebrow>
          <h2>{tr(<>ثماني خدمات، <em>فريق واحد</em></>, <>Eight services, <em>one team</em></>)}</h2>
          <p className="sec__lead">{tr('من الفكرة الأولى حتى آخر إعلان: كل ما تحتاجه علامتك لتُرى وتُختار.', 'From the first idea to the last ad: everything your brand needs to be seen and chosen.')}</p>
        </header>
        <div className="svc-view" id="svcView" onKeyDown={e => { if (e.key === 'Escape' && open) closeSheet(); }}>
          <div className={open ? 'bento is-open' : 'bento'} ref={bentoRef}>
            <div className="bento__cards" inert={open}>
              {SERVICES.map((s, i) => (
                <button key={s.id} className="bento__card" type="button" ref={el => { cardRefs.current[i] = el; }} onClick={() => openSheet(i)}>
                  <Pic s={s} />
                  <span className="bento__n">{pad(i + 1)}</span><span className="bento__name">{t(s.name)}</span><span className="bento__tag">{t(s.tag)}</span>
                  <span className="bento__more" aria-hidden="true"><Arrow /></span>
                </button>
              ))}
            </div>
            <div className="bento__sheet" id="bentoSheet" ref={sheetRef}>
              {/* a new key for each service, so its picture and text make their entrance again */}
              {index !== null && (
                <Sheet key={index} index={index} onStep={step} onClose={closeSheet} onPick={onPick} closeRef={closeRef} stepRefs={stepRefs} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

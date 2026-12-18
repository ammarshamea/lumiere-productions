import { useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { rise, useMotion } from '../lib/motion.js';
import { Logo, Play } from './bits.jsx';

const LINKS = [
  ['services', 'الخدمات', 'Services'],
  ['results', 'النتائج', 'Results'],
  ['work', 'الأعمال', 'Work'],
  ['why', 'لماذا نحن', 'Why us'],
  ['contact', 'تواصل', 'Contact'],
];

export default function Footer({ onReplay }) {
  const { tr } = useLang();
  const ref = useRef(null);
  useMotion(ref, () => {
    rise('.foot__grid > *', ref.current, { y: 24, start: 'top 96%' });
  });

  return (
    <footer className="foot" ref={ref}>
      <div className="wrap foot__grid">
        <Logo className="foot__logo" role="img" aria-label="Lumière" />
        <ul className="foot__links">
          {LINKS.map(([id, ar, english]) => <li key={id}><a href={'#' + id}>{tr(ar, english)}</a></li>)}
        </ul>
        <button className="foot__replay" id="replayBtn" type="button" onClick={onReplay}><Play /><span>{tr('أعد عرض المقدّمة', 'Replay the intro')}</span></button>
        <p className="foot__copy"><span dir="ltr">© 2026 Lumière Productions</span> <span aria-hidden="true">·</span> <span>{tr('دمشق، سوريا', 'Damascus, Syria')}</span></p>
      </div>
    </footer>
  );
}

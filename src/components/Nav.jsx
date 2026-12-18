import { useEffect, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { Logo } from './bits.jsx';

const LINKS = [
  ['services', 'الخدمات', 'Services'],
  ['results', 'النتائج', 'Results'],
  ['work', 'الأعمال', 'Work'],
  ['why', 'لماذا نحن', 'Why us'],
  ['voices', 'العملاء', 'Clients'],
];
// the parts of the page the nav follows as it scrolls
const SPY = ['top', 'services', 'results', 'work', 'why', 'voices', 'contact'];

export default function Nav() {
  const { en, tr, toggle } = useLang();
  const [stuck, setStuck] = useState(false);
  const [here, setHere] = useState('top');

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setHere(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SPY.forEach(id => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  return (
    <nav className={stuck ? 'nav is-stuck' : 'nav'} id="nav" aria-label="Main">
      <a className="nav__logo" href="#top" aria-label="Lumière Productions">
        <Logo role="img" aria-label="Lumière" />
      </a>
      <ul className="nav__links">
        {LINKS.map(([id, ar, english]) => (
          <li key={id}><a className={here === id ? 'is-on' : undefined} href={'#' + id}>{tr(ar, english)}</a></li>
        ))}
      </ul>
      <div className="nav__end">
        <button
          className="nav__lang" id="langBtn" type="button" onClick={toggle}
          aria-label={en ? 'التبديل إلى العربية' : 'Switch language to English'}
        >{en ? 'ع' : 'EN'}</button>
        <a className="btn btn--light btn--sm" href="#contact"><span>{tr('اطلب عرض سعر', 'Get a quote')}</span></a>
      </div>
    </nav>
  );
}

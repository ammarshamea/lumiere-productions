import { useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { drift, rise, useMotion } from '../lib/motion.js';
import { asset } from '../lib/env.js';
import { VOICES } from '../data.js';
import { Eyebrow } from './bits.jsx';

const PILLARS = [
  { title: ['تصوير استثنائي', 'Exceptional photography'], text: ['نُبرز الجمال والإحساس في كل لحظة.', 'Highlighting the beauty and emotion in each moment.'] },
  { title: ['تصميم مبتكر', 'Innovative design'], text: ['مصنوع ليرتقي بالهوية البصرية لعلامتك.', "Crafted to elevate your brand's visual identity."] },
  { title: ['تسويق استراتيجي', 'Strategic marketing'], text: ['حلول تسويقية تلامس جمهورك.', 'Marketing solutions that resonate with your audience.'] },
];

export default function Why() {
  const { t, tr } = useLang();
  const ref = useRef(null);
  useMotion(ref, () => {
    rise('.why__text > .eyebrow, .why__text > h2', '.why__text');
    rise('.pillars li', '.pillars', { y: 30, stagger: .12 });
    rise('.why__art', '.why__art', { y: 60, duration: 1.1, start: 'top 85%' });
    // the two pictures drift past each other as the page scrolls
    drift('.why__img--a', '.why__art', 34, -34);
    drift('.why__img--b', '.why__art', -22, 22);
    rise('.voices > .eyebrow, .voice', '.voices', { stagger: .1 });
  });

  return (
    <section className="sec sec--paper why" id="why" ref={ref}>
      <div className="wrap why__grid">
        <div className="why__text">
          <Eyebrow>{tr('لماذا Lumière', 'Why Lumière')}</Eyebrow>
          <h2>{tr(<>نُفصّل الاستراتيجية <em>على مقاس النجاح</em></>, <>We fit strategy <em>to success</em></>)}</h2>
          <ul className="pillars">
            {PILLARS.map((p, i) => (
              <li key={i}>
                <h3>{t(p.title)}</h3>
                <p>{t(p.text)}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="why__art" aria-hidden="true">
          <img className="why__img why__img--a" src={asset('hero-1.jpg')} alt="" loading="lazy" width="593" height="928" />
          <img className="why__img why__img--b" src={asset('hero-2.jpg')} alt="" loading="lazy" width="593" height="928" />
        </div>
      </div>

      <div className="wrap voices" id="voices">
        <Eyebrow>{tr('آراء العملاء', 'What clients say')}</Eyebrow>
        <div className="voices__grid" id="voicesGrid">
          {VOICES.map(v => (
            <figure className="voice" key={v.img}>
              <blockquote>{t(v.text)}</blockquote>
              <figcaption>
                <img src={asset(v.img)} alt="" loading="lazy" width="360" height="360" />
                <div><div className="voice__name">{t(v.name)}</div><div className="voice__role">{t(v.role)}</div></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

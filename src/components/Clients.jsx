import { useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { rise, useMotion } from '../lib/motion.js';
import { asset, reduced } from '../lib/env.js';
import { CLIENT_LOGOS } from '../data.js';

const LOGOS = Array.from({ length: CLIENT_LOGOS }, (_, i) => 'client-' + (i + 1) + '.png');
// the row is laid out twice so the marquee loops without a seam; with reduced motion it is a still, wrapped row
const ROW = reduced ? LOGOS : [...LOGOS, ...LOGOS];

export default function Clients() {
  const { tr } = useLang();
  const ref = useRef(null);
  useMotion(ref, () => {
    rise('.clients__title, .marquee', ref.current, { y: 24, start: 'top 92%' });
  });

  return (
    <section className="clients" aria-labelledby="clientsTitle" ref={ref}>
      <div className="wrap clients__head">
        <h2 className="clients__title" id="clientsTitle">{tr('علامات وثقت بنا', 'Brands that trusted us')}</h2>
      </div>
      <div className="marquee" id="marquee">
        <div className="marquee__track" id="marqueeTrack">
          {ROW.map((name, i) => <img key={i} src={asset(name)} alt="" width="150" height="150" />)}
        </div>
      </div>
    </section>
  );
}

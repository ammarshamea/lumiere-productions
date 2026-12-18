import { useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { countUp, rise, useMotion } from '../lib/motion.js';
import { asset } from '../lib/env.js';
import { Eyebrow } from './bits.jsx';

// Two paid campaigns, with the figures as they appeared on the ad dashboards. Texts are [Arabic, English].
const DH = ['درهم', 'dh'], SAR = ['ريال', 'SAR'];
const CASES = [
  {
    id: 'google',
    chip: () => 'Google Ads · B2B',
    title: ['حملة غيّرت طريقة جذب العملاء لشركة معدّات صناعية', 'Transforming B2B lead generation for an industrial equipment company'],
    text: [
      'شركة متوسّطة الحجم متخصّصة بالمعدّات الصناعية كانت تعاني من قلّة العملاء المحتملين وارتفاع كلفة الوصول إليهم. خلال ستة أشهر أدرنا لها حملة رقمية تستهدف صنّاع القرار مباشرة.',
      'A mid-sized industrial equipment company struggled with low lead volumes and high acquisition costs. Over six months we ran a digital-first campaign aimed straight at decision-makers.',
    ],
    ticks: [
      ['حملات مقسّمة حسب القطاع وحجم الشركة', 'Campaigns segmented by industry and company size'],
      ['بحث كلمات مفتاحية مع استبعاد الزيارات غير المفيدة', 'Keyword research, with negative keywords to filter irrelevant traffic'],
      ['إعلانات وصفحات هبوط مخصّصة لكل قطاع', 'Ad copy and landing pages tailored to each segment'],
      ['تتبّع متقدّم لكل تحويل وتحسين مستمر', 'Advanced conversion tracking and real-time optimisation'],
    ],
    stats: [
      { num: '327K', label: ['نقرة', 'clicks'] },
      { num: '15.1K', label: ['عميل محتمل', 'contacts generated'] },
      { num: '36.43', unit: DH, label: ['كلفة التحويل الواحد', 'cost per conversion'] },
      { num: '552K', unit: DH, label: ['إجمالي الإنفاق في ستة أشهر', 'total spend over six months'] },
    ],
    proof: { img: 'ads-google.png', width: 1427, height: 596, cap: ['لقطة من لوحة Google Ads للحملة', "Screenshot from the campaign's Google Ads dashboard"] },
  },
  {
    id: 'meta',
    chip: tr => <><span dir="ltr">Meta Ads</span><span aria-hidden="true">·</span><span>{tr('السوق السعودي', 'Saudi market')}</span></>,
    title: ['قصة نجاح إعلانية في السوق السعودي', 'An advertising success story in the Saudi market'],
    text: [
      'بدأت الحملة بوصول واسع وتحويل ضعيف لأن الاستهداف كان عامّاً. أعدنا تحليل الجمهور وخصّصنا المحتوى واختبرنا الصيغ باستمرار، حتى صار واحد من كل خمسة عملاء محتملين عميلاً فعلياً.',
      'The campaign began with broad reach and weak conversion because targeting was too general. We re-analysed the audience, tailored the content and kept testing formats until one in five leads became a customer.',
    ],
    ticks: [
      ['تحليل مفصّل للجمهور حسب العمر والمنطقة', 'Detailed audience analysis by age group and location'],
      ['رسائل وتصاميم إعلانية مخصّصة لهذا الجمهور', 'Ad messaging and visuals tailored to that audience'],
      ['اختبارات A/B وتحسين طوال الحملة', 'A/B testing and optimisation throughout the campaign'],
    ],
    stats: [
      { num: '4,637', label: ['عميل محتمل', 'leads acquired'] },
      { num: '24.51', unit: SAR, label: ['كلفة العميل المحتمل', 'cost per lead'] },
      { num: '20%', label: ['معدّل التحويل بعد التحسين', 'conversion rate after optimisation'] },
      { num: '927', label: ['عميل فعلي', 'actual customers'] },
      { num: '122.58', unit: SAR, label: ['كلفة اكتساب العميل', 'cost per customer'] },
      { num: '113,644', unit: SAR, label: ['إجمالي الميزانية', 'total budget spent'] },
    ],
    proof: { img: 'ads-meta.png', width: 1582, height: 657, cap: ['لقطة من مدير إعلانات Meta', 'Screenshot from Meta Ads Manager'] },
  },
];

export default function Results() {
  const { t, tr } = useLang();
  const ref = useRef(null);
  // each campaign: its story comes up, then its figures, which count up to what they say
  useMotion(ref, section => {
    rise('.sec__head > *', '.sec__head');
    const restore = [];
    section.querySelectorAll('.case').forEach(c => {
      const data = c.querySelector('.case__data');
      rise(c.querySelectorAll('.case__text > *'), c.querySelector('.case__text'), { y: 34, stagger: .08 });
      rise(c.querySelectorAll('.stats > div, .proof'), data, { y: 30, stagger: .07 });
      c.querySelectorAll('.num').forEach((num, i) => restore.push(countUp(num, data, i * .07)));
    });
    return () => restore.forEach(put => put());
  });

  return (
    <section className="sec sec--light results" id="results" ref={ref}>
      <div className="wrap">
        <header className="sec__head">
          <Eyebrow>{tr('النتائج', 'Results')}</Eyebrow>
          <h2>{tr(<>حملات تُقاس <em>بالأرقام</em></>, <>Campaigns measured <em>in numbers</em></>)}</h2>
          <p className="sec__lead">{tr('حملتان مدفوعتان أدرناهما، بالأرقام كما ظهرت في لوحات الإعلانات.', 'Two paid campaigns we ran, with the figures as they appeared on the ad dashboards.')}</p>
        </header>

        {CASES.map(c => (
          <article className="case" key={c.id}>
            <div className="case__text">
              <p className="chip" dir={c.id === 'google' ? 'ltr' : undefined}>{c.chip(tr)}</p>
              <h3>{t(c.title)}</h3>
              <p>{t(c.text)}</p>
              <ul className="ticks">
                {c.ticks.map((x, i) => <li key={i}>{t(x)}</li>)}
              </ul>
            </div>
            <div className="case__data">
              <dl className={c.stats.length === 6 ? 'stats stats--six' : 'stats'}>
                {c.stats.map(s => (
                  <div key={s.num}>
                    <dt><span className="num">{s.num}</span>{s.unit && <span className="unit">{t(s.unit)}</span>}</dt>
                    <dd>{t(s.label)}</dd>
                  </div>
                ))}
              </dl>
              <figure className="proof">
                <img src={asset(c.proof.img)} alt="" loading="lazy" width={c.proof.width} height={c.proof.height} />
                <figcaption>{t(c.proof.cap)}</figcaption>
              </figure>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

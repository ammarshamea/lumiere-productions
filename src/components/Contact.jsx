import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { reduced } from '../lib/env.js';
import { loadDraft, saveDraft } from '../lib/draft.js';
import { rise, useMotion } from '../lib/motion.js';
import { LABELS, SERVICES } from '../data.js';
import { Arrow, Eyebrow } from './bits.jsx';

/* Quote request: nothing is sent from this page. It prepares a message the
   visitor copies or opens in their own email app. */

const MAIL = 'info@lumiereproductions.co';

export default function Contact({ service, setService }) {
  const { en, t, tr } = useLang();
  const [form, setForm] = useState(() => ({ biz: '', site: '', email: '', phone: '', ...loadDraft().form }));
  const [sent, setSent] = useState(null);        // the answers as they stood when the request was prepared
  const [status, setStatus] = useState('');      // '', 'copied' or 'manual'
  const secRef = useRef(null), outRef = useRef(null), preRef = useRef(null);

  useMotion(secRef, () => {
    rise('.contact__text > .eyebrow, .contact__text > h2, .contact__text > .sec__lead, .reach > div', '.contact__text', { stagger: .07 });
    rise('.quote', '.quote', { y: 60, duration: 1.1, start: 'top 88%' });
  });

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  useEffect(() => { saveDraft({ form, service }); }, [form, service]);

  // The message, in the language the page is in now.
  const request = useMemo(() => {
    if (!sent) return null;
    const picked = sent.service === 'several' ? t(LABELS.several) : sent.service ? t(SERVICES.find(s => s.id === sent.service).name) : '';
    const rows = [
      [en ? 'Business' : 'اسم النشاط', sent.biz],
      [en ? 'Service' : 'الخدمة', picked],
      [en ? 'Website' : 'الموقع', sent.site],
      [en ? 'Email' : 'البريد', sent.email],
      [en ? 'Phone' : 'الهاتف', sent.phone],
    ].filter(r => r[1]);
    const text = (en
      ? 'Hello Lumière team,\nI would like a quote.\n\n'
      : 'مرحباً فريق Lumière،\nأرغب بالحصول على عرض سعر.\n\n') +
      rows.map(r => r[0] + ': ' + r[1]).join('\n');
    const subject = (en ? 'Quote request: ' : 'طلب عرض سعر: ') + sent.biz;
    return { text, href: 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text) };
  }, [sent, en, t]);

  function submit(e) {
    e.preventDefault();
    setSent({ biz: form.biz.trim(), site: form.site.trim(), email: form.email.trim(), phone: form.phone.trim(), service });
    setStatus('');
  }

  // bring the prepared message into view each time it is (re)made
  useEffect(() => {
    if (sent) outRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
  }, [sent]);

  function copy() {
    const manual = () => {
      const range = document.createRange();
      range.selectNodeContents(preRef.current);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      setStatus('manual');
    };
    try { navigator.clipboard.writeText(request.text).then(() => setStatus('copied'), manual); } catch (err) { manual(); }
  }

  const statusText = status === 'copied'
    ? tr('تم النسخ. الصقه في رسالة إلى ' + MAIL, 'Copied. Paste it into an email to ' + MAIL)
    : status === 'manual'
      ? tr('تعذّر النسخ تلقائياً. النص محدَّد الآن: انسخه بـ Ctrl+C.', 'Copying was blocked. The text is selected: copy it with Ctrl+C.')
      : '';

  return (
    <section className="sec sec--ink contact" id="contact" ref={secRef}>
      <div className="wrap contact__grid">
        <div className="contact__text">
          <Eyebrow>{tr('تواصل معنا', 'Contact')}</Eyebrow>
          <h2>{tr(<>لنُخرج علامتك <em>إلى الضوء</em></>, <>Let's bring your brand <em>into the light</em></>)}</h2>
          <p className="sec__lead">{tr('أخبرنا عن نشاطك والخدمة التي تحتاجها، ونعود إليك بعرض سعر.', 'Tell us about your business and the service you need. We will come back with a quote.')}</p>
          <dl className="reach">
            <div><dt>{tr('البريد', 'Email')}</dt><dd><a href={'mailto:' + MAIL} dir="ltr">{MAIL}</a></dd></div>
            <div><dt>{tr('الهاتف', 'Phone')}</dt><dd><a href="tel:+963997861786" dir="ltr">+963 997 861 786</a></dd></div>
            <div><dt>{tr('العنوان', 'Address')}</dt><dd>{tr('دمشق، سوريا', 'Damascus, Syria')}</dd></div>
            <div><dt>{tr('تابعنا', 'Follow')}</dt><dd className="reach__social"><a href="https://www.instagram.com/lumiere.productions/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/Lumiere.Productions.SY" target="_blank" rel="noopener">Facebook</a></dd></div>
          </dl>
        </div>

        <form className="quote" id="quoteForm" onSubmit={submit}>
          <h3 className="quote__title">{tr('طلب عرض سعر', 'Request a quote')}</h3>
          <div className="field">
            <label htmlFor="qBiz">{tr('اسم نشاطك التجاري', 'Your business name')}</label>
            <input id="qBiz" name="biz" type="text" autoComplete="organization" required value={form.biz} onChange={change} />
          </div>
          <div className="field">
            <label htmlFor="qService">{tr('الخدمة التي تهمّك', 'Service you are interested in')}</label>
            <select id="qService" name="service" value={service} onChange={e => setService(e.target.value)}>
              <option value="">{t(LABELS.choose)}</option>
              {SERVICES.map(s => <option key={s.id} value={s.id}>{t(s.name)}</option>)}
              <option value="several">{t(LABELS.several)}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="qSite">{tr('موقع شركتك (اختياري)', 'Your company website (optional)')}</label>
            <input id="qSite" name="site" type="text" inputMode="url" dir="ltr" placeholder="example.com" value={form.site} onChange={change} />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="qEmail">{tr('بريدك الإلكتروني', 'Your email')}</label>
              <input id="qEmail" name="email" type="email" autoComplete="email" dir="ltr" required value={form.email} onChange={change} />
            </div>
            <div className="field">
              <label htmlFor="qPhone">{tr('رقم هاتفك', 'Your phone number')}</label>
              <input id="qPhone" name="phone" type="tel" autoComplete="tel" dir="ltr" value={form.phone} onChange={change} />
            </div>
          </div>
          <button className="btn btn--ink" type="submit"><span>{tr('جهّز طلبي', 'Prepare my request')}</span><Arrow /></button>

          <div className="quote__out" id="quoteOut" hidden={!request} ref={outRef}>
            <p className="quote__note">{tr('طلبك جاهز. انسخه وأرسله إلى ' + MAIL + '، أو افتحه في تطبيق البريد.', 'Your request is ready. Copy it and send it to ' + MAIL + ', or open it in your email app.')}</p>
            <pre id="quoteText" ref={preRef}>{request ? request.text : ''}</pre>
            <div className="quote__actions">
              <button className="btn btn--ink btn--sm" id="quoteCopy" type="button" onClick={copy}><span>{tr('انسخ الرسالة', 'Copy the message')}</span></button>
              <a className="btn btn--line btn--sm" id="quoteMail" href={request ? request.href : 'mailto:' + MAIL}><span>{tr('افتح في تطبيق البريد', 'Open in email app')}</span></a>
            </div>
            <p className="quote__status" id="quoteStatus" role="status">{statusText}</p>
          </div>
        </form>
      </div>
    </section>
  );
}

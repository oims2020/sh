import { FormEvent, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function ContactMapSection() {
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('طلب مسبق من الفرع');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedText, setSubmittedText] = useState('');

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.phoneDisplay);
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 2400);
    } catch {
      setPhoneCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setError('يرجى إدخال الاسم بشكل صحيح.');
      return;
    }
    if (!/^[0-9+\s-]{8,16}$/.test(cleanPhone)) {
      setError('يرجى إدخال رقم جوال صحيح للتواصل.');
      return;
    }
    if (cleanMsg.length < 5) {
      setError('يرجى كتابة تفاصيل الطلب أو الاستفسار.');
      return;
    }

    setError('');
    const formatted = [
      `استفسار جديد عبر موقع ${RESTAURANT_INFO.nameAr}`,
      `الاسم: ${cleanName}`,
      `رقم الجوال: ${cleanPhone}`,
      `نوع الطلب: ${topic}`,
      `التفاصيل: ${cleanMsg}`,
    ].join('\n');

    setSubmittedText(formatted);
  };

  const whatsappUrl = submittedText
    ? `${RESTAURANT_INFO.whatsappBase}?text=${encodeURIComponent(submittedText)}`
    : RESTAURANT_INFO.whatsappBase;

  return (
    <section id="contact" className="section-pad section-beige">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">تواصل معنا والموقع</span>
          <h2 className="section-title">نخدمكم في {RESTAURANT_INFO.districtAr}</h2>
          <p className="section-lead">
            يسعدنا تواصلكم للاستفسار عن الأصناف والأسعار اليومية وتجهيز الطلبات
            المسبقة أو طلبات المناسبات في مدينة جدة.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-info-list">
              <div className="contact-info-row">
                <div className="contact-info-left">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-label">رقم الهاتف المعتمد</span>
                    <a href={RESTAURANT_INFO.phoneTel} className="contact-value ltr-phone">
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleCopyPhone}
                  >
                    {phoneCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{phoneCopied ? 'تم النسخ' : 'نسخ الرقم'}</span>
                  </button>
                  <a href={RESTAURANT_INFO.phoneTel} className="btn btn-primary btn-sm">
                    اتصل الآن
                  </a>
                </div>
              </div>

              <div className="contact-info-row">
                <div className="contact-info-left">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-label">الموقع</span>
                    <span className="contact-value">
                      {RESTAURANT_INFO.districtAr} — {RESTAURANT_INFO.cityAr}
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-info-row">
                <div className="contact-info-left">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <span className="contact-label">ساعات العمل</span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--ink-body)' }}>
                      {RESTAURANT_INFO.hoursNoteAr}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {submittedText ? (
              <div className="form-success-box" role="status">
                <strong style={{ display: 'block', marginBottom: '0.4rem' }}>
                  تم تجهيز رسالتك بنجاح
                </strong>
                <p style={{ margin: '0 0 0.9rem', fontSize: '0.9rem' }}>
                  لضمان الرد الفوري دون خادم بريد خلفي، يمكنك إرسال الرسالة مباشرة عبر
                  واتساب أو الاتصال بنا على{' '}
                  <span className="ltr-phone">{RESTAURANT_INFO.phoneDisplay}</span>.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    إرسال عبر واتساب
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setSubmittedText('');
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                  >
                    إرسال استفسار جديد
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
                <h3 style={{ margin: '0 0 0.2rem', fontSize: '1.15rem', color: 'var(--ink-heading)' }}>
                  نموذج استفسار وطلب تجهيز
                </h3>

                <div className="form-row-2">
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      الاسم الكامل
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="field-control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="الاسم"
                      required
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-phone" className="field-label">
                      رقم الجوال
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="field-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-topic" className="field-label">
                    موضوع التواصل
                  </label>
                  <select
                    id="contact-topic"
                    className="field-control"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="طلب مسبق من الفرع">طلب مسبق من الفرع</option>
                    <option value="استفسار عن الأسعار والأصناف">
                      استفسار عن الأسعار والأصناف
                    </option>
                    <option value="طلبات مجموعات ومناسبات">
                      طلبات مجموعات ومناسبات
                    </option>
                    <option value="ملاحظات واقتراحات">ملاحظات واقتراحات</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    تفاصيل الرسالة
                  </label>
                  <textarea
                    id="contact-message"
                    className="field-control field-textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتب الأصناف أو الاستفسار وسيتم الرد عليك..."
                    required
                  />
                </div>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn btn-primary">
                  تجهيز وإرسال الاستفسار
                </button>
              </form>
            )}
          </div>

          <div className="map-panel">
            <div>
              <h3 style={{ margin: '0 0 0.3rem', fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ink-heading)' }}>
                موقعنا على خرائط جوجل
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                {RESTAURANT_INFO.districtAr} — {RESTAURANT_INFO.cityAr}
              </p>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title="موقع فلافل وشاورما الشبح في حي الريان بجدة"
                src={RESTAURANT_INFO.mapsEmbedUrl}
                className="map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="map-footer-bar">
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                يمكنك فتح الخريطة مباشرة للحصول على الاتجاهات نحو حي الريان.
              </span>
              <a
                href={RESTAURANT_INFO.mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <span>فتح في خرائط جوجل</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

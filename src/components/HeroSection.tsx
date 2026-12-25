import { Clock, MapPin, Phone, ArrowDownLeft } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function HeroSection() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">جدة • حي الريان — FRESH STREET</span>
          <h1 className="hero-title">
            شاورما على السيخ،
            <br />
            <span className="hero-title-accent">وفلافل مقرمشة</span> بنكهة جدة
          </h1>
          <p className="hero-description">
            في <strong>{RESTAURANT_INFO.nameAr}</strong> نجمع روح المطبخ المتوسطي
            الحديث مع حرفة التجهيز اليومي الطازج: فلافل خضراء بالسمسم تُقلى عند
            الطلب، وشاورما دجاج مشوية على السيخ مع التومية المحضّرة في مطبخنا.
          </p>

          <div className="hero-cta-row">
            <a href="#menu" className="btn btn-primary">
              <span>تصفح القائمة التفاعلية</span>
              <ArrowDownLeft size={17} aria-hidden="true" />
            </a>
            <a href={RESTAURANT_INFO.phoneTel} className="btn btn-secondary">
              <Phone size={16} aria-hidden="true" />
              <span>اتصل الآن:</span>
              <span className="ltr-phone">{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>

          <div className="hero-facts-strip">
            <div className="hero-fact">
              <span className="hero-fact-icon" aria-hidden="true">
                <MapPin size={16} />
              </span>
              <div>
                <span className="hero-fact-label">الموقع</span>
                <span className="hero-fact-value">{RESTAURANT_INFO.districtAr}</span>
              </div>
            </div>

            <div className="hero-fact">
              <span className="hero-fact-icon" aria-hidden="true">
                <Phone size={16} />
              </span>
              <div>
                <span className="hero-fact-label">الهاتف والطلبات</span>
                <span className="hero-fact-value ltr-phone">
                  {RESTAURANT_INFO.phoneDisplay}
                </span>
              </div>
            </div>

            <div className="hero-fact">
              <span className="hero-fact-icon" aria-hidden="true">
                <Clock size={16} />
              </span>
              <div>
                <span className="hero-fact-label">التحضير اليومي</span>
                <span className="hero-fact-value">طازج عند كل طلب</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-media-wrap">
          <div className="hero-photo-frame">
            <img
              src="/images/hero-feast.jpg"
              alt="مائدة فلافل وشاورما الشبح تضم لفائف شاورما دجاج مشوية وفلافل مقرمشة بالسمسم وتومية وبطاطس ومخلل"
              className="hero-photo"
              loading="eager"
            />
          </div>
          <div className="hero-caption-bar">
            <span className="hero-caption-strong">
              لفائف الشاورما المشوية والفلافل بالسمسم
            </span>
            <span>صورة عرض مولّدة بأسلوب واقعي — محتوى توضيحي</span>
          </div>
        </div>
      </div>
    </section>
  );
}

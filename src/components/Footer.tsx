import { RESTAURANT_INFO } from '../data/restaurantData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">{RESTAURANT_INFO.nameAr}</h3>
            <p style={{ margin: '0 0 0.85rem', color: 'rgba(246, 241, 230, 0.84)', maxWidth: '42ch' }}>
              {RESTAURANT_INFO.taglineAr}. خدمة يومية بأجود المكونات الطازجة في{' '}
              {RESTAURANT_INFO.districtAr}.
            </p>
            <div style={{ fontSize: '0.92rem', color: 'rgba(246, 241, 230, 0.92)' }}>
              الهاتف:{' '}
              <a href={RESTAURANT_INFO.phoneTel} className="ltr-phone" style={{ fontWeight: 700 }}>
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 0.85rem', fontSize: '1rem', color: '#fff' }}>
              أقسام الموقع
            </h4>
            <ul className="footer-links">
              <li>
                <a href="#hero">الرئيسية</a>
              </li>
              <li>
                <a href="#featured">الأطباق المميزة</a>
              </li>
              <li>
                <a href="#menu">القائمة التفاعلية</a>
              </li>
              <li>
                <a href="#about">قصتنا</a>
              </li>
              <li>
                <a href="#gallery">معرض المأكولات</a>
              </li>
              <li>
                <a href="#contact">الموقع والتواصل</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ margin: '0 0 0.85rem', fontSize: '1rem', color: '#fff' }}>
              بيانات الفرع
            </h4>
            <ul className="footer-links">
              <li>الموقع: {RESTAURANT_INFO.districtAr}</li>
              <li>المدينة: {RESTAURANT_INFO.cityAr}</li>
              <li>
                الهاتف:{' '}
                <a href={RESTAURANT_INFO.phoneTel} className="ltr-phone">
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  الاتجاهات عبر خرائط جوجل
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>{RESTAURANT_INFO.demoMenuNoticeAr}</div>
          <div>{RESTAURANT_INFO.photoDisclaimerAr}</div>
          <div style={{ color: 'rgba(246, 241, 230, 0.6)' }}>
            © {new Date().getFullYear()} {RESTAURANT_INFO.nameAr} — جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}

import { ABOUT_PILLARS, RESTAURANT_INFO } from '../data/restaurantData';

export function AboutSection() {
  return (
    <section id="about" className="section-pad section-beige">
      <div className="container about-grid">
        <div className="about-photo-card">
          <div className="about-photo-inner">
            <img
              src="/images/about-fresh-ingredients.jpg"
              alt="مكونات طازجة في مطبخ الشبح: حمص منقوع، بقدونس وكزبرة طازجة، ثوم، ليمون، سمسم، كمون، سماق وزيت زيتون بكر"
              loading="lazy"
            />
          </div>
          <div className="about-photo-caption">
            <span>الحمص والأعشاب الطازجة والتوابل الشرقية قبل التحضير</span>
            <span>صورة عرض مولّدة توضيحية</span>
          </div>
        </div>

        <div>
          <span className="eyebrow">قصتنا في {RESTAURANT_INFO.districtAr}</span>
          <h2 className="section-title">أصالة المكونات الطازجة بأسلوب Fresh Street</h2>
          <p className="section-lead" style={{ color: 'var(--ink-body)' }}>
            وُلد مطعم <strong>{RESTAURANT_INFO.nameAr}</strong> ليكون الوجهة اليومية
            الموثوقة في حي الريان بجدة لعشاق الفلافل الذهبية الطازجة وشاورما الدجاج
            المشوية بعناية. نؤمن بأن بساطة الطبق الشعبي تبلغ ذروتها حين تُحترم
            المكونات وتُجهز طازجة كل صباح دون اختصارات.
          </p>

          <div className="pillars-list">
            {ABOUT_PILLARS.map((pillar) => (
              <div key={pillar.number} className="pillar-card">
                <span className="pillar-num">{pillar.number}</span>
                <div>
                  <h3 className="pillar-title">{pillar.titleAr}</h3>
                  <p className="pillar-desc">{pillar.descriptionAr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Plus } from 'lucide-react';
import { FEATURED_DISHES, MENU_ITEMS } from '../data/restaurantData';
import { MenuCategory, MenuItem } from '../types/restaurant';

interface FeaturedDishesSectionProps {
  onSelectCategoryAndScroll: (category: MenuCategory) => void;
  onOpenCustomizer: (item: MenuItem) => void;
}

export function FeaturedDishesSection({
  onSelectCategoryAndScroll,
  onOpenCustomizer,
}: FeaturedDishesSectionProps) {
  return (
    <section id="featured" className="section-pad section-beige">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">اختيارات الشيف اليومية</span>
          <h2 className="section-title">الأطباق المميزة في الشبح</h2>
          <p className="section-lead">
            ثلاثة أصناف تعبّر عن هوية مطبخنا في حي الريان: التحمير المتقن، القرمشة
            الطازجة، وتوازن الصلصات المحضّرة من مكونات طبيعية.
          </p>
        </div>

        <div className="featured-grid">
          {FEATURED_DISHES.map((dish) => {
            const linkedItem = MENU_ITEMS.find((m) => m.id === dish.linkedMenuId);
            return (
              <article key={dish.id} className="featured-card">
                <div className="featured-img-box">
                  <img src={dish.image} alt={dish.imageAlt} loading="lazy" />
                </div>

                <div className="featured-body">
                  <span className="featured-badge">{dish.badgeAr}</span>
                  <h3 className="featured-title">{dish.titleAr}</h3>
                  <p className="featured-subtitle">{dish.subtitleAr}</p>
                  <p className="featured-desc">{dish.descriptionAr}</p>

                  <div className="pill-list">
                    {dish.highlights.map((tag) => (
                      <span key={tag} className="pill-item">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="featured-footer">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onSelectCategoryAndScroll(dish.targetCategory)}
                    >
                      عرض في القائمة
                    </button>

                    {linkedItem && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onOpenCustomizer(linkedItem)}
                      >
                        <Plus size={15} aria-hidden="true" />
                        <span>تجهيز في الطلب</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

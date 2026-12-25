import { Info, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { DietaryFilter, MenuCategory, MenuItem } from '../types/restaurant';

interface InteractiveMenuSectionProps {
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  dietaryFilter: DietaryFilter;
  onDietaryChange: (val: DietaryFilter) => void;
  onOpenCustomizer: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

const DIETARY_CHIPS: { id: DietaryFilter; labelAr: string }[] = [
  { id: 'all', labelAr: 'الكل' },
  { id: 'vegetarian', labelAr: 'نباتي' },
  { id: 'platter', labelAr: 'وجبات وصحون' },
  { id: 'spicy-optional', labelAr: 'خيار حار متاح' },
];

export function InteractiveMenuSection({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  dietaryFilter,
  onDietaryChange,
  onOpenCustomizer,
  onQuickAdd,
}: InteractiveMenuSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    const matchesDietary =
      dietaryFilter === 'all' || item.dietaryTags.includes(dietaryFilter);
    const matchesSearch =
      normalizedQuery.length === 0 ||
      item.nameAr.toLowerCase().includes(normalizedQuery) ||
      item.descriptionAr.toLowerCase().includes(normalizedQuery) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(normalizedQuery));

    return matchesCategory && matchesDietary && matchesSearch;
  });

  const handleResetFilters = () => {
    onCategoryChange('all');
    onDietaryChange('all');
    onSearchChange('');
  };

  return (
    <section id="menu" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">القائمة التفاعلية — محتوى تجريبي</span>
          <h2 className="section-title">قائمة الشاورما والفلافل والمقبلات</h2>
          <p className="section-lead">
            تصفح الأقسام، ابحث بالمكونات، وخصّص طلبك بالخبز والإضافات المناسبة
            لتجهيز ملخص طلبك والاتصال مباشرة بالمطعم.
          </p>
        </div>

        <div className="demo-notice-banner" role="note">
          <Info size={20} className="demo-notice-icon" aria-hidden="true" />
          <div>
            <strong>ملاحظة توضيحية:</strong> {RESTAURANT_INFO.demoMenuNoticeAr}
          </div>
        </div>

        <div className="menu-controls">
          <div className="menu-controls-top">
            <div className="category-tabs" role="tablist" aria-label="تصنيفات القائمة">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`category-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => onCategoryChange(cat.id)}
                >
                  {cat.labelAr}
                </button>
              ))}
            </div>

            <div className="menu-search-box">
              <Search size={17} className="menu-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="ابحث بالطبق أو المكون (تومية، صاج، سمسم...)"
                aria-label="البحث في القائمة"
                className="menu-search-input"
              />
            </div>
          </div>

          <div className="menu-controls-bottom">
            <div className="dietary-filters" aria-label="تصفية إضافية">
              {DIETARY_CHIPS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`filter-chip ${dietaryFilter === chip.id ? 'is-active' : ''}`}
                  onClick={() => onDietaryChange(chip.id)}
                >
                  {chip.labelAr}
                </button>
              ))}
            </div>

            <span className="results-count">
              عرض {filteredItems.length} من أصل {MENU_ITEMS.length} أصناف
            </span>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="empty-menu-state">
            <h3 style={{ marginTop: 0, color: 'var(--ink-heading)' }}>
              لم يتم العثور على أصناف مطابقة
            </h3>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '1.25rem' }}>
              جرّب تعديل كلمات البحث أو إعادة تعيين الفلاتر لعرض جميع الأطباق.
            </p>
            <button type="button" className="btn btn-secondary" onClick={handleResetFilters}>
              عرض جميع الأصناف
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <article key={item.id} className="menu-card">
                <div className="menu-card-photo">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>

                <div className="menu-card-body">
                  <div className="menu-card-meta">
                    <span className="menu-cat-label">{item.categoryLabelAr}</span>
                    <span className="demo-chip">{item.subtitleAr}</span>
                  </div>

                  <h3 className="menu-card-title">{item.nameAr}</h3>
                  <p className="menu-card-desc">{item.descriptionAr}</p>

                  <div className="menu-ingredients">
                    {item.ingredients.map((ing) => (
                      <span key={ing} className="ingredient-tag">
                        {ing}
                      </span>
                    ))}
                  </div>

                  <div className="menu-card-footer">
                    <div>
                      <span className="price-note-label">{item.priceLabelAr}</span>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                        {item.prepNoteAr}
                      </div>
                    </div>

                    <div className="menu-card-actions">
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onOpenCustomizer(item)}
                        aria-label={`تخصيص ${item.nameAr}`}
                      >
                        <SlidersHorizontal size={14} aria-hidden="true" />
                        <span>تخصيص</span>
                      </button>

                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onQuickAdd(item)}
                      >
                        <Plus size={15} aria-hidden="true" />
                        <span>أضف</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

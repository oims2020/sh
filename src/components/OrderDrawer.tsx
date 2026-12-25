import { useEffect, useState } from 'react';
import { Check, Copy, Minus, Phone, Plus, Trash2, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { CartItem } from '../types/restaurant';

interface OrderDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: OrderDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const buildOrderSummaryText = () => {
    const lines = [
      `طلب تجهيز — ${RESTAURANT_INFO.nameAr} (${RESTAURANT_INFO.districtAr})`,
      `طريقة الاستلام: ${fulfillment === 'pickup' ? 'استلام من الفرع (حي الريان)' : 'استفسار توصيل داخل جدة'}`,
      customerName.trim() ? `الاسم: ${customerName.trim()}` : '',
      '--- الأصناف المطلوبة (قائمة عرض تجريبية) ---',
      ...items.map((item, idx) => {
        const extrasText =
          item.selectedExtras.length > 0 ? ` | إضافات: ${item.selectedExtras.join('، ')}` : '';
        const noteText = item.note ? ` | ملاحظة: ${item.note}` : '';
        return `${idx + 1}. ${item.menuItem.nameAr} × ${item.quantity} (${item.selectedBread}${extrasText}${noteText})`;
      }),
      orderNotes.trim() ? `ملاحظات عامة: ${orderNotes.trim()}` : '',
      'ملاحظة: الأسعار تُؤكد مباشرة عند التواصل مع المطعم.',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `${RESTAURANT_INFO.whatsappBase}?text=${encodeURIComponent(
    buildOrderSummaryText(),
  )}`;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={onClose}
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2 id="order-drawer-title" style={{ margin: 0, fontSize: '1.15rem', color: 'var(--ink-heading)' }}>
              ملخص قائمة الطلب ({totalCount})
            </h2>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              تجهيز سريع للطلب قبل الاتصال — بدون أسعار إلكترونية
            </span>
          </div>
          <button
            type="button"
            className="qty-btn"
            aria-label="إغلاق قائمة الطلب"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-menu-state" style={{ marginTop: '1rem' }}>
              <p style={{ margin: '0 0 0.75rem', fontWeight: 600, color: 'var(--ink-heading)' }}>
                قائمة الطلب فارغة حالياً
              </p>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                أضف أطباقك المفضلة من القائمة لتجهيز ملخص طلبك ونسخه أو إرساله للمطعم.
              </p>
            </div>
          ) : (
            <>
              <div className="option-chips-grid" role="group" aria-label="طريقة الاستلام">
                <button
                  type="button"
                  className={`option-chip ${fulfillment === 'pickup' ? 'is-selected' : ''}`}
                  onClick={() => setFulfillment('pickup')}
                >
                  استلام من فرع الريان
                </button>
                <button
                  type="button"
                  className={`option-chip ${fulfillment === 'delivery' ? 'is-selected' : ''}`}
                  onClick={() => setFulfillment('delivery')}
                >
                  استفسار توصيل
                </button>
              </div>

              {items.map((item) => (
                <div key={item.cartKey} className="cart-item-card">
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.imageAlt}
                    className="cart-item-thumb"
                  />
                  <div style={{ display: 'grid', gap: '0.35rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.5rem',
                        alignItems: 'flex-start',
                      }}
                    >
                      <strong style={{ fontSize: '0.96rem', color: 'var(--ink-heading)' }}>
                        {item.menuItem.nameAr}
                      </strong>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`حذف ${item.menuItem.nameAr}`}
                        onClick={() => onRemoveItem(item.cartKey)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {item.selectedBread}
                      {item.selectedExtras.length > 0 && ` • ${item.selectedExtras.join('، ')}`}
                    </div>

                    {item.note && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--olive-primary)' }}>
                        ملاحظة: {item.note}
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '0.25rem',
                      }}
                    >
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label="تقليل الكمية"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label="زيادة الكمية"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {item.menuItem.priceLabelAr}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="field-group">
                <label htmlFor="drawer-customer-name" className="field-label">
                  الاسم (اختياري)
                </label>
                <input
                  id="drawer-customer-name"
                  type="text"
                  className="field-control"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="الاسم لتجهيز الطلب"
                />
              </div>

              <div className="field-group">
                <label htmlFor="drawer-order-notes" className="field-label">
                  ملاحظات عامة للطلب (اختياري)
                </label>
                <input
                  id="drawer-order-notes"
                  type="text"
                  className="field-control"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="مثال: وقت الوصول المتوقع أو تفاصيل الموقع"
                />
              </div>

              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={onClearCart}
              >
                إفراغ قائمة الطلب
              </button>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <button type="button" className="btn btn-secondary" onClick={handleCopySummary}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'تم نسخ ملخص الطلب بنجاح' : 'نسخ تفاصيل الطلب'}</span>
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                إرسال عبر واتساب
              </a>
              <a href={RESTAURANT_INFO.phoneTel} className="btn btn-secondary btn-sm">
                <Phone size={15} aria-hidden="true" />
                <span className="ltr-phone">{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

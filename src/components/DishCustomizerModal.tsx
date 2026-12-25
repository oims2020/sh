import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { MenuItem } from '../types/restaurant';

interface DishCustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (payload: {
    menuItem: MenuItem;
    quantity: number;
    selectedBread: string;
    selectedExtras: string[];
    note: string;
  }) => void;
}

export function DishCustomizerModal({
  item,
  onClose,
  onAddToCart,
}: DishCustomizerModalProps) {
  const [selectedBread, setSelectedBread] = useState('');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    setSelectedBread(item.breadOptions?.[0] ?? 'تقديم قياسي');
    setSelectedExtras([]);
    setQuantity(1);
    setNote('');
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const toggleExtra = (extra: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extra) ? prev.filter((x) => x !== extra) : [...prev, extra],
    );
  };

  const handleConfirm = () => {
    onAddToCart({
      menuItem: item,
      quantity,
      selectedBread: selectedBread || 'تقديم قياسي',
      selectedExtras,
      note: note.trim(),
    });
    onClose();
  };

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-photo-header">
          <img src={item.image} alt={item.imageAlt} />
          <button
            type="button"
            className="modal-close-btn"
            aria-label="إغلاق نافذة التخصيص"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div>
            <span className="demo-chip">{item.subtitleAr}</span>
            <h3 id="customizer-title" className="featured-title" style={{ marginTop: '0.5rem' }}>
              {item.nameAr}
            </h3>
            <p className="menu-card-desc" style={{ marginBottom: 0 }}>
              {item.descriptionAr}
            </p>
          </div>

          {item.breadOptions && item.breadOptions.length > 0 && (
            <div className="field-group">
              <span className="field-label">اختيار الخبز / التقديم</span>
              <div className="option-chips-grid">
                {item.breadOptions.map((bread) => (
                  <button
                    key={bread}
                    type="button"
                    className={`option-chip ${selectedBread === bread ? 'is-selected' : ''}`}
                    onClick={() => setSelectedBread(bread)}
                  >
                    {bread}
                  </button>
                ))}
              </div>
            </div>
          )}

          {item.extraOptions.length > 0 && (
            <div className="field-group">
              <span className="field-label">إضافات وتفضيلات المطبخ</span>
              <div className="option-chips-grid">
                {item.extraOptions.map((extra) => (
                  <button
                    key={extra}
                    type="button"
                    className={`option-chip ${selectedExtras.includes(extra) ? 'is-selected' : ''}`}
                    onClick={() => toggleExtra(extra)}
                  >
                    {extra}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="field-group">
            <label htmlFor="customizer-note" className="field-label">
              ملاحظات إضافية للمطبخ (اختياري)
            </label>
            <input
              id="customizer-note"
              type="text"
              className="field-control"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="مثال: تحمير إضافي للخبز أو تقليل الثوم"
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              paddingTop: '0.65rem',
              borderTop: '1px solid var(--border-subtle)',
              flexWrap: 'wrap',
            }}
          >
            <div className="qty-stepper" aria-label="الكمية">
              <button
                type="button"
                className="qty-btn"
                aria-label="إنقاص الكمية"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus size={14} />
              </button>
              <strong style={{ minWidth: '1.5rem', textAlign: 'center' }}>{quantity}</strong>
              <button
                type="button"
                className="qty-btn"
                aria-label="زيادة الكمية"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <Plus size={14} />
              </button>
            </div>

            <button type="button" className="btn btn-primary" onClick={handleConfirm}>
              <span>إضافة إلى قائمة الطلب ({item.priceLabelAr})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

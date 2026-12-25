import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactMapSection } from './components/ContactMapSection';
import { DishCustomizerModal } from './components/DishCustomizerModal';
import { FeaturedDishesSection } from './components/FeaturedDishesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InteractiveMenuSection } from './components/InteractiveMenuSection';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { CartItem, DietaryFilter, MenuCategory, MenuItem } from './types/restaurant';

export function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleSelectCategoryAndScroll = (category: MenuCategory) => {
    setActiveCategory(category);
    setDietaryFilter('all');
    setSearchQuery('');
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = ({
    menuItem,
    quantity,
    selectedBread,
    selectedExtras,
    note,
  }: {
    menuItem: MenuItem;
    quantity: number;
    selectedBread: string;
    selectedExtras: string[];
    note: string;
  }) => {
    const sortedExtras = [...selectedExtras].sort();
    const cartKey = `${menuItem.id}__${selectedBread}__${sortedExtras.join(',')}__${note}`;

    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.cartKey === cartKey);
      if (existing) {
        return prev.map((ci) =>
          ci.cartKey === cartKey ? { ...ci, quantity: ci.quantity + quantity } : ci,
        );
      }
      return [
        ...prev,
        {
          cartKey,
          menuItem,
          quantity,
          selectedBread,
          selectedExtras: sortedExtras,
          note,
        },
      ];
    });
    setIsDrawerOpen(true);
  };

  const handleQuickAdd = (menuItem: MenuItem) => {
    handleAddToCart({
      menuItem,
      quantity: 1,
      selectedBread: menuItem.breadOptions?.[0] ?? 'تقديم قياسي',
      selectedExtras: [],
      note: '',
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        totalCartCount={totalCartCount}
        onOpenCart={() => setIsDrawerOpen(true)}
      />

      <main>
        <HeroSection />
        <FeaturedDishesSection
          onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
          onOpenCustomizer={setCustomizingItem}
        />
        <InteractiveMenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          dietaryFilter={dietaryFilter}
          onDietaryChange={setDietaryFilter}
          onOpenCustomizer={setCustomizingItem}
          onQuickAdd={handleQuickAdd}
        />
        <AboutSection />
        <GallerySection />
        <ContactMapSection />
      </main>

      <Footer />

      <DishCustomizerModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddToCart={handleAddToCart}
      />

      <OrderDrawer
        isOpen={isDrawerOpen}
        items={cartItems}
        onClose={() => setIsDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </>
  );
}

export default App;

export type MenuCategory = 'all' | 'shawarma' | 'falafel' | 'sides' | 'drinks';

export type DietaryFilter = 'all' | 'vegetarian' | 'platter' | 'spicy-optional';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabelAr: string;
  nameAr: string;
  subtitleAr: string;
  descriptionAr: string;
  ingredients: string[];
  prepNoteAr: string;
  image: string;
  imageAlt: string;
  imageSourceType: 'generated' | 'licensed';
  dietaryTags: Exclude<DietaryFilter, 'all'>[];
  breadOptions?: string[];
  extraOptions: string[];
  priceLabelAr: string;
}

export interface FeaturedDish {
  id: string;
  badgeAr: string;
  titleAr: string;
  subtitleAr: string;
  descriptionAr: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  linkedMenuId: string;
  targetCategory: Exclude<MenuCategory, 'all'>;
}

export interface GalleryPhoto {
  id: string;
  titleAr: string;
  captionAr: string;
  tagAr: string;
  sourceNoteAr: string;
  image: string;
  imageAlt: string;
  featuredSpan?: boolean;
}

export interface CartItem {
  cartKey: string;
  menuItem: MenuItem;
  quantity: number;
  selectedBread: string;
  selectedExtras: string[];
  note: string;
}

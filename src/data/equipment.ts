export interface BackgroundPhoto {
  id: string;
  src: string;
}

/**
 * All 9 attached Flavorist shop and kitchen equipment photos.
 * Uses relative "./assets/..." paths so images resolve cleanly on GitHub Pages subpaths
 * when built with `base: './'`. File names match disk capitalization verbatim.
 */
export const BACKGROUND_PHOTOS: BackgroundPhoto[] = [
  { id: 'full-kitchen', src: './assets/aistudio/full_setup_inside_Ketchen_7b16d8f7.jpg' },
  { id: 'shop-front', src: './assets/aistudio/shop_fr_53fda271.jpg' },
  { id: 'interior-front', src: './assets/aistudio/Ketchen_inside_to_outside_e5e803e1.jpg' },
  { id: 'deep-fryer', src: './assets/aistudio/deep_frayer_FR_879f5099.jpg' },
  { id: 'deck-oven', src: './assets/aistudio/deck_oven_FR_6776c07e.jpg' },
  { id: 'hot-plate', src: './assets/aistudio/hot_plate_FR_77717755.jpg' },
  { id: 'working-table', src: './assets/aistudio/Working_Table_FR_d4272cb3.jpg' },
  { id: 'breading-table', src: './assets/aistudio/brading_table_fr_011a133f.jpg' },
  { id: 'deep-freezer', src: './assets/aistudio/deep_freezer_Open_FR_1bf0d24f.jpg' },
];

export type CategoryId = 'all' | 'cupcakes' | 'brownies' | 'cookies' | 'tiramisu' | 'tubs';

export interface PackVariant {
  id: string;
  label: string;
  price: number;
  servingNote: string;
}

export interface BakeryProduct {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  priceLabel?: string;
  badge: string;
  badgeStyle: 'secondary' | 'primary' | 'secondary-fixed' | 'tertiary-fixed';
  overlayIcon: string;
  overlayLabel: string;
  description: string;
  shortNote: string;
  metaLeftIcon: string;
  metaLeftText: string;
  metaLeftAccent?: boolean;
  metaRightText: string;
  unitLabel: string;
  egglessAvailable: boolean;
  image: string;
  allergens: string[];
  servingTip: string;
  variants?: PackVariant[];
}

export interface CravingBoxItem {
  productId: string;
  variantId: string;
  name: string;
  shortName: string;
  unitPrice: number;
  quantity: number;
  eggless: boolean;
  image: string;
  shortNote: string;
  unitLabel: string;
  badgeTag: string;
}

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD4toHYSs5A7-5v4b7vUaT3W3W8xmZauvidMJxx9hYCRqGZtiTrIIUY1an3ZnL9Xu0XHayDNQtYqibJcT_pYotEQKc1n1hh9SH49CLGNbJVdeIIBKlAy0sskjkrv4ZwCArR9jezP-kREfDJaulHoTr6vtuzTILuMI51TShKeP1OdZc4qqBtNsTQNxuyqFbb4u_CUskgh29A6W8TtwKgL9wNUSOtIwGl4iJFHpSJ-r670xRbgbcveuqR';

export const CATEGORY_FILTERS: {
  id: CategoryId;
  label: string;
  sublabel: string;
  countLabel: string;
  icon: string;
  countStyle: 'active' | 'neutral' | 'warm' | 'sage';
}[] = [
  {
    id: 'all',
    label: 'Full Menu',
    sublabel: 'Fresh Out of Oven',
    countLabel: 'All 12',
    icon: 'restaurant_menu',
    countStyle: 'active',
  },
  {
    id: 'cupcakes',
    label: 'Cupcakes',
    sublabel: 'Cloche domes & trays',
    countLabel: '4 Bakes',
    icon: 'cake',
    countStyle: 'neutral',
  },
  {
    id: 'brownies',
    label: 'Fudgy Brownies',
    sublabel: 'Slabs & treat boxes',
    countLabel: '3 Bakes',
    icon: 'cookie',
    countStyle: 'warm',
  },
  {
    id: 'cookies',
    label: 'Cookie with Dips',
    sublabel: 'Bowls with warm dips',
    countLabel: '2 Bakes',
    icon: 'bakery_dining',
    countStyle: 'neutral',
  },
  {
    id: 'tiramisu',
    label: 'Artisanal Tiramisu',
    sublabel: 'Espresso savoiardi',
    countLabel: '1 Tub',
    icon: 'local_cafe',
    countStyle: 'sage',
  },
  {
    id: 'tubs',
    label: 'Dessert Tubs',
    sublabel: 'Loaded Kinder & Pies',
    countLabel: '2 Tubs',
    icon: 'icecream',
    countStyle: 'warm',
  },
];

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  {
    id: 'kinder-nutella-tub',
    name: 'Caramel Loaded Kinder Nutella Tub',
    shortName: 'Caramel Kinder Nutella Tub',
    category: 'tubs',
    price: 8.5,
    badge: 'Best Seller',
    badgeStyle: 'secondary',
    overlayIcon: 'local_fire_department',
    overlayLabel: 'Loaded Kinder & Nutella',
    description:
      'Crushed fudge brownie base lavishly drizzled with hazelnut Nutella, salted caramel pearls, Kinder chocolate bars, and crisp wafer crunch.',
    shortNote: 'Rich fudge base, toasted hazelnut, Kinder bars',
    metaLeftIcon: 'eco',
    metaLeftText: 'Eggless available',
    metaLeftAccent: true,
    metaRightText: 'Generous Share Tub',
    unitLabel: '1 tub (280g)',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIci5Q1Wk9DxRiRl7fyplx3xZGgEqHH3n8Qi-54MqNcs-0Yr8Cl6kyJhwXBfVZbMFMQUyNwyP6PI7m2rTBDxttbQXl8Ee4DGjvNIj_PTgnajDOSixvs0XWRRmG7d5cHvnOoe84j4_vS4Z_W-YgeZJMoErjIbvALYpFpFsESj3xdpNa_6Y1Z-br3pjzALI5WNs3uUmbB1Yp-26unqwYvuaRjulGjEwVXrSGq1ER_X-J0qm3xprmrR8r',
    allergens: ['Dairy', 'Wheat/Gluten', 'Hazelnuts', 'Soy'],
    servingTip: 'Enjoy chilled for snap or warm for 10 seconds to loosen the Nutella-caramel ribbons.',
  },
  {
    id: 'double-choc-cookie-pie',
    name: 'Double Chocolate Cookie Pie',
    shortName: 'Double Chocolate Cookie Pie',
    category: 'tubs',
    price: 7.5,
    badge: "Chef's Signature / Melts Warm",
    badgeStyle: 'primary',
    overlayIcon: 'device_thermostat',
    overlayLabel: 'Warm 15s for molten center',
    description:
      'Five decadent warm double-chocolate cookie pie wedges baked inside an artisan tub with molten dark Belgian chocolate centers.',
    shortNote: 'Molten dark chocolate couverture center',
    metaLeftIcon: 'check_circle',
    metaLeftText: 'Freshly baked wedges',
    metaRightText: 'Artisan Craft Tub',
    unitLabel: '1 deep-dish slice',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyZAVYpkoAP80rLVtwD-M_k0n3HcZlaiQm5fGlVVprUvvhV3txoh0DP-3ih2xz3kBjjKxo5tMohRa13gM1jdRqKkwI-M-PQqxv4IVQRYEOx4G04uftW2jSBmH2Uiwbt4w-uGziJhSrKAXNFTzp-oNWhk75IM9oiPSYA2cHpj0UohofWFSv6ngUGtf3U5B21rVCFfLbrlGWpVlqnvVOrIFk-rEbVUYreHB8Jhl3Ipot7LdKL6SBkPKj',
    allergens: ['Dairy', 'Wheat/Gluten', 'Soy'],
    servingTip: 'Warm for 15 seconds in microwave or 3 minutes in air fryer for a molten Belgian ganache core.',
  },
  {
    id: 'cookie-bites-ganache',
    name: 'Chocolate Cookie Bites with Ganache Dip',
    shortName: 'Cookie Bites + Ganache Dip',
    category: 'cookies',
    price: 6.0,
    badge: 'Dip & Indulge',
    badgeStyle: 'secondary-fixed',
    overlayIcon: 'cookie',
    overlayLabel: 'Crisp Bites + Rich Ganache',
    description:
      'Boutique bowl of bite-sized crisp double chocolate cookies paired with an indulgent tub of warm Belgian chocolate ganache.',
    shortNote: '18 mini crisp bites + warm dipping tub',
    metaLeftIcon: 'restaurant',
    metaLeftText: 'Separate dip pod',
    metaRightText: '18–20 Mini Bites',
    unitLabel: '1 dipping set',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCRZvTfqfu_zgBOlU15GhaK0WbQvogxPMgf1XomS8MeHhYwU2N2uwQVizvNT7FCQp7YLgHpPrhRaUKCa_v2stX3-lmcsaubNDF6eR6mEbB3p1e2lTUzJ-ebTQ_gzk2gEM9F08E2PfXyCSzjLgOsUpoR2N7yc79hwpp0s8Lnn804cEtrO_A8ELysl2j-YBUWsztnC4ZnuPZQ2Rn0B_55KuExdsWT0w_NUrQomEU9rCD82jmRieVIz8tt',
    allergens: ['Dairy', 'Wheat/Gluten', 'Soy'],
    servingTip: 'Remove foil seal from ganache pod and warm 10 seconds before dipping.',
  },
  {
    id: 'cookie-bites-salted-caramel',
    name: 'Cookie Bites with Salted Caramel & White Ganache',
    shortName: 'Cookie Bites + Caramel Dip',
    category: 'cookies',
    price: 6.5,
    badge: 'Fan Favorite',
    badgeStyle: 'secondary',
    overlayIcon: 'star',
    overlayLabel: 'Dual-Flavor Velvety Dip',
    description:
      'Tender cocoa cookie bites served with a velvety tub of handcrafted salted caramel and white chocolate cream dip.',
    shortNote: 'Tender cocoa bites + salted caramel & white ganache',
    metaLeftIcon: 'eco',
    metaLeftText: 'Eggless available',
    metaLeftAccent: true,
    metaRightText: 'Tasting Tub',
    unitLabel: '1 tasting tub',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRNH-pvYurGHGJLbeIMbDB83XPmaviIkob0bgHNZRw-rRpP6kN96fUXRifAMnmFk3WJiqD9PFzPkrQQnSzAcstWjfy5te8H8dyKwtFjxuQ1rMU6lOF6gzjXfqrKLr1f60ifQ4HhO4-uVwSVHBw2pc_LG3Eu9EEvEUKfzdbvf-FI9olo6GVet_k600tb4WkqsCuLSwMkhw61AIwHHHNFGPVbrJ-TOiVVdxT-JR4p3LF7ogSEfb7Mqe5',
    allergens: ['Dairy', 'Wheat/Gluten'],
    servingTip: 'Swirl the salted caramel and white chocolate layers lightly with a cookie bite.',
  },
  {
    id: 'espresso-tiramisu-tub',
    name: 'Classic Espresso Tiramisu Tubs',
    shortName: 'Classic Espresso Tiramisu',
    category: 'tiramisu',
    price: 7.0,
    badge: 'Signature Chilled Tub',
    badgeStyle: 'primary',
    overlayIcon: 'ac_unit',
    overlayLabel: 'Chilled & Sealed',
    description:
      'Authentic Italian savoiardi soaked in rich espresso, layered with silky mascarpone cream and generous cocoa dust in sealed craft tubs.',
    shortNote: 'Italian savoiardi, mascarpone cream, cocoa dust',
    metaLeftIcon: 'coffee',
    metaLeftText: 'Italian Roast Beans',
    metaRightText: 'Pack of 2: $13.00',
    unitLabel: '1 chilled tub',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfPfMsP4KnOwjCphuRybB__VEDl8ewy_zGLC9f0lfHCPza7o9gH6wZGlSZdPVBd40iMBw07-u3btj5zQ-b5lt2Lh-hCRr2kf1ufc0zx5oqN2YXExpU4E-eOkvTbKqgTmEApb-jlrkAMa1KuWrWdFdhMm26noyA33DR6HC8tFK6LUB1M6gZKbES7GeaBsJQk51iI47os7GKpHgVgV2k6x2uCojqSktg4tdAIXn9NU91w9kTZgldNrAE',
    allergens: ['Dairy', 'Wheat/Gluten'],
    servingTip: 'Always keep refrigerated at 4°C; consume within 48 hours for peak savoiardi bounce.',
    variants: [
      { id: 'single', label: 'Single Tub', price: 7.0, servingNote: '1 chilled tub (220g)' },
      { id: 'pack-2', label: 'Pack of 2 Tubs', price: 13.0, servingNote: '2 chilled tubs (save $1)' },
    ],
  },
  {
    id: 'assorted-luxury-treat-box',
    name: 'Assorted Luxury Treat Box',
    shortName: 'Assorted Luxury Treat Box',
    category: 'brownies',
    price: 14.5,
    badge: 'Box of 6',
    badgeStyle: 'secondary',
    overlayIcon: 'inventory_2',
    overlayLabel: 'Lotus Biscoff & Blondies',
    description:
      'Variety gift box featuring Lotus Biscoff crumbles, marbled blondie squares, walnut fudge, and classic crinkle-top Belgian brownies.',
    shortNote: 'Lotus Biscoff, marble blondie, crinkle squares',
    metaLeftIcon: 'eco',
    metaLeftText: 'Eggless available',
    metaLeftAccent: true,
    metaRightText: '6 Distinct Squares',
    unitLabel: '1 box (6 signature squares)',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9TFR-ocXdZt9KGco60G0aGPsMz9QO2tgFmt6lXyHaHX3T2NdNBbzA1zSCTeMGmScH3_9INpiGiCO8mYtfZ_AWXBLftWGYyNRG_g9PHQfOhC_MX51s25w38Abupd5wFlZwu6Sfym7jgDBzLQQkJiQL-iiviKCOxdYI54kBGLEyvRwBx1lSdTThbLKvuy-ZtyKWdUuWTc8dy1w4yWQlMcIupwQgLGKEyNv924wexnS_5PY-nyTGrKki',
    allergens: ['Dairy', 'Wheat/Gluten', 'Walnuts', 'Soy'],
    servingTip: 'Ideal for sharing or gifting; keep sealed at cool room temperature up to 4 days.',
  },
  {
    id: 'fudgy-crinkle-brownie-slabs',
    name: 'Fudgy Crinkle-Top Brownie Slabs',
    shortName: 'Crinkle-Top Brownie Slabs',
    category: 'brownies',
    price: 9.0,
    badge: 'Twin Box',
    badgeStyle: 'primary',
    overlayIcon: 'check',
    overlayLabel: 'Kraft Window Box',
    description:
      'Thick, gooey 70% dark chocolate brownie slabs baked to a delicate crackly crust in eco-friendly Kraft gift boxes.',
    shortNote: '70% dark chocolate gooey twin slabs',
    metaLeftIcon: 'scale',
    metaLeftText: 'Heavyweight slabs',
    metaRightText: 'Two Generous Slabs',
    unitLabel: '1 twin slab box',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBdQilS0Ps0XcZTAk69wikICMdi2LhlEgsgTmNcXXpBMKxHzCGWZ9GClCCgGWQ2klqOYn7BojzK-ja8LIaMAxUQmN3CW7K7fTZa00yBmDdKztGwIMF529FGiQJNsnR2rxX6DZs_jsMImvnMgGIeUBXQjUT6NirjeP6rbkrz8cw8ZGpfEAA-0bzP9_hxpISMRIqelbA1q890iFbQCUI3BFMkTdSm3FDBgbPesxA2nPHw1ZpsbJKe_hOe',
    allergens: ['Dairy', 'Wheat/Gluten', 'Soy'],
    servingTip: 'Pair with a scoop of vanilla bean gelato after warming for 12 seconds.',
  },
  {
    id: 'cloche-brownie-pods',
    name: 'Individual Cloche Brownie Pods',
    shortName: 'Cloche Brownie Pods',
    category: 'brownies',
    price: 3.5,
    badge: 'Batch Baked Daily',
    badgeStyle: 'secondary-fixed',
    overlayIcon: 'verified_user',
    overlayLabel: 'Protective Sealed Pods',
    description:
      'Freshly sliced single-serve fudge brownies sealed in protective individual pods for maximum freshness and gift catering.',
    shortNote: 'Single-serve sealed Belgian fudge brownie pod',
    metaLeftIcon: 'eco',
    metaLeftText: 'Eggless Available',
    metaLeftAccent: true,
    metaRightText: 'Bulk Box of 10: $32.00',
    unitLabel: '1 individual pod',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbA5qhaDBrigumxqvuzutfzJlytATMKcL1yBTjKFnUlUu66c4UjxEZmGApHr9gQCt83lnv00bY54mG1w_HS96ACVZCw8cJQIkp1pG8TCq--4VvTMJr7UDXz6KsCfiq83mZiOO-x9ZW2l0BlOK4sufjKoPI_ekdaAkmu_c6I-qav8q4bB9_DIsI8EmczM0Kh0VrUj542cLSQFAVGcmY4kHc1A_AWIjo_TGyZ51nv4Lvh9paD1txxhU8',
    allergens: ['Dairy', 'Wheat/Gluten', 'Soy'],
    servingTip: 'Tamper-sealed for desk snacks, events, and wedding welcome hampers.',
    variants: [
      { id: 'single', label: 'Single Pod', price: 3.5, servingNote: '1 individual cloche pod' },
      { id: 'bulk-10', label: 'Bulk Box of 10', price: 32.0, servingNote: '10 sealed pods (save $3)' },
    ],
  },
  {
    id: 'caramel-swirl-cloches',
    name: 'Vanilla & Salted Caramel Swirl Cloches',
    shortName: 'Caramel Swirl Cloche Pods',
    category: 'cupcakes',
    price: 4.0,
    badge: 'Boutique Cloche',
    badgeStyle: 'secondary',
    overlayIcon: 'local_cafe',
    overlayLabel: 'Salted Caramel Drizzle',
    description:
      'Fluffy vanilla bean sponge crowned with whipped Italian meringue buttercream and warm caramel drizzle in crystal cloche domes.',
    shortNote: 'Crystal dome protected, flaky sea-salt ribbon',
    metaLeftIcon: 'shield',
    metaLeftText: 'Tamper-evident dome',
    metaRightText: 'Box of 4: $15.00',
    unitLabel: '1 individual cloche',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDaUnrwNA1ZcdtiYT67UJBN_rYX2-WXOdlUIu-oL6SxC7eXb9YWycg1YJzCq5tX_KCYsoXPQ0IxHZxnMBhi0INQMhJQ8EgDN7z9IicYr5y-Lmv-3Y_vu42fF6jaegkE4zbuuKpS6Ii1ngPq9ZkM4dR8vfrSLC-lSK_YnrolrKSb0-e3qh_olWCXghkdYNhACWalhjTbFRfEOzTguJw-su6SC1rOCxHkwR2ehrw9B13PbJjiIf8RjPTJ',
    allergens: ['Dairy', 'Wheat/Gluten'],
    servingTip: 'Twist the crystal base lightly to unlatch without touching the buttercream swirl.',
    variants: [
      { id: 'single', label: 'Single Cloche', price: 4.0, servingNote: '1 individual crystal cloche' },
      { id: 'box-4', label: 'Box of 4 Cloches', price: 15.0, servingNote: '4 cloches (save $1)' },
    ],
  },
  {
    id: 'pastel-rainbow-cupcakes',
    name: 'Pastel Party Rainbow Cupcake Tray',
    shortName: 'Pastel Rainbow Tray',
    category: 'cupcakes',
    price: 18.0,
    priceLabel: '$18.00 / Dozen',
    badge: 'Celebration Special',
    badgeStyle: 'primary',
    overlayIcon: 'palette',
    overlayLabel: 'Pastel Rainbow Tray',
    description:
      'Vibrant rainbow assortment of moist, pastel-hued celebration cupcakes freshly cooled and ready for joyful occasions.',
    shortNote: '12 pastel-swirled celebration cupcakes',
    metaLeftIcon: 'eco',
    metaLeftText: 'Eggless available',
    metaLeftAccent: true,
    metaRightText: '12 Party Cupcakes',
    unitLabel: '1 tray (12 cupcakes)',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCh35ew9T4vucoFUfB_p_Jvc8fimwDCujtCpHjQ3ZJ-h4mSdRxBhem8Nj6tQ3nheW76O4760gBrabFBIUudUezDL9R40OKc_SMs4mD_u-MvOqXd8Ad-QeqNfCYbLyVspqU2JklvxZ6qnCqf5WdEYd3NJuQAu93felRaDffhiQ7iOaK_E5G_L3MAMHZXGCN_z_BhTBJOZro4G71bEl2OfbPa644VApmRLsQkO9ZcM_PDI7qdaOpolwjk',
    allergens: ['Dairy', 'Wheat/Gluten'],
    servingTip: 'Best served at room temperature within 24 hours of dispatch.',
  },
  {
    id: 'crystal-cloche-dome-pods',
    name: 'Bespoke Crystal Cloche Dome Pods',
    shortName: 'Crystal Cloche Dome Pods',
    category: 'cupcakes',
    price: 4.0,
    priceLabel: '$4.00 ea',
    badge: 'Damage-Free Delivery',
    badgeStyle: 'secondary-fixed',
    overlayIcon: 'lock',
    overlayLabel: 'Sealed Crystal Cloches',
    description:
      'Golden sponge cupcakes with elegant whipped white frosting swirled in tamper-evident crystal clear protective cloches.',
    shortNote: 'Whipped Chantilly swirl in crystal dome',
    metaLeftIcon: 'verified',
    metaLeftText: 'Pristine frosting',
    metaRightText: 'Individual Pod',
    unitLabel: '1 individual pod',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAr5AprPc2rNEDPcgFf1fNgNhMP2v2_PKhkRbWRpfjTRxPpFYnS-YC3zipHw_shYGOWJxedu1J42DiYli8nti-BuJjCuQplQlb7Uby8opBq-A0qYqDwxqBCnF9jgqa1Dnrdeb2rybdavipLlnqGVVpfx20QI7CS5XlLiyqR4KyN09rVcEMVf-u7zl_5Bo5gdlUl3qzKWn8YDxr8-gqfPgvWw4W6HSgHKvyrBYi5hID-ZSZFe1a6HU9Z',
    allergens: ['Dairy', 'Wheat/Gluten'],
    servingTip: 'Zero-tilt carriage keeps tall Chantilly frosting spirals intact.',
  },
  {
    id: 'festive-rosette-cupcakes',
    name: 'Festive Rosette Cupcakes',
    shortName: 'Festive Rosette Cupcake',
    category: 'cupcakes',
    price: 4.5,
    priceLabel: '$4.50 ea',
    badge: 'Party Favors',
    badgeStyle: 'tertiary-fixed',
    overlayIcon: 'celebration',
    overlayLabel: 'Hand-Piped Rosettes',
    description:
      'Pastel pink and ocean blue rosette frosted cupcakes with sugar pearls, individually domed for wedding and party favors.',
    shortNote: 'Hand-piped rose swirls with sugar pearls',
    metaLeftIcon: 'card_giftcard',
    metaLeftText: 'Gifting ready',
    metaRightText: 'Set of 6: $24.00',
    unitLabel: '1 individual rosette pod',
    egglessAvailable: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD6JGyxXz4uJdeSh5obNCQhVagnepVE-5eRgliqEIja1Y1hstH61x9SIZpTDX7De_WBGtgm1SRjwcaDEE11GlXWNOuPRBLOrIouhU05cjC1n0vlcz_-qndEYew8a1KZsUY4r4dV_UiBDWRO_5v-Vzf1jm5wRrezCSTI3vmq0B2TlUYwKsExTtAIqIt5x2qVaHX_T3pMcR2yg-uxy3rCbJt0NFADYPpeYibkgPsGcik7L1Sltx1t2pMs',
    allergens: ['Dairy', 'Wheat/Gluten'],
    servingTip: 'Ideal for bridal showers, birthdays, and keepsake guest place settings.',
    variants: [
      { id: 'single', label: 'Single Rosette Pod', price: 4.5, servingNote: '1 domed rosette cupcake' },
      { id: 'set-6', label: 'Set of 6 Favors', price: 24.0, servingNote: '6 domed rosette cupcakes (save $3)' },
    ],
  },
];

export const INITIAL_CRAVING_BOX: CravingBoxItem[] = [
  {
    productId: 'kinder-nutella-tub',
    variantId: 'single',
    name: 'Caramel Loaded Kinder Nutella Tub',
    shortName: 'Caramel Kinder Nutella Tub',
    unitPrice: 8.5,
    quantity: 1,
    eggless: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtH31Vv_y6Az6AJmTTKhvPVrYjep9Ty5968vR8WS5GYElMEGB9ZcpxhwH0SG5Rb6dxSOV6LX1dbXSkrUr8Qwm79hV7BHbLr3kWFoN3o7DaEs-mL8EnYgZVdYJ2EsHEc38ecOMxKEx-eW5PNsXVpTCBFFL9_63QTyEHtlGvSU5e4DMIA6ghh6cc7d_OdZeb6g01g15Cdy_vQQwKqqASwj1yKbveCAe7onVDhEg5o9L9ESesNj8JX2p4',
    shortNote: 'Rich fudge base, toasted hazelnut, Kinder bars',
    unitLabel: 'tub (280g)',
    badgeTag: '100% Eggless',
  },
  {
    productId: 'double-choc-cookie-pie',
    variantId: 'single',
    name: 'Double Chocolate Cookie Pie',
    shortName: 'Double Chocolate Cookie Pie',
    unitPrice: 7.5,
    quantity: 1,
    eggless: false,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXY6B6i4DN_WHEbTLZC7omWCb5SxezVFt_ThcvYqOJH11--ST1wcf2LOSo25kvC50tesUXsT4thzNIsYUDN4YOUZbKj2d3nXwsfHnFrOOtQXH3bakBidvhu0kmhWXKmcLsHc4Yubfqre_3UPKzlFz_kxh1W4w4dxk3jMS4e9QySrmhF1esT4Z6bLckecbHVK53hXr2JcLRaKVfKYHIdrj4yLPJ_cCAh42gKTShUtkYINynOCOcHtYt',
    shortNote: 'Molten dark chocolate couverture center',
    unitLabel: 'deep-dish slice',
    badgeTag: 'Warm to serve',
  },
  {
    productId: 'cookie-bites-ganache',
    variantId: 'single',
    name: 'Chocolate Cookie Bites with Ganache Dip',
    shortName: 'Cookie Bites + Ganache Dip',
    unitPrice: 6.0,
    quantity: 1,
    eggless: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDd8tIu691MzO6b7SPqKwBj1l1iEejLaAnIpR_0cKiIyGeZaPKK0SoAdLWzdEa8JvXLr4NHSaHybVvHho2lBTAtpe9XoIBYdeoV9DO6flOm8pVvBZkEeGe4td6wt0oSeaLi2E_x5R2qPRYCT-tqWM8yJkbzRn3ctYtyjigpD82rwB9jezUNMNLAb21N1pXh4jUTzv6sdWQ7KO4Q_1EeQxQ6suTOytMohFS9iEtNw21Z4J2-LVjI0jlj',
    shortNote: '18 mini crisp bites + warm dipping tub',
    unitLabel: 'dipping set',
    badgeTag: 'Belgian cocoa',
  },
  {
    productId: 'assorted-luxury-treat-box',
    variantId: 'single',
    name: 'Assorted Luxury Treat Box',
    shortName: 'Assorted Luxury Treat Box',
    unitPrice: 14.5,
    quantity: 1,
    eggless: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB7WlwFh_AHejCU8ImjNx5w10PP8S6gVi_6jX374y1tZGIimPVLdqbhUSLqpNFNaWmA7K9nBk3u1u9OaZeHpFcGWU1khQvgMx20pDArt77pyVdHqPIEoRBPqquvNXmI05EFW7suvt3UczljeXCjOTKOTU4MpDDxhf3EliHabfOlI5HhH6zp_XUnSX_-t8seiP_iWa7k0SY7_oqZa5B6YsRWCavOgbMdVb9DCpf5AC_IYAbGIyPs1Fsp',
    shortNote: 'Lotus Biscoff, marble blondie, crinkle squares',
    unitLabel: 'box (4 signature bakes)',
    badgeTag: 'Tasting flight',
  },
  {
    productId: 'caramel-swirl-cloches',
    variantId: 'single',
    name: 'Vanilla & Salted Caramel Swirl Cloches',
    shortName: 'Caramel Swirl Cloche Pods',
    unitPrice: 4.0,
    quantity: 2,
    eggless: false,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1wS6spmNbSMt06vIBvErQsouGlcB5athUEefW0Ak8RFjKs_fL5_lrwe62Ltkh2K4DM9CD536U8Y4Kl3qD430ljpaxAp9lEC21VaiWMKiGulrM1IeXjCa_s25nZqscVYrXgsJ-z42MOgE3veK6Uql6DLouqZyw4_L_IP3bU7dR3-fpicHb_S-s3Jn_gfDcuHQCtvQYUHW-SkDs91K-qJkJE2ZI50xR04L9i6ZAqRI36liyr7lm-Qya',
    shortNote: 'Crystal dome protected, flaky sea-salt ribbon',
    unitLabel: 'individual cloches',
    badgeTag: 'Dome-sealed',
  },
];

export const KITCHEN_GALLERY = [
  {
    title: 'Treat Boxes',
    alt: 'Assorted treat box fresh out of kitchen',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9TFR-ocXdZt9KGco60G0aGPsMz9QO2tgFmt6lXyHaHX3T2NdNBbzA1zSCTeMGmScH3_9INpiGiCO8mYtfZ_AWXBLftWGYyNRG_g9PHQfOhC_MX51s25w38Abupd5wFlZwu6Sfym7jgDBzLQQkJiQL-iiviKCOxdYI54kBGLEyvRwBx1lSdTThbLKvuy-ZtyKWdUuWTc8dy1w4yWQlMcIupwQgLGKEyNv924wexnS_5PY-nyTGrKki',
    category: 'brownies' as CategoryId,
  },
  {
    title: 'Cloche Pods',
    alt: 'Fresh cloche cupcake line-up',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAr5AprPc2rNEDPcgFf1fNgNhMP2v2_PKhkRbWRpfjTRxPpFYnS-YC3zipHw_shYGOWJxedu1J42DiYli8nti-BuJjCuQplQlb7Uby8opBq-A0qYqDwxqBCnF9jgqa1Dnrdeb2rybdavipLlnqGVVpfx20QI7CS5XlLiyqR4KyN09rVcEMVf-u7zl_5Bo5gdlUl3qzKWn8YDxr8-gqfPgvWw4W6HSgHKvyrBYi5hID-ZSZFe1a6HU9Z',
    category: 'cupcakes' as CategoryId,
  },
  {
    title: 'Dip Bowls',
    alt: 'Cookie bites with dip bowl',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCRZvTfqfu_zgBOlU15GhaK0WbQvogxPMgf1XomS8MeHhYwU2N2uwQVizvNT7FCQp7YLgHpPrhRaUKCa_v2stX3-lmcsaubNDF6eR6mEbB3p1e2lTUzJ-ebTQ_gzk2gEM9F08E2PfXyCSzjLgOsUpoR2N7yc79hwpp0s8Lnn804cEtrO_A8ELysl2j-YBUWsztnC4ZnuPZQ2Rn0B_55KuExdsWT0w_NUrQomEU9rCD82jmRieVIz8tt',
    category: 'cookies' as CategoryId,
  },
  {
    title: 'Fresh Pods',
    alt: 'Single serve brownie pods freshly packed',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbA5qhaDBrigumxqvuzutfzJlytATMKcL1yBTjKFnUlUu66c4UjxEZmGApHr9gQCt83lnv00bY54mG1w_HS96ACVZCw8cJQIkp1pG8TCq--4VvTMJr7UDXz6KsCfiq83mZiOO-x9ZW2l0BlOK4sufjKoPI_ekdaAkmu_c6I-qav8q4bB9_DIsI8EmczM0Kh0VrUj542cLSQFAVGcmY4kHc1A_AWIjo_TGyZ51nv4Lvh9paD1txxhU8',
    category: 'brownies' as CategoryId,
  },
];

export interface VoucherRule {
  code: string;
  label: string;
  discountAmount: (subtotal: number) => number;
  description: string;
}

export const VOUCHERS: Record<string, VoucherRule> = {
  DAWNBATCH: {
    code: 'DAWNBATCH',
    label: 'Dawn-Batch Small-Batch Discount',
    discountAmount: (subtotal) => (subtotal > 0 ? Math.min(5, subtotal) : 0),
    description: 'Coupon DAWNBATCH applied ($5.00 off morning run)',
  },
  SWEETDAWN: {
    code: 'SWEETDAWN',
    label: 'Sweet Dawn Welcome Privilege',
    discountAmount: (subtotal) => (subtotal > 0 ? Math.min(5, subtotal) : 0),
    description: 'Coupon SWEETDAWN applied ($5.00 off your Craving Box)',
  },
  NEEVE10: {
    code: 'NEEVE10',
    label: 'Neeve VIP 10% Club Discount',
    discountAmount: (subtotal) => Number((subtotal * 0.1).toFixed(2)),
    description: 'Coupon NEEVE10 applied (10% off subtotal)',
  },
};

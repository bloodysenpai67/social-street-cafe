export interface ImageAsset {
  slug: string;
  widths: number[];
  fallbackWidth: number;
  fallbackHeight: number;
  alt: string;
}

export interface MenuCategory {
  id: string;
  index: string;
  name: string;
  group: 'food' | 'beverages';
  tagline: string;
  description: string;
  image: ImageAsset;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'kitchen' | 'drinks' | 'space';
  categoryLabel: string;
  caption: string;
  spanClass: string;
  aspectClass: string;
  image: ImageAsset;
}

export const CAFE_INFO = {
  name: 'Social Street Cafe',
  studioName: 'BLOODZ Creative Studio',
  addressLines: [
    'Social Street Cafe',
    'Triveni Road, opposite Dakate Kalimandir,',
    'Tribeni, Hooghly, West Bengal 712503, India.',
  ],
  shortAddress: 'Triveni Road, opposite Dakate Kalimandir, Tribeni, Hooghly, WB 712503',
  digitalMenuUrl: 'https://qrmenu.com/menus/social-street-cafe/',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Social+Street+Cafe,+Triveni+Road,+opposite+Dakate+Kalimandir,+Tribeni,+Hooghly,+West+Bengal+712503,+India',
  verifiedPhoneDisplay: '+91 98187 90436',
  verifiedPhoneHref: 'tel:+919818790436',
} as const;

export const HERO_IMAGE: ImageAsset = {
  slug: 'hero-cafe',
  widths: [800, 1344],
  fallbackWidth: 1344,
  fallbackHeight: 756,
  alt: 'A toasted gourmet burger, stone-baked pizza, and frosted iced coffee arranged on a warm walnut table inside Social Street Cafe',
};

export const AMBIENCE_IMAGE: ImageAsset = {
  slug: 'cafe-ambience',
  widths: [480, 900],
  fallbackWidth: 900,
  fallbackHeight: 675,
  alt: 'Warm chocolate brown booth seating, wooden tables, and amber pendant lighting inside a contemporary urban café',
};

export const MEETUP_IMAGE: ImageAsset = {
  slug: 'social-meetup',
  widths: [800, 1344],
  fallbackWidth: 1344,
  fallbackHeight: 756,
  alt: 'Friends gathered around a warm wooden café table sharing pizza, burgers, and chilled drinks together',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'burgers',
    index: '01',
    name: 'Burgers',
    group: 'food',
    tagline: 'Stacked & Griddled',
    description:
      'Golden toasted buns layered with crisp patties, melted cheese, fresh greens, and signature house sauces made for hearty bites.',
    image: {
      slug: 'menu-burger',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Crispy golden burger on a glazed brioche bun with melted cheddar and caramelized onions',
    },
  },
  {
    id: 'pizza',
    index: '02',
    name: 'Pizza',
    group: 'food',
    tagline: 'Baked to Share',
    description:
      'Crisp, bubbly crusts topped with rich tomato sauce, stretchy mozzarella, and crowd-pleasing savoury toppings ideal for the table.',
    image: {
      slug: 'menu-pizza',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Stone-baked pizza with blistered crust, melted mozzarella, and fresh basil leaves on a wooden board',
    },
  },
  {
    id: 'pasta',
    index: '03',
    name: 'Pasta',
    group: 'food',
    tagline: 'Rich & Comforting',
    description:
      'Warm bowls of saucy pasta tossed with aromatic herbs, sautéed vegetables, and generous melted cheese.',
    image: {
      slug: 'menu-pasta',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Creamy penne pasta garnished with herbs, roasted peppers, and parmesan in a stoneware bowl',
    },
  },
  {
    id: 'sandwiches',
    index: '04',
    name: 'Sandwiches',
    group: 'food',
    tagline: 'Pressed & Toasted',
    description:
      'Crisp, golden-grilled slices stacked with savoury fillings, melted cheese, and creamy dressings for effortless snacking.',
    image: {
      slug: 'menu-sandwich',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Toasted artisan club sandwich cut diagonally on a ceramic plate',
    },
  },
  {
    id: 'rolls',
    index: '05',
    name: 'Rolls',
    group: 'food',
    tagline: 'Wrapped & Flavourful',
    description:
      'Warm, flaky wraps filled with bold spiced fillings, crunchy slaw, and zesty chutneys crafted for satisfying street-style flavours.',
    image: {
      slug: 'menu-rolls',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Golden-griddled café rolls sliced on parchment paper with mint dip',
    },
  },
  {
    id: 'snacks',
    index: '06',
    name: 'Snacks',
    group: 'food',
    tagline: 'Table Companions',
    description:
      'Golden fries, seasoned crunch, and shareable bites served hot with dips to keep conversations going.',
    image: {
      slug: 'menu-snacks',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Seasoned crispy fries, spiced wedges, and crunchy bites with dipping sauces',
    },
  },
  {
    id: 'mocktails',
    index: '07',
    name: 'Mocktails',
    group: 'beverages',
    tagline: 'Chilled & Bright',
    description:
      'Vibrant, ice-cold coolers layered with citrus, mint, and sparkling botanicals for a crisp, refreshing lift.',
    image: {
      slug: 'menu-mocktail',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Two chilled café mocktails with citrus, mint, and berries in crystal glasses',
    },
  },
  {
    id: 'shakes',
    index: '08',
    name: 'Shakes',
    group: 'beverages',
    tagline: 'Thick & Indulgent',
    description:
      'Velvety, blended shakes and cold coffee creations crafted for rich chocolatey, creamy, and classic café indulgence.',
    image: {
      slug: 'menu-shakes',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Thick chocolate caramel and hazelnut coffee shakes topped with cream and cocoa',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-burgers',
    title: 'Crafted Burgers',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    caption: 'Toasted brioche buns, crisp textures, and rich melted cheddar.',
    spanClass: 'md:col-span-6 lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
    image: {
      slug: 'menu-burger',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Stacked crispy burger with melted cheddar on a stoneware plate',
    },
  },
  {
    id: 'gallery-cold-coffee',
    title: 'Velvety Cold Coffee',
    category: 'drinks',
    categoryLabel: 'Drinks',
    caption: 'Chilled, creamy pours finished with caramel drizzle and cocoa.',
    spanClass: 'md:col-span-6 lg:col-span-3 lg:row-span-2',
    aspectClass: 'aspect-[3/4] lg:aspect-auto lg:h-full',
    image: {
      slug: 'gallery-cold-coffee',
      widths: [480, 864],
      fallbackWidth: 864,
      fallbackHeight: 1152,
      alt: 'Tall frosted glass of layered iced cold coffee with cream swirl and cocoa dust',
    },
  },
  {
    id: 'gallery-pizza',
    title: 'Hot From the Oven',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    caption: 'Blistered crusts and bubbling mozzarella made to split with the table.',
    spanClass: 'md:col-span-6 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    image: {
      slug: 'menu-pizza',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Artisan pizza sliced on a wooden board with fresh basil',
    },
  },
  {
    id: 'gallery-pasta',
    title: 'Silky Comfort Pasta',
    category: 'kitchen',
    categoryLabel: 'Kitchen',
    caption: 'Rich, herb-flecked sauces clinging to every warm bite.',
    spanClass: 'md:col-span-6 lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    image: {
      slug: 'menu-pasta',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Creamy penne pasta bowl with roasted peppers and herbs',
    },
  },
  {
    id: 'gallery-mocktails',
    title: 'Sparkling Mocktails',
    category: 'drinks',
    categoryLabel: 'Drinks',
    caption: 'Zesty citrus, garden mint, and chilled berry coolers over crushed ice.',
    spanClass: 'md:col-span-6 lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
    image: {
      slug: 'menu-mocktail',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Two vibrant citrus and berry mocktails on a dark wood café table',
    },
  },
  {
    id: 'gallery-ambience',
    title: 'Warm Café Ambience',
    category: 'space',
    categoryLabel: 'Ambience',
    caption: 'Soft amber lighting, natural wood grain, and comfortable booth corners.',
    spanClass: 'md:col-span-12 lg:col-span-12',
    aspectClass: 'aspect-[16/9] lg:aspect-[21/9]',
    image: {
      slug: 'cafe-ambience',
      widths: [480, 900],
      fallbackWidth: 900,
      fallbackHeight: 675,
      alt: 'Warm contemporary café seating with leather booths, wooden tables, and amber pendant lights',
    },
  },
];

export const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Comfort Food Worth Sharing',
    description:
      'From loaded pizzas and crisp burgers to saucy pasta and crunchy street-style rolls, every plate is built for passing around the table.',
  },
  {
    number: '02',
    title: 'Chilled Sips & Slow Catch-Ups',
    description:
      'Pair long conversations with thick shakes, cold coffee, and bright mocktails in a setting where nobody rushes you out the door.',
  },
  {
    number: '03',
    title: 'Right in Your Neighbourhood',
    description:
      'Located on Triveni Road opposite Dakate Kalimandir, making it an easy, familiar meeting point for friends across Tribeni and Hooghly.',
  },
] as const;

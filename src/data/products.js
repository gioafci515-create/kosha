export const CATEGORIES = [
  { slug: 'new', label: 'New Arrivals' },
  { slug: 'tees', label: 'T-Shirts' },
  { slug: 'shirts', label: 'Oxfords & Shirts' },
  { slug: 'sweaters', label: 'Sweaters' },
  { slug: 'outerwear', label: 'Outerwear' },
  { slug: 'denim', label: 'Denim' },
  { slug: 'trousers', label: 'Trousers' },
  { slug: 'shorts', label: 'Shorts' },
  { slug: 'accessories', label: 'Accessories' },
  { slug: 'footwear', label: 'Footwear' },
  { slug: 'best-sellers', label: 'Best Sellers' },
  { slug: 'sale', label: 'Last Chance' },
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const PRODUCTS = [
  {
    slug: 'heavyweight-tee',
    name: 'The Heavyweight Tee',
    category: 'tees',
    price: 48,
    fit: 'Classic',
    fabric: '100% Heavyweight Cotton, 8.5 oz',
    description:
      'A long-staple cotton tee knit on slow, vintage looms. Reinforced collar, clean hem, a quiet silhouette built to outlast the season.',
    badges: ['New'],
    tags: ['new', 'best-sellers'],
    colors: [
      { name: 'Bone', hex: '#F5F1EA', images: [img('1521572163474-6864f9cf17ab'), img('1618354691373-d851c5c3a990')] },
      { name: 'Ink', hex: '#1A1A1A', images: [img('1618354691373-d851c5c3a990'), img('1521572163474-6864f9cf17ab')] },
      { name: 'Clay', hex: '#8B6F4E', images: [img('1520975916090-3105956dac38'), img('1521572163474-6864f9cf17ab')] },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'curved-hem-pocket-tee',
    name: 'Curved Hem Pocket Tee',
    category: 'tees',
    price: 42,
    fit: 'Relaxed',
    fabric: '100% Supima Cotton, 6.5 oz',
    description:
      'Soft Supima with a curved hem and a single chest pocket. Wears like your favorite tee on day one.',
    tags: ['tees'],
    colors: [
      { name: 'Olive', hex: '#5A5A3E', images: [img('1503341504253-dff4815485f1'), img('1520975916090-3105956dac38')] },
      { name: 'Sand', hex: '#C9B99B', images: [img('1520975916090-3105956dac38'), img('1503341504253-dff4815485f1')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'field-oxford',
    name: 'Field Oxford Shirt',
    category: 'shirts',
    price: 128,
    fit: 'Standard',
    fabric: 'Japanese Oxford Cotton',
    description:
      'Mid-weight Japanese oxford, tonal buttons, yoke shoulder. A shirt you can button to the collar or leave half open.',
    badges: ['Best Seller'],
    tags: ['shirts', 'best-sellers'],
    colors: [
      { name: 'Bone', hex: '#F5F1EA', images: [img('1516826957135-700dedea698c'), img('1583743814966-8936f5b7be1a')] },
      { name: 'Mist', hex: '#D9D5CC', images: [img('1583743814966-8936f5b7be1a'), img('1516826957135-700dedea698c')] },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'selvedge-work-shirt',
    name: 'Selvedge Work Shirt',
    category: 'shirts',
    price: 165,
    fit: 'Classic',
    fabric: 'Japanese Selvedge Chambray',
    description:
      'A utility-cut chambray with chain-stitched hems. Deepens with every wash.',
    tags: ['shirts'],
    colors: [
      { name: 'Chambray', hex: '#6E7C8A', images: [img('1602810318383-e386cc2a3ccf'), img('1516826957135-700dedea698c')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'lambswool-crew',
    name: 'Lambswool Crewneck',
    category: 'sweaters',
    price: 148,
    fit: 'Standard',
    fabric: '100% Scottish Lambswool',
    description:
      'Soft, light, warmer than it looks. Knit in a small Borders mill from single-origin lambswool.',
    badges: ['New'],
    tags: ['new', 'sweaters'],
    colors: [
      { name: 'Oat', hex: '#E7DFCE', images: [img('1620799140408-edc6dcb6d633'), img('1576566588028-4147f3842f27')] },
      { name: 'Rust', hex: '#8B4A2B', images: [img('1576566588028-4147f3842f27'), img('1620799140408-edc6dcb6d633')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'shawl-cardigan',
    name: 'Shawl Collar Cardigan',
    category: 'sweaters',
    price: 198,
    fit: 'Relaxed',
    fabric: 'Merino & Alpaca Blend',
    description:
      'Chunky shawl cardigan with horn buttons. The kind of sweater that earns a permanent spot on the chair by the door.',
    tags: ['sweaters'],
    colors: [
      { name: 'Charcoal', hex: '#2C2A27', images: [img('1608228088998-57828365d486'), img('1576566588028-4147f3842f27')] },
    ],
    sizes: ['M', 'L', 'XL'],
  },
  {
    slug: 'waxed-field-jacket',
    name: 'Waxed Field Jacket',
    category: 'outerwear',
    price: 395,
    fit: 'Standard',
    fabric: 'British Waxed Cotton, Corduroy Collar',
    description:
      'A four-pocket field jacket cut from 10oz waxed cotton, with an olive corduroy collar and a quilted satin lining.',
    badges: ['Best Seller'],
    tags: ['outerwear', 'best-sellers'],
    colors: [
      { name: 'Olive', hex: '#5A5A3E', images: [img('1514296958064-8b08c8d01571'), img('1520975916090-3105956dac38')] },
      { name: 'Bark', hex: '#4A3626', images: [img('1520975916090-3105956dac38'), img('1514296958064-8b08c8d01571')] },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'wool-peacoat',
    name: 'Melton Wool Peacoat',
    category: 'outerwear',
    price: 485,
    fit: 'Classic',
    fabric: 'Italian Melton Wool',
    description:
      'Double-breasted peacoat in a dense Italian melton. Cut short enough to move, warm enough to stand still.',
    tags: ['outerwear'],
    colors: [
      { name: 'Ink', hex: '#1A1A1A', images: [img('1617114919297-3c8ddb01f599'), img('1514296958064-8b08c8d01571')] },
    ],
    sizes: ['M', 'L', 'XL'],
  },
  {
    slug: 'raw-selvedge-denim',
    name: 'Raw Selvedge Denim',
    category: 'denim',
    price: 198,
    fit: 'Standard',
    fabric: '14oz Japanese Selvedge, Indigo Rope-Dyed',
    description:
      'A straight-leg in unsanforized 14oz selvedge. Fades shaped by you, not a factory.',
    badges: ['Best Seller'],
    tags: ['denim', 'best-sellers'],
    colors: [
      { name: 'Indigo', hex: '#20314A', images: [img('1582418702059-97ebafb35d09'), img('1542272604-787c3835535d')] },
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
  },
  {
    slug: 'stone-washed-denim',
    name: 'Stone Washed Straight',
    category: 'denim',
    price: 158,
    fit: 'Straight',
    fabric: '13oz Cone Mills Denim',
    description:
      'A stone-washed straight leg with a broken-in hand. Ready to wear out of the box.',
    tags: ['denim'],
    colors: [
      { name: 'Mid Wash', hex: '#6F86A8', images: [img('1542272604-787c3835535d'), img('1582418702059-97ebafb35d09')] },
    ],
    sizes: ['30', '32', '34', '36'],
  },
  {
    slug: 'officer-trouser',
    name: 'Officer Trouser',
    category: 'trousers',
    price: 168,
    fit: 'Tailored',
    fabric: 'Italian Cotton Twill',
    description:
      'A clean, pleat-front officer trouser. Sits above the hip; tapers clean to the ankle.',
    tags: ['trousers', 'new'],
    colors: [
      { name: 'Stone', hex: '#C9B99B', images: [img('1594938298603-c8148c4dae35'), img('1607345366928-199ea26cfe3e')] },
      { name: 'Olive', hex: '#5A5A3E', images: [img('1607345366928-199ea26cfe3e'), img('1594938298603-c8148c4dae35')] },
    ],
    sizes: ['30', '32', '34', '36'],
  },
  {
    slug: 'camp-short',
    name: 'Camp Short',
    category: 'shorts',
    price: 88,
    fit: 'Relaxed',
    fabric: 'Garment-Dyed Cotton',
    description:
      'A 7" garment-dyed cotton short. Two front pockets, one back, one hidden.',
    tags: ['shorts'],
    colors: [
      { name: 'Sand', hex: '#C9B99B', images: [img('1591195853828-11db59a44f6b'), img('1594938298603-c8148c4dae35')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'linen-band-collar',
    name: 'Linen Band Collar',
    category: 'shirts',
    price: 118,
    fit: 'Relaxed',
    fabric: 'Irish Linen',
    description:
      'A band-collar linen shirt with tonal shell buttons. Breathes in August, layers in October.',
    tags: ['shirts', 'sale'],
    colors: [
      { name: 'Bone', hex: '#F5F1EA', images: [img('1527719327859-c6ce80353573'), img('1516826957135-700dedea698c')] },
      { name: 'Olive', hex: '#5A5A3E', images: [img('1516826957135-700dedea698c'), img('1527719327859-c6ce80353573')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    salePrice: 88,
  },
  {
    slug: 'weatherproof-chore',
    name: 'Weatherproof Chore Coat',
    category: 'outerwear',
    price: 345,
    fit: 'Relaxed',
    fabric: 'Ventile® Cotton, Waxed Finish',
    description:
      'A three-pocket chore cut from Ventile cotton — tightly woven, weatherproof, and built to break in with grace.',
    tags: ['outerwear', 'new'],
    colors: [
      { name: 'Clay', hex: '#8B6F4E', images: [img('1551028719-00167b16eac5'), img('1514296958064-8b08c8d01571')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'long-sleeve-henley',
    name: 'Slub Long-Sleeve Henley',
    category: 'tees',
    price: 68,
    fit: 'Standard',
    fabric: 'Slub Cotton Jersey, 7 oz',
    description:
      'Three-button henley in an irregular slub cotton. Warms under a flannel, stands on its own by the fire.',
    tags: ['tees', 'new'],
    colors: [
      { name: 'Ivory', hex: '#ECE5D3', images: [img('1562157873-818bc0726f68'), img('1503341504253-dff4815485f1')] },
      { name: 'Charcoal', hex: '#2C2A27', images: [img('1503341504253-dff4815485f1'), img('1562157873-818bc0726f68')] },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'striped-breton',
    name: 'Breton Striped Tee',
    category: 'tees',
    price: 58,
    fit: 'Classic',
    fabric: 'French Cotton Jersey, 6 oz',
    description:
      'A close-knit cotton Breton in the tradition of French naval deck tees. Slim neck, boat cut.',
    tags: ['tees'],
    colors: [
      { name: 'Ecru/Ink', hex: '#1A1A1A', images: [img('1618354691373-d851c5c3a990'), img('1521572163474-6864f9cf17ab')] },
      { name: 'Ecru/Rust', hex: '#8B4A2B', images: [img('1521572163474-6864f9cf17ab'), img('1618354691373-d851c5c3a990')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'pique-polo',
    name: 'Heavyweight Piqué Polo',
    category: 'tees',
    price: 78,
    fit: 'Standard',
    fabric: 'Cotton Piqué, 8 oz',
    description:
      'A weighty piqué polo with a ribbed collar and tonal buttons. A summer layer that holds its shape.',
    tags: ['tees', 'best-sellers'],
    colors: [
      { name: 'Olive', hex: '#5A5A3E', images: [img('1542272604-787c3835535d'), img('1520975916090-3105956dac38')] },
      { name: 'Navy', hex: '#20314A', images: [img('1520975916090-3105956dac38'), img('1542272604-787c3835535d')] },
      { name: 'Bone', hex: '#F5F1EA', images: [img('1521572163474-6864f9cf17ab'), img('1520975916090-3105956dac38')] },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'western-denim-shirt',
    name: 'Western Denim Shirt',
    category: 'shirts',
    price: 145,
    fit: 'Standard',
    fabric: '10oz Japanese Denim',
    description:
      'Pearl-snap western in raw Japanese denim. Sawtooth pockets, yoke back, breaks in like an old friend.',
    tags: ['shirts', 'new'],
    colors: [
      { name: 'Indigo', hex: '#20314A', images: [img('1602810318383-e386cc2a3ccf'), img('1583743814966-8936f5b7be1a')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'brushed-flannel',
    name: 'Brushed Flannel Overshirt',
    category: 'shirts',
    price: 158,
    fit: 'Relaxed',
    fabric: 'Portuguese Brushed Cotton Flannel',
    description:
      'A heavyweight flannel with a four-pocket overshirt cut. Brushed soft on both sides.',
    tags: ['shirts', 'best-sellers'],
    colors: [
      { name: 'Rust Plaid', hex: '#8B4A2B', images: [img('1516826957135-700dedea698c'), img('1583743814966-8936f5b7be1a')] },
      { name: 'Forest Plaid', hex: '#3B4B36', images: [img('1583743814966-8936f5b7be1a'), img('1516826957135-700dedea698c')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'fisherman-cable',
    name: 'Aran Fisherman Cable',
    category: 'sweaters',
    price: 225,
    fit: 'Classic',
    fabric: 'Irish Wool, Undyed',
    description:
      'Heirloom-weight cable knit from undyed Irish wool. Honeycomb panels front and back.',
    tags: ['sweaters', 'new'],
    colors: [
      { name: 'Natural', hex: '#E7DFCE', images: [img('1620799140408-edc6dcb6d633'), img('1608228088998-57828365d486')] },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'merino-quarter-zip',
    name: 'Merino Quarter Zip',
    category: 'sweaters',
    price: 168,
    fit: 'Standard',
    fabric: 'Fine-Gauge Italian Merino',
    description:
      'A trim quarter-zip in 18-gauge Italian merino. Lightweight enough to layer, dense enough to stand alone.',
    tags: ['sweaters'],
    colors: [
      { name: 'Slate', hex: '#4B5563', images: [img('1576566588028-4147f3842f27'), img('1620799140408-edc6dcb6d633')] },
      { name: 'Oat', hex: '#E7DFCE', images: [img('1620799140408-edc6dcb6d633'), img('1576566588028-4147f3842f27')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'type-iii-jacket',
    name: 'Type III Denim Jacket',
    category: 'outerwear',
    price: 245,
    fit: 'Standard',
    fabric: '13.5oz Selvedge Denim',
    description:
      'The classic Type III silhouette in mid-weight selvedge. Chainstitch hems and copper rivets.',
    tags: ['outerwear', 'denim', 'best-sellers'],
    colors: [
      { name: 'Raw Indigo', hex: '#20314A', images: [img('1542272604-787c3835535d'), img('1582418702059-97ebafb35d09')] },
      { name: 'Washed', hex: '#6F86A8', images: [img('1582418702059-97ebafb35d09'), img('1542272604-787c3835535d')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'mountain-parka',
    name: 'Mountain Parka',
    category: 'outerwear',
    price: 425,
    fit: 'Relaxed',
    fabric: '60/40 Cloth, DWR Finish',
    description:
      'A packable mountain parka in 60/40 cloth with a drawstring waist and hood. Four bellowed pockets.',
    tags: ['outerwear', 'new'],
    colors: [
      { name: 'Moss', hex: '#5A5A3E', images: [img('1551028719-00167b16eac5'), img('1514296958064-8b08c8d01571')] },
      { name: 'Tan', hex: '#C9B99B', images: [img('1514296958064-8b08c8d01571'), img('1551028719-00167b16eac5')] },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    slug: 'slim-taper-denim',
    name: 'Slim Taper Denim',
    category: 'denim',
    price: 168,
    fit: 'Slim',
    fabric: '12oz Cone Mills',
    description:
      'A clean slim-taper in American-milled Cone denim. Cut close through the thigh, tapered to the ankle.',
    tags: ['denim'],
    colors: [
      { name: 'Dark Wash', hex: '#1F2D44', images: [img('1582418702059-97ebafb35d09'), img('1542272604-787c3835535d')] },
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
  },
  {
    slug: 'carpenter-pant',
    name: 'Carpenter Pant',
    category: 'trousers',
    price: 148,
    fit: 'Relaxed',
    fabric: '10oz Cotton Duck Canvas',
    description:
      'Double-knee duck canvas with a hammer loop and utility pockets. Cut for movement and mileage.',
    tags: ['trousers', 'new'],
    colors: [
      { name: 'Field Tan', hex: '#B8A27A', images: [img('1594938298603-c8148c4dae35'), img('1607345366928-199ea26cfe3e')] },
      { name: 'Char', hex: '#2C2A27', images: [img('1607345366928-199ea26cfe3e'), img('1594938298603-c8148c4dae35')] },
    ],
    sizes: ['30', '32', '34', '36', '38'],
  },
  {
    slug: 'linen-trouser',
    name: 'Drawstring Linen Trouser',
    category: 'trousers',
    price: 138,
    fit: 'Relaxed',
    fabric: 'Irish Linen',
    description:
      'A soft-waist linen trouser with drawcord and flat front. Breathes in August, layers in October.',
    tags: ['trousers', 'sale'],
    colors: [
      { name: 'Natural', hex: '#ECE5D3', images: [img('1594938298603-c8148c4dae35'), img('1527719327859-c6ce80353573')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    salePrice: 98,
  },
  {
    slug: 'surf-trunk',
    name: 'Nylon Surf Trunk',
    category: 'shorts',
    price: 78,
    fit: 'Standard',
    fabric: 'Recycled Nylon',
    description:
      'A mid-length surf trunk in quick-dry recycled nylon. Mesh lining, tonal drawcord.',
    tags: ['shorts', 'new'],
    colors: [
      { name: 'Sun Faded', hex: '#D4A373', images: [img('1591195853828-11db59a44f6b'), img('1594938298603-c8148c4dae35')] },
      { name: 'Sea', hex: '#3B6A86', images: [img('1594938298603-c8148c4dae35'), img('1591195853828-11db59a44f6b')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'canvas-cap',
    name: 'Waxed Canvas Cap',
    category: 'accessories',
    price: 58,
    fit: 'One Size',
    fabric: 'British Waxed Cotton',
    description:
      'A six-panel cap in waxed British cotton. Develops a patina the longer you wear it.',
    tags: ['accessories', 'new'],
    colors: [
      { name: 'Olive', hex: '#5A5A3E', images: [img('1521369909029-2afed882baee'), img('1514296958064-8b08c8d01571')] },
      { name: 'Bark', hex: '#4A3626', images: [img('1514296958064-8b08c8d01571'), img('1521369909029-2afed882baee')] },
    ],
    sizes: ['One Size'],
  },
  {
    slug: 'bridle-leather-belt',
    name: 'Bridle Leather Belt',
    category: 'accessories',
    price: 128,
    fit: 'Standard',
    fabric: 'English Bridle Leather, Solid Brass',
    description:
      'Hand-cut bridle leather, stitched edges, solid brass buckle. Stamped, not printed.',
    tags: ['accessories', 'best-sellers'],
    colors: [
      { name: 'Chestnut', hex: '#7A4D2C', images: [img('1553062407-98eeb64c6a62'), img('1542272604-787c3835535d')] },
      { name: 'Black', hex: '#1A1A1A', images: [img('1542272604-787c3835535d'), img('1553062407-98eeb64c6a62')] },
    ],
    sizes: ['30', '32', '34', '36', '38'],
  },
  {
    slug: 'merino-beanie',
    name: 'Ribbed Merino Beanie',
    category: 'accessories',
    price: 48,
    fit: 'One Size',
    fabric: '100% Merino Wool',
    description:
      'A fisherman-rib beanie knit from single-origin merino. Watchcap length, generous cuff.',
    tags: ['accessories'],
    colors: [
      { name: 'Ink', hex: '#1A1A1A', images: [img('1576566588028-4147f3842f27'), img('1608228088998-57828365d486')] },
      { name: 'Oat', hex: '#E7DFCE', images: [img('1608228088998-57828365d486'), img('1576566588028-4147f3842f27')] },
      { name: 'Rust', hex: '#8B4A2B', images: [img('1620799140408-edc6dcb6d633'), img('1576566588028-4147f3842f27')] },
    ],
    sizes: ['One Size'],
  },
  {
    slug: 'wool-scarf',
    name: 'Donegal Wool Scarf',
    category: 'accessories',
    price: 88,
    fit: 'One Size',
    fabric: 'Donegal Tweed',
    description:
      'A long, heavyweight Donegal wool scarf. Flecked with the Irish hillsides it came from.',
    tags: ['accessories', 'new'],
    colors: [
      { name: 'Moor', hex: '#3B4B36', images: [img('1608228088998-57828365d486'), img('1576566588028-4147f3842f27')] },
    ],
    sizes: ['One Size'],
  },
  {
    slug: 'leather-boot',
    name: 'Moc-Toe Work Boot',
    category: 'footwear',
    price: 385,
    fit: 'Standard',
    fabric: 'Horween Chromexcel, Vibram Sole',
    description:
      'A moc-toe work boot built on a wedge Vibram sole. Goodyear welt, triple-stitched.',
    tags: ['footwear', 'best-sellers'],
    colors: [
      { name: 'Natural CXL', hex: '#A0693B', images: [img('1543163521-1bf539c55dd2'), img('1549298916-b41d501d3772')] },
    ],
    sizes: ['8', '9', '10', '11', '12', '13'],
  },
  {
    slug: 'canvas-sneaker',
    name: 'Court Canvas Sneaker',
    category: 'footwear',
    price: 128,
    fit: 'Standard',
    fabric: 'Heavyweight Canvas, Leather Lining',
    description:
      'A clean low-top in heavyweight canvas with a full leather lining and vulcanized sole.',
    tags: ['footwear', 'new'],
    colors: [
      { name: 'Off White', hex: '#F5F1EA', images: [img('1549298916-b41d501d3772'), img('1543163521-1bf539c55dd2')] },
      { name: 'Charcoal', hex: '#2C2A27', images: [img('1543163521-1bf539c55dd2'), img('1549298916-b41d501d3772')] },
    ],
    sizes: ['8', '9', '10', '11', '12'],
  },
  {
    slug: 'penny-loafer',
    name: 'Unlined Penny Loafer',
    category: 'footwear',
    price: 325,
    fit: 'Standard',
    fabric: 'Italian Calfskin, Leather Sole',
    description:
      'An unlined Italian calfskin loafer on a flexible leather sole. Wears like a house shoe, looks like a dress shoe.',
    tags: ['footwear'],
    colors: [
      { name: 'Tan', hex: '#A0693B', images: [img('1542272604-787c3835535d'), img('1543163521-1bf539c55dd2')] },
      { name: 'Espresso', hex: '#3B2612', images: [img('1543163521-1bf539c55dd2'), img('1542272604-787c3835535d')] },
    ],
    sizes: ['8', '9', '10', '11', '12'],
  },
  {
    slug: 'twill-overshirt',
    name: 'Garment-Dyed Overshirt',
    category: 'shirts',
    price: 168,
    fit: 'Relaxed',
    fabric: 'Japanese Cotton Twill',
    description:
      'A shirt-jacket hybrid in heavyweight Japanese twill, garment-dyed for a lived-in hand.',
    tags: ['shirts', 'outerwear'],
    colors: [
      { name: 'Rust', hex: '#8B4A2B', images: [img('1551028719-00167b16eac5'), img('1516826957135-700dedea698c')] },
      { name: 'Sage', hex: '#7A8471', images: [img('1516826957135-700dedea698c'), img('1551028719-00167b16eac5')] },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    slug: 'wide-leg-denim',
    name: 'Wide Leg Denim',
    category: 'denim',
    price: 178,
    fit: 'Wide',
    fabric: '14oz Selvedge',
    description:
      'A high-rise, wide-leg cut in ring-spun Japanese selvedge. Moves like a trouser, fades like denim.',
    tags: ['denim', 'new'],
    colors: [
      { name: 'Raw', hex: '#20314A', images: [img('1582418702059-97ebafb35d09'), img('1542272604-787c3835535d')] },
    ],
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    slug: 'sweat-crew',
    name: 'Loopwheel Sweatshirt',
    category: 'sweaters',
    price: 118,
    fit: 'Classic',
    fabric: 'Loopwheel Cotton Fleece',
    description:
      'A vintage loopwheel sweatshirt with reinforced V-gusset. Softens with every wash.',
    tags: ['sweaters', 'best-sellers'],
    colors: [
      { name: 'Ash', hex: '#D9D5CC', images: [img('1576566588028-4147f3842f27'), img('1620799140408-edc6dcb6d633')] },
      { name: 'Ink', hex: '#1A1A1A', images: [img('1620799140408-edc6dcb6d633'), img('1576566588028-4147f3842f27')] },
      { name: 'Olive', hex: '#5A5A3E', images: [img('1608228088998-57828365d486'), img('1576566588028-4147f3842f27')] },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
];

export const byCategory = (slug) => {
  if (!slug) return PRODUCTS;
  return PRODUCTS.filter(
    (p) => p.category === slug || (p.tags || []).includes(slug),
  );
};

export const findBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

export const allColors = () => {
  const seen = new Map();
  for (const p of PRODUCTS) {
    for (const c of p.colors) {
      if (!seen.has(c.name)) seen.set(c.name, c.hex);
    }
  }
  return Array.from(seen, ([name, hex]) => ({ name, hex }));
};

export const allSizes = () => {
  const set = new Set();
  for (const p of PRODUCTS) for (const s of p.sizes) set.add(s);
  return Array.from(set);
};

export const allFits = () => Array.from(new Set(PRODUCTS.map((p) => p.fit)));

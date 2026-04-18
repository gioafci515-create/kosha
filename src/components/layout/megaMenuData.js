export const MEGA_MENU = {
  men: {
    label: 'Men',
    columns: [
      {
        heading: 'Shop',
        links: [
          { label: 'New Arrivals', to: '/collection/new' },
          { label: 'Best Sellers', to: '/collection/best-sellers' },
          { label: 'Back in Stock', to: '/collection/restock' },
          { label: 'Last Chance', to: '/collection/sale' },
        ],
      },
      {
        heading: 'Tops',
        links: [
          { label: 'T-Shirts', to: '/collection/tees' },
          { label: 'Oxfords & Shirts', to: '/collection/shirts' },
          { label: 'Sweaters', to: '/collection/sweaters' },
          { label: 'Outerwear', to: '/collection/outerwear' },
        ],
      },
      {
        heading: 'Bottoms',
        links: [
          { label: 'Denim', to: '/collection/denim' },
          { label: 'Trousers', to: '/collection/trousers' },
          { label: 'Shorts', to: '/collection/shorts' },
        ],
      },
      {
        heading: 'Finish',
        links: [
          { label: 'Footwear', to: '/collection/footwear' },
          { label: 'Accessories', to: '/collection/accessories' },
          { label: 'Last Chance', to: '/collection/sale' },
        ],
      },
    ],
    feature: {
      image:
        'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=70',
      caption: 'The Heavyweight Tee',
      to: '/product/heavyweight-tee',
    },
  },
  about: {
    label: 'About',
    columns: [
      {
        heading: 'Kosha',
        links: [
          { label: 'Our Story', to: '/about' },
          { label: 'The Kosha Standard', to: '/about#standard' },
          { label: 'Journal', to: '/journal' },
          { label: 'Stores', to: '/stores' },
        ],
      },
    ],
    feature: {
      image:
        'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=70',
      caption: 'Inside the workshop',
      to: '/journal',
    },
  },
};

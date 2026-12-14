/**
 * Product & Category Catalogue for HOME IDOLS.
 *
 * Measurements:
 * - Animal Figurines: Height 14 cm, Width 13 cm
 * - Lord Idols (POP Idols): Height 24 cm, Width 10 cm
 * - Other decorative pieces: editable placeholders until finalized
 */

export const CATEGORIES = [
  {
    id: 'traditional-dolls',
    name: 'Traditional Dolls',
    image: '/images/products/traditional-dolls.webp',
    description:
      'Gracefully crafted traditional dolls featuring classic attire, expressive detailing, and vibrant finishes.',
  },
  {
    id: 'animal-figurines',
    name: 'Animal Figurines',
    image: '/images/products/golden-elephant-pair.jpeg',
    description:
      'Charming animal, bird, and fish showpieces designed with delightful colours and smooth contours for shelves and tables.',
  },
  {
    id: 'teddy-bear-collection',
    name: 'Teddy Bear Collection',
    image: '/images/products/silver-teddy-bears.jpg',
    description:
      'Beloved teddy bear figurines with lustrous finishes that bring warmth and character to any corner.',
  },
  {
    id: 'decorative-showpieces',
    name: 'Decorative Showpieces',
    image: '/images/products/decorative-bear-couple.webp',
    description:
      'Artistic decorative pairs and centerpiece accents curated for living rooms, showcases, and gifting.',
  },
  {
    id: 'pop-idols',
    name: 'POP Idols',
    image: '/images/products/lord-krishna-idol.jpeg',
    description:
      'Finely moulded Plaster of Paris divine idols crafted with care, balanced proportions, and enduring appeal.',
  },
  {
    id: 'special-collections',
    name: 'Special Collections',
    image: '/images/products/laughing-buddha-couple.jpeg',
    description:
      'Distinctive seasonal and festive creations tailored for memorable occasions and home styling.',
  },
];

export const PRODUCTS = [
  // POP Idols (Lord Idols: Height 24 cm, Width 10 cm)
  {
    id: 'lord-krishna-idol',
    name: 'Lord Krishna Idol',
    category: 'POP Idols',
    image: '/images/products/lord-krishna-idol.jpeg',
    height: '24 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Vibrant Plaster of Paris Lord Krishna idol with flute, painted in metallic blue, gold, and green tones.',
    fullDescription:
      'A finely detailed Lord Krishna POP idol standing on a lotus base, finished in rich metallic blue, gold, red, and green accents. Ideal for pooja rooms, festive displays, and devotional gifting.',
  },
  {
    id: 'goddess-saraswati-idol',
    name: 'Goddess Saraswati Idol',
    category: 'POP Idols',
    image: '/images/products/goddess-saraswati-idol.jpeg',
    height: '24 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Graceful Goddess Saraswati POP idol seated on a lotus with veena, accented in silver, gold, and magenta.',
    fullDescription:
      'Elegantly sculpted Goddess Saraswati POP idol holding the veena atop a multi-tiered lotus pedestal. Hand-finished with luminous silver, gold, and magenta details.',
  },
  {
    id: 'krishna-with-cow-idol',
    name: 'Lord Krishna with Cow Idol',
    category: 'POP Idols',
    image: '/images/products/krishna-with-cow-idol.jpeg',
    height: '24 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Traditional Lord Krishna POP idol accompanied by a sacred cow, finished in bright festive colours.',
    fullDescription:
      'A devotional Plaster of Paris idol depicting Lord Krishna playing the flute beside a cow, highlighted with red, gold, green, and silver finishes.',
  },
  {
    id: 'goddess-lakshmi-idol',
    name: 'Goddess Lakshmi Idol',
    category: 'POP Idols',
    image: '/images/products/goddess-lakshmi-idol.jpeg',
    height: '24 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Auspicious Goddess Lakshmi POP idol seated on a red lotus in rich emerald green and gold detailing.',
    fullDescription:
      'Finely crafted Goddess Lakshmi POP idol seated in blessing posture on a blooming red lotus, dressed in shimmering green and gold traditional attire.',
  },
  {
    id: 'lord-shiva-idol',
    name: 'Lord Shiva Idol',
    category: 'POP Idols',
    image: '/images/products/lord-shiva-idol.jpeg',
    height: '12 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Seated Lord Shiva POP idol in blessing posture with metallic blue, gold, and magenta accents.',
    fullDescription:
      'A serene seated Lord Shiva Plaster of Paris (POP) idol finished in shimmering blue, gold, and magenta tones, crafted for pooja rooms, shelves, and devotional gifting.',
  },
  {
    id: 'shiva-parvati-ganesha-idol',
    name: 'Shiva Parvati Ganesha Idol',
    category: 'POP Idols',
    image: '/images/products/shiva-parvati-ganesha-idol.jpeg',
    height: '12 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Auspicious Shiva Parvati & Ganesha family POP idol with vibrant magenta, gold, and green detailing.',
    fullDescription:
      'A traditional Shiva Parvati Ganesha family idol moulded in Plaster of Paris (POP) with bright festive colours and fine detailing, ideal for home altars and gifting.',
  },
  {
    id: 'radha-krishna-idol',
    name: 'Radha Krishna Idol',
    category: 'POP Idols',
    image: '/images/products/radha-krishna-idol.jpeg',
    height: '12 cm',
    width: '10 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Graceful Radha Krishna POP idol playing the flute, finished in gold, magenta, and turquoise.',
    fullDescription:
      'An expressive Radha Krishna Plaster of Paris (POP) idol standing on a decorative pink-and-blue base, finished in radiant gold, magenta, and turquoise accents.',
  },

  // Traditional Dolls & Decorative Showpieces & Teddy Bears & Special Collections
  {
    id: 'traditional-dolls',
    name: 'Traditional Dolls',
    category: 'Traditional Dolls',
    image: '/images/products/traditional-dolls.webp',
    height: 'To be updated',
    width: 'To be updated',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Classic traditional POP doll pair finished with rich magenta and green hand-painted accents.',
    fullDescription:
      'A timeless Traditional Dolls showcase pair crafted from Plaster of Paris (POP). Designed with balanced proportions and expressive traditional styling, ideal for home showcases, festive displays, and thoughtful gifting.',
  },
  {
    id: 'silver-teddy-bears',
    name: 'Silver Teddy Bears',
    category: 'Teddy Bear Collection',
    image: '/images/products/silver-teddy-bears.jpg',
    height: 'To be updated',
    width: 'To be updated',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Elegant silver-finished teddy bear showpieces offering a modern metallic sheen for contemporary interiors.',
    fullDescription:
      'Our Silver Teddy Bears combine a beloved classic silhouette with a refined metallic-silver, pink, and blue finish. Moulded in Plaster of Paris (POP), they make an eye-catching accent for living rooms and gift hampers.',
  },
  {
    id: 'decorative-bear-couple',
    name: 'Decorative Bear Couple',
    category: 'Decorative Showpieces',
    image: '/images/products/decorative-bear-couple.webp',
    height: 'To be updated',
    width: 'To be updated',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Artistic bear couple showpiece crafted to add warmth and charm to living spaces and gift collections.',
    fullDescription:
      'A charming Decorative Bear Couple sculpted in Plaster of Paris (POP) with careful attention to detail and finish. Designed as a centerpiece showpiece for home decor, anniversaries, and special occasions.',
  },
  {
    id: 'cute-couple-showpiece',
    name: 'Cute Couple Showpiece',
    category: 'Decorative Showpieces',
    image: '/images/products/cute-couple-showpiece.jpeg',
    height: 'To be updated',
    width: 'To be updated',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Cheerful boy-and-girl couple figurine set in vibrant red, gold, and blue tones on a green base.',
    fullDescription:
      'A heartwarming Plaster of Paris couple showpiece with glossy red, gold, and blue detailing, crafted for living room showcases, shelves, and gifting.',
  },
  {
    id: 'laughing-buddha-couple',
    name: 'Laughing Buddha Couple',
    category: 'Special Collections',
    image: '/images/products/laughing-buddha-couple.jpeg',
    height: 'To be updated',
    width: 'To be updated',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Joyful Laughing Buddha pair finished in warm pink, magenta, and gold tones for positive home vibes.',
    fullDescription:
      'A special-collection Laughing Buddha couple moulded in Plaster of Paris (POP) with bright pink, magenta, and gold ornaments, ideal for tabletops and festive gifting.',
  },

  // Animal Figurines (Height 14 cm, Width 13 cm)
  {
    id: 'pink-animal-figurines',
    name: 'Pink Animal Figurines',
    category: 'Animal Figurines',
    image: '/images/products/pink-animal-figurines.webp',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Playful pink-toned animal figurine pair with smooth POP sculpting and cheerful showroom appeal.',
    fullDescription:
      'Delightful Pink Animal Figurines crafted in Plaster of Paris (POP) with golden floral accents and green ear highlights. Perfect for side tables, shelves, and decorative wall niches.',
  },
  {
    id: 'golden-elephant-pair',
    name: 'Golden Elephant Pair',
    category: 'Animal Figurines',
    image: '/images/products/golden-elephant-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Ornate golden elephant pair with embossed traditional patterns and red-and-green highlights.',
    fullDescription:
      'An auspicious pair of Golden Elephant figurines moulded in Plaster of Paris (POP) with rich metallic gold finish and festive crimson and emerald detailing.',
  },
  {
    id: 'silver-rabbit-pair',
    name: 'Silver Rabbit Pair',
    category: 'Animal Figurines',
    image: '/images/products/silver-rabbit-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Lustrous silver rabbit pair accented with playful pink, blue, and green details.',
    fullDescription:
      'Cute Silver Rabbit Pair crafted in Plaster of Paris (POP) with a pearl-silver finish and colourful ear accents, ideal for showcases and kids’ rooms.',
  },
  {
    id: 'pink-rabbit-pair',
    name: 'Pink Rabbit Pair',
    category: 'Animal Figurines',
    image: '/images/products/pink-rabbit-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Charming pastel-pink rabbit pair with glossy magenta ears and bright eye detailing.',
    fullDescription:
      'A sweet Pink Rabbit Pair sculpted in Plaster of Paris (POP) with a soft pearl-pink sheen, bringing warmth and colour to shelves and consoles.',
  },
  {
    id: 'peach-rabbit-pair',
    name: 'Peach Rabbit Pair',
    category: 'Animal Figurines',
    image: '/images/products/peach-rabbit-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Warm peach-toned rabbit pair with emerald-green ear accents and smooth glossy finish.',
    fullDescription:
      'Hand-finished Peach Rabbit Pair in Plaster of Paris (POP) featuring warm peach tones, green ear highlights, and expressive details.',
  },
  {
    id: 'silver-cow-figurine',
    name: 'Silver Cow Figurine',
    category: 'Animal Figurines',
    image: '/images/products/silver-cow-figurine.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Traditional silver-finish cow figurine standing on a lush green grass base with blue and pink accents.',
    fullDescription:
      'A classic Silver Cow POP figurine resting on a textured green base, accented with sky-blue and magenta highlights for home and pooja decor.',
  },
  {
    id: 'pink-bird-pair',
    name: 'Pink Bird Pair',
    category: 'Animal Figurines',
    image: '/images/products/pink-bird-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Delightful pink bird pair with vibrant orange, magenta, and green wing accents.',
    fullDescription:
      'A cheerful Pink Bird Pair crafted in Plaster of Paris (POP) with multi-toned wings, ideal for window sills, bookshelves, and gift sets.',
  },
  {
    id: 'peacock-pair',
    name: 'Peacock Pair',
    category: 'Animal Figurines',
    image: '/images/products/peacock-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Graceful silver-white peacock pair adorned with emerald, magenta, and gold plumage details.',
    fullDescription:
      'An elegant Peacock Pair sculpted in Plaster of Paris (POP) featuring colourful feathered tails in green, magenta, and gold over a pearl-silver body.',
  },
  {
    id: 'love-bird-pair',
    name: 'Love Bird Pair',
    category: 'Animal Figurines',
    image: '/images/products/love-bird-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Pearl-silver love bird pair with sky-blue and magenta plumage perched on a green base.',
    fullDescription:
      'A lovely pair of POP love birds finished in shimmering silver, turquoise, and magenta tones—perfect for tabletops, anniversaries, and gifting.',
  },
  {
    id: 'silver-blue-fish-pair',
    name: 'Silver & Blue Fish Pair',
    category: 'Animal Figurines',
    image: '/images/products/silver-blue-fish-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Textured silver and metallic-blue fish pair with magenta fin highlights.',
    fullDescription:
      'A distinctive Silver & Blue Fish Pair moulded in Plaster of Paris (POP) with detailed scales and vibrant blue-and-magenta colouration.',
  },
  {
    id: 'colourful-rooster-pair',
    name: 'Colourful Rooster Pair',
    category: 'Animal Figurines',
    image: '/images/products/colourful-rooster-pair.jpeg',
    height: '14 cm',
    width: '13 cm',
    material: 'Plaster of Paris (POP)',
    shortDescription:
      'Vibrant rooster pair finished in shimmering blue, pink, gold, and emerald tones.',
    fullDescription:
      'An eye-catching Colourful Rooster Pair crafted in Plaster of Paris (POP) with bright multi-colour plumage and glossy green bases.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'unique-designs',
    title: 'Unique Designs',
    description:
      'Distinctive silhouettes and colour palettes thoughtfully developed to stand out in any home interior.',
    iconName: 'sparkles',
  },
  {
    id: 'beautiful-collections',
    title: 'Beautiful Collections',
    description:
      'A curated variety of traditional dolls, animal figurines, teddy bears, and decorative showpieces.',
    iconName: 'layers',
  },
  {
    id: 'creative-craftsmanship',
    title: 'Creative Craftsmanship',
    description:
      'Every piece is moulded and finished with care, highlighting clean details and balanced proportions.',
    iconName: 'palette',
  },
  {
    id: 'multiple-categories',
    title: 'Multiple Product Categories',
    description:
      'Explore across six dedicated collections suited for everyday decor, festive displays, and gifting.',
    iconName: 'grid',
  },
  {
    id: 'direct-communication',
    title: 'Direct Customer Communication',
    description:
      'Connect directly with our Vijayawada showroom on WhatsApp for sizes, availability, and enquiries.',
    iconName: 'whatsapp',
  },
];

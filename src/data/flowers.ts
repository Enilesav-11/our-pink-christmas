export interface FlowerItem {
  id: string;
  name: string;
  latinName: string;
  seasonTag: string;
  meaning: string;
  image: string;
  accentColor: string;
  noteTitle: string;
  noteBody: string;
}

export const FLOWERS: FlowerItem[] = [
  {
    id: 'poinsettia',
    name: 'Blush Christmas Poinsettia',
    latinName: 'Euphorbia pulcherrima',
    seasonTag: 'Star of Christmas Eve',
    meaning: 'Holiday Joy & Warmth',
    image: '/flowers/poinsettia.webp',
    accentColor: '#DF6996',
    noteTitle: 'For the glow you bring to December',
    noteBody:
      'Every Christmas Eve feels softer, brighter, and more like home simply because I get to end the year beside you.',
  },
  {
    id: 'peony',
    name: 'Sarah Bernhardt Peony',
    latinName: 'Paeonia lactiflora',
    seasonTag: 'Bloom of Devotion',
    meaning: 'Deep Romance & Prosperity',
    image: '/flowers/peony.webp',
    accentColor: '#D8779D',
    noteTitle: 'For the gentle love we have grown',
    noteBody:
      'Thank you for loving me with patience and tenderness—for every soft laugh, every tight hug, and every year we have cherished together.',
  },
  {
    id: 'garden-rose',
    name: 'Heirloom Pink Garden Roses',
    latinName: 'Rosa × centifolia',
    seasonTag: 'Everlasting Gratitude',
    meaning: 'Appreciation & Grace',
    image: '/flowers/garden-rose.webp',
    accentColor: '#C95A85',
    noteTitle: 'For staying through every season',
    noteBody:
      'You have stayed through the easy, sun-drenched afternoons and the quiet, heavy days alike. I never take a single moment with you for granted.',
  },
  {
    id: 'camellia',
    name: 'Pink Winter Camellia',
    latinName: 'Camellia japonica',
    seasonTag: 'Winter’s Faithful Bloom',
    meaning: 'Longing & Admiration',
    image: '/flowers/camellia.webp',
    accentColor: '#B84B78',
    noteTitle: 'For how effortlessly you inspire me',
    noteBody:
      'Like a camellia blooming right through winter, your kindness and warmth brighten even the coldest, busiest weeks of the year.',
  },
  {
    id: 'amaryllis',
    name: 'Rose Holiday Amaryllis',
    latinName: 'Hippeastrum striatum',
    seasonTag: 'Festive Radiance',
    meaning: 'Radiant Beauty & Pride',
    image: '/flowers/amaryllis.webp',
    accentColor: '#D66489',
    noteTitle: 'For every proud milestone together',
    noteBody:
      'Watching you grow, dream, and shine over the years has been one of my greatest privileges. I will always be your loudest cheerleader.',
  },
  {
    id: 'christmas-rose',
    name: 'Ranunculus & Christmas Rose',
    latinName: 'Ranunculus & Helleborus niger',
    seasonTag: 'Tied with Pink Silk',
    meaning: 'Enchantment & Endless Hope',
    image: '/flowers/christmas-rose.webp',
    accentColor: '#CE6A92',
    noteTitle: 'For all the Christmases ahead of us',
    noteBody:
      'Here is to every Christmas Eve still waiting in our future—more photos, more late-night laughs, and a lifetime of choosing each other.',
  },
];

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
    seasonTag: 'First Official Christmas',
    meaning: 'Holiday Joy & Warmth',
    image: '/flowers/poinsettia.webp',
    accentColor: '#DF6996',
    noteTitle: 'My Christmas gift sent across the miles',
    noteBody:
      'Even though we are far apart this Christmas Eve, you are the brightest part of my December and the only gift my heart ever wanted.',
  },
  {
    id: 'peony',
    name: 'Sarah Bernhardt Peony',
    latinName: 'Paeonia lactiflora',
    seasonTag: 'Our Whole Year',
    meaning: 'Deep Romance & Devotion',
    image: '/flowers/peony.webp',
    accentColor: '#D8779D',
    noteTitle: 'One year together, and I still want you',
    noteBody:
      'A full year of loving you hasn’t faded a single spark—every laugh, every quiet talk, and every memory only makes me want you even more.',
  },
  {
    id: 'garden-rose',
    name: 'Heirloom Pink Garden Roses',
    latinName: 'Rosa × centifolia',
    seasonTag: 'November 17 Keepsake',
    meaning: 'Official & Wholehearted',
    image: '/flowers/garden-rose.webp',
    accentColor: '#C95A85',
    noteTitle: 'For November 17, when you became officially mine',
    noteBody:
      'Just last month on November 17 we officially became a couple, and I still smile every time I think about how lucky I am to call you mine.',
  },
  {
    id: 'camellia',
    name: 'Pink Winter Camellia',
    latinName: 'Camellia japonica',
    seasonTag: 'Across the Distance',
    meaning: 'Longing & Missing You',
    image: '/flowers/camellia.webp',
    accentColor: '#B84B78',
    noteTitle: 'For how deeply I miss you right now',
    noteBody:
      'Every mile between us only reminds me how much space you hold in my heart. I miss your voice, your warmth, and holding you close.',
  },
  {
    id: 'amaryllis',
    name: 'Rose Holiday Amaryllis',
    latinName: 'Hippeastrum striatum',
    seasonTag: 'Festive Radiance',
    meaning: 'Admiration & Pride',
    image: '/flowers/amaryllis.webp',
    accentColor: '#D66489',
    noteTitle: 'Because you are worth every wait',
    noteBody:
      'No distance can dim how proud I am to love you. Until we are in the same room again, I am saving every hug and every kiss for you.',
  },
  {
    id: 'christmas-rose',
    name: 'Ranunculus & Christmas Rose',
    latinName: 'Ranunculus & Helleborus niger',
    seasonTag: 'Tied with Pink Silk',
    meaning: 'Endless Hope & Forever',
    image: '/flowers/christmas-rose.webp',
    accentColor: '#CE6A92',
    noteTitle: 'For our next hug and every Christmas ahead',
    noteBody:
      'This Christmas may have miles between us, but we have so many more Novembers and Decembers ahead—and I want every single one with you.',
  },
];

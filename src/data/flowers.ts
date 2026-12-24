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
    seasonTag: 'Last December · Church Event',
    meaning: 'Love at First Sight',
    image: '/flowers/poinsettia.webp',
    accentColor: '#DF6996',
    noteTitle: 'For the moment I was entranced by you',
    noteBody:
      'When I first saw you last December at that church event, you were the most beautiful girl I had ever seen—and you still take my breath away.',
  },
  {
    id: 'peony',
    name: 'Sarah Bernhardt Peony',
    latinName: 'Paeonia lactiflora',
    seasonTag: 'Chats, Calls & Late Nights',
    meaning: 'Falling Even Harder',
    image: '/flowers/peony.webp',
    accentColor: '#D8779D',
    noteTitle: 'For every chat, call & late-night walk',
    noteBody:
      'Surprisingly you talked to me—and every call, every meetup, and every late-night walk together made me fall even harder for you.',
  },
  {
    id: 'garden-rose',
    name: 'Heirloom Pink Garden Roses',
    latinName: 'Rosa × centifolia',
    seasonTag: 'Always Coming Back',
    meaning: 'Unwavering Devotion',
    image: '/flowers/garden-rose.webp',
    accentColor: '#C95A85',
    noteTitle: 'Through every disagreement, still choosing you',
    noteBody:
      'Times were never always easy—we fought and disagreed—yet my heart always wanted to come right back to you, every single time.',
  },
  {
    id: 'camellia',
    name: 'Pink Winter Camellia',
    latinName: 'Camellia japonica',
    seasonTag: 'November 17 · You Said Yes',
    meaning: 'Officially Ours',
    image: '/flowers/camellia.webp',
    accentColor: '#B84B78',
    noteTitle: 'For the day I asked & you said yes',
    noteBody:
      'On November 17 I finally gathered the courage to ask you out, and hearing you say yes turned our whole year into my favorite story.',
  },
  {
    id: 'amaryllis',
    name: 'Rose Holiday Amaryllis',
    latinName: 'Hippeastrum striatum',
    seasonTag: 'Across the Distance',
    meaning: 'Missing You Deeply',
    image: '/flowers/amaryllis.webp',
    accentColor: '#D66489',
    noteTitle: 'Because we are far apart right now',
    noteBody:
      'I really miss your voice, your smile, and walking beside you at night. No distance can ever change how much I still want you.',
  },
  {
    id: 'christmas-rose',
    name: 'Ranunculus & Christmas Rose',
    latinName: 'Ranunculus & Helleborus niger',
    seasonTag: 'My Christmas Gift',
    meaning: 'Forever & Always',
    image: '/flowers/christmas-rose.webp',
    accentColor: '#CE6A92',
    noteTitle: 'For our first official Christmas & many more',
    noteBody:
      'Merry Christmas Eve & Merry Christmas, my love. Here is to closing the miles, holding you tight again, and every December still ahead of us.',
  },
];

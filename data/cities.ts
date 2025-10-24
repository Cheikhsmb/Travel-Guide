export type City = {
  id: string;
  name: string;
  country: string;
  description: string;
  longDescription?: string;
  attractions: string[];
  imageUrl?: string;
};

export const CITIES: City[] = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    description: 'The City of Light, famous for its art, culture, and cuisine.',
    longDescription: 'Paris, the capital of France, is one of the most iconic cities in the world. Known for its romantic atmosphere, world-class museums, historic architecture, and exquisite cuisine. The city attracts millions of visitors each year with its unique blend of history and modernity.',
    attractions: [
      'Eiffel Tower',
      'Louvre Museum',
      'Notre-Dame Cathedral',
      'Champs-Élysées',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    description: 'A bustling metropolis blending ultramodern and traditional.',
    longDescription: 'Tokyo, Japan\'s busy capital, mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples. The city\'s food scene, pop culture, and efficient public transportation system make it a fascinating destination for travelers.',
    attractions: [
      'Shibuya Crossing',
      'Senso-ji Temple',
      'Tokyo Skytree',
      'Tsukiji Fish Market',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
  },
  {
    id: 'newyork',
    name: 'New York City',
    country: 'United States',
    description: 'The city that never sleeps, a global center of culture and commerce.',
    longDescription: 'New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, a densely populated borough that\'s among the world\'s major commercial, financial and cultural centers.',
    attractions: [
      'Times Square',
      'Central Park',
      'Statue of Liberty',
      'Empire State Building',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    description: 'A city of superlatives, known for luxury shopping and architecture.',
    longDescription: 'Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture, and a lively nightlife scene. Home to many world records, including the world\'s tallest building, Dubai pushes the boundaries of innovation.',
    attractions: [
      'Burj Khalifa',
      'Dubai Mall',
      'Palm Jumeirah',
      'Dubai Marina',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    description: 'The Eternal City, rich in history and architectural splendor.',
    longDescription: 'Rome, Italy\'s capital, is a sprawling, cosmopolitan city with nearly 3,000 years of globally influential art, architecture, and culture on display. Ancient ruins such as the Forum and the Colosseum evoke the power of the former Roman Empire.',
    attractions: [
      'Colosseum',
      'Vatican Museums',
      'Trevi Fountain',
      'Roman Forum',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5',
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    description: 'A vibrant harbor city known for its iconic opera house.',
    longDescription: 'Sydney, capital of New South Wales and one of Australia\'s largest cities, is best known for its harbourfront Sydney Opera House, with a distinctive sail-like design. Massive Darling Harbour and the smaller Circular Quay port are hubs of waterside life.',
    attractions: [
      'Sydney Opera House',
      'Harbour Bridge',
      'Bondi Beach',
      'Royal Botanic Garden',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9',
  },
];
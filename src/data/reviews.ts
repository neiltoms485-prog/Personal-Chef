export type Review = {
  id: string;
  name: string;
  serviceType: 'Private Dinner' | 'Meal Prep' | 'Event';
  quote: string;
  featured?: boolean;
};

export const reviews: Review[] = [
  {
    id: 'featured-1',
    name: 'Client Name',
    serviceType: 'Private Dinner',
    quote:
      'Hunter made the entire night effortless. The food was incredible and the vibe was perfect.',
    featured: true,
  },
  {
    id: 'r-2',
    name: 'Client Name',
    serviceType: 'Event',
    quote: 'Professional, warm, and everything was handled smoothly.',
  },
  {
    id: 'r-3',
    name: 'Client Name',
    serviceType: 'Meal Prep',
    quote:
      'The meals were flavorful, consistent, and perfectly tailored to my needs.',
  },
];

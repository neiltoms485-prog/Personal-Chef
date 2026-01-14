export type MenuItem = {
  name: string;
  description?: string;
};

export type Menu = {
  id: string;
  title: string;
  season?: string;
  type: "Dinner" | "Brunch" | "Event" | "Meal Prep";
  current?: boolean;
  items: MenuItem[];
};

export const menus: Menu[] = [
  {
    id: "current-1",
    title: "Current Featured Menu",
    season: "Winter",
    type: "Dinner",
    current: true,
    items: [
      { name: "Course One", description: "Placeholder description" },
      { name: "Course Two", description: "Placeholder description" },
      { name: "Course Three", description: "Placeholder description" },
    ],
  },
  {
    id: "past-1",
    title: "Seasonal Tasting Menu",
    season: "Fall",
    type: "Dinner",
    items: [
      { name: "Dish One" },
      { name: "Dish Two" },
      { name: "Dish Three" },
    ],
  },
  {
    id: "past-2",
    title: "Brunch Spread",
    season: "Summer",
    type: "Brunch",
    items: [
      { name: "Item One" },
      { name: "Item Two" },
      { name: "Item Three" },
    ],
  },
];
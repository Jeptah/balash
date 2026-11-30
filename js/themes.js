// Item sets. Each theme has 8 categories of 8 items, so boards from 4x4 to 8x8 work.
// A board of size N uses the first N categories; each puzzle picks N of the 8 items per row.
// `icon` keys refer to js/icons.js.

const it = (icon, n) => ({ icon, n });

export const THEMES = {
  everyday: {
    id: 'everyday',
    name: 'Everyday',
    categories: [
      {
        name: 'People', hue: 25,
        items: [it('people/baby', 'Baby'), it('people/boy', 'Boy'), it('people/girl', 'Girl'), it('people/man', 'Man'),
                it('people/woman', 'Woman'), it('people/grandpa', 'Grandpa'), it('people/grandma', 'Grandma'), it('people/bearded', 'Bearded man')],
      },
      {
        name: 'Vehicles', hue: 210,
        items: [it('vehicles/car', 'Car'), it('vehicles/bus', 'Bus'), it('vehicles/bicycle', 'Bicycle'), it('vehicles/motorbike', 'Motorbike'),
                it('vehicles/truck', 'Truck'), it('vehicles/scooter', 'Scooter'), it('vehicles/tractor', 'Tractor'), it('vehicles/speedboat', 'Speedboat')],
      },
      {
        name: 'Jobs', hue: 280,
        items: [it('jobs/doctor', 'Doctor'), it('jobs/mechanic', 'Mechanic'), it('jobs/artist', 'Artist'), it('jobs/teacher', 'Teacher'),
                it('jobs/firefighter', 'Firefighter'), it('jobs/scientist', 'Scientist'), it('jobs/programmer', 'Programmer'), it('jobs/carpenter', 'Carpenter')],
      },
      {
        name: 'Homes', hue: 140,
        items: [it('homes/house', 'House'), it('homes/apartment', 'Apartment'), it('homes/castle', 'Castle'), it('homes/tent', 'Tent'),
                it('homes/hut', 'Hut'), it('homes/treehouse', 'Treehouse'), it('homes/cabin', 'Log cabin'), it('homes/igloo', 'Igloo')],
      },
      {
        name: 'Food', hue: 0,
        items: [it('food/pizza', 'Pizza'), it('food/burger', 'Burger'), it('food/sushi', 'Sushi'), it('food/salad', 'Salad'),
                it('food/icecream', 'Ice cream'), it('food/taco', 'Taco'), it('food/croissant', 'Croissant'), it('food/donut', 'Donut')],
      },
      {
        name: 'Pets', hue: 45,
        items: [it('pets/dog', 'Dog'), it('pets/cat', 'Cat'), it('pets/rabbit', 'Rabbit'), it('pets/hamster', 'Hamster'),
                it('pets/fish', 'Fish'), it('pets/bird', 'Bird'), it('pets/turtle', 'Turtle'), it('pets/pig', 'Pig')],
      },
      {
        name: 'Drinks', hue: 185,
        items: [it('drinks/coffee', 'Coffee'), it('drinks/tea', 'Tea'), it('drinks/milk', 'Milk'), it('drinks/juice', 'Juice'),
                it('drinks/beer', 'Beer'), it('drinks/wine', 'Wine'), it('drinks/soda', 'Soda'), it('drinks/bubbletea', 'Bubble tea')],
      },
      {
        name: 'Hobbies', hue: 320,
        items: [it('hobbies/soccer', 'Soccer'), it('hobbies/tennis', 'Tennis'), it('hobbies/chess', 'Chess'), it('hobbies/fishing', 'Fishing'),
                it('hobbies/photography', 'Photography'), it('hobbies/knitting', 'Knitting'), it('hobbies/gaming', 'Gaming'), it('hobbies/kite', 'Kite flying')],
      },
    ],
  },
};

export const DEFAULT_THEME = 'everyday';
export const POOL_SIZE = 8;

/**
 * Resolves what each (row, item) of a puzzle shows: view.items[r][i] = {icon, n, hue}.
 * puzzle.picks[r] lists which theme items row r uses (older saves have none: first N).
 */
export function resolveView(theme, puzzle) {
  const N = puzzle.size;
  const cats = theme.categories.slice(0, N);
  const items = cats.map((cat, r) => {
    const picks = puzzle.picks?.[r] ?? [...Array(N).keys()];
    return picks.map((j) => ({ ...cat.items[j], hue: cat.hue }));
  });
  return { theme, cats, items };
}

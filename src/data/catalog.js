import dishesCore from './dishesCore.json';
import dishesSecondary from './dishesStreetSweetsRegional.json';
import dishesExpanded from './dishesExpanded.json';
import regions from './regions.json';
import festivals from './festivals.json';
import ingredients from './ingredients.json';
import stories from './stories.json';
import quiz from './quiz.json';

export const allDishes = [...dishesCore, ...dishesSecondary, ...dishesExpanded];

export const categories = [
  {
    id: 'Traditional',
    title: 'Traditional Dishes',
    nepali: 'परम्परागत खाना',
    blurb: 'Everyday brass thalis, mountain buckwheat dhido, Sherpa stews, fermented broths, and festive rice breads.',
    image: '/images/dal-bhat-tarkari.webp',
    imageSmall: '/images/dal-bhat-tarkari-640.webp',
  },
  {
    id: 'Newari',
    title: 'Newari Cuisine',
    nepali: 'नेवारी परिकार',
    blurb: 'Kathmandu Valley ceremonial platters, flame-charred choila, lacy chatamari, and steamed yomari.',
    image: '/images/samay-baji.webp',
    imageSmall: '/images/samay-baji-640.webp',
  },
  {
    id: 'Street Food',
    title: 'Street Food',
    nepali: 'सडक परिकार',
    blurb: 'Steaming momo baskets, Boudha cold laphing, charcoal-grilled sekuwa skewers, tangy chatpate cones, and crisp samosas.',
    image: '/images/sekuwa-detail.webp',
    imageSmall: '/images/sekuwa-detail-640.webp',
  },
  {
    id: 'Sweets & Desserts',
    title: 'Sweets & Desserts',
    nepali: 'मिठाई र गुलियो',
    blurb: 'Golden sel roti, Chhath thekuwa, Lhosar khapse, molten chaku yomari, Bhaktapur juju dhau, and jerry swari.',
    image: '/images/yomari.webp',
    imageSmall: '/images/yomari-640.webp',
  },
  {
    id: 'Drinks & Beverages',
    title: 'Drinks & Beverages',
    nepali: 'पेय पदार्थ',
    blurb: 'Spiced Ilam masala chiya in clay cups, Indrachowk khuwa lassi, and warm eastern millet tongba.',
    image: '/images/chiya-detail.webp',
    imageSmall: '/images/chiya-detail-640.webp',
  },
];

export function getDishBySlug(slug) {
  return allDishes.find((d) => d.slug === slug) || null;
}

export function getDishesByCategory(categoryId) {
  if (!categoryId || categoryId === 'All') return allDishes;
  return allDishes.filter(
    (d) => d.category === categoryId || (Array.isArray(d.categories) && d.categories.includes(categoryId))
  );
}

export function getDishesByRegion(regionSlug) {
  if (!regionSlug || regionSlug === 'all') return allDishes;
  const region = regions.find((r) => r.slug === regionSlug);
  const featuredSet = new Set(region?.featuredDishes || []);
  return allDishes.filter((d) => d.regionSlug === regionSlug || featuredSet.has(d.slug));
}

export function getRelatedDishes(dish) {
  if (!dish || !dish.relatedSlugs) return [];
  return dish.relatedSlugs.map((slug) => getDishBySlug(slug)).filter(Boolean);
}

export { regions, festivals, ingredients, stories, quiz };

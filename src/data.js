// Mock data for the three screens. Images use Unsplash so they work without
// bundling local assets. Swap for local require()'d images when you're ready.

export const categories = [
  { id: 'soup', label: 'Soup', icon: 'bowl-food' },
  { id: 'pancake', label: 'Pancake', icon: 'cookie' },
  { id: 'steak', label: 'Steak', icon: 'drumstick-bite' },
  { id: 'ramen', label: 'Ramen', icon: 'utensils' },
  { id: 'cake', label: 'Cake', icon: 'birthday-cake' },
];

export const promos = [
  {
    id: 'p1',
    title: 'Cheese Burger',
    price: '$25.00',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
  },
  {
    id: 'p2',
    title: 'Hot Dog Sausage',
    price: '$25.00',
    image:
      'https://images.unsplash.com/photo-1612392062422-ef19b42f74df?w=400',
  },
];

export const foods = [
  {
    id: 'f1',
    title: 'Cheese Burger',
    subtitle: 'Spicy Burger',
    price: 25,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    description:
      'Interactively synergize revolutionary via sustainable communities. ' +
      'Energistically foster distinctive ideas vis-a-vis premier meta-services ' +
      'reconceptualize resource maximizing.',
  },
  {
    id: 'f2',
    title: 'Sandwich',
    subtitle: 'Spicy Burger',
    price: 25,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
    description:
      'A fresh take on the classic sandwich with crisp lettuce, tomato, and ' +
      'a signature sauce that ties it all together.',
  },
  {
    id: 'f3',
    title: 'Chocolate Cake',
    subtitle: 'Spicy Burger',
    price: 25,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
    description:
      'Rich chocolate layers topped with fresh berries and a light cream ' +
      'frosting. Perfect for any celebration.',
  },
  {
    id: 'f4',
    title: 'Cheese Burger',
    subtitle: 'Spicy Burger',
    price: 25,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
    description:
      'Double cheese, grilled to perfection, served on a toasted brioche bun.',
  },
  {
    id: 'f5',
    title: 'Bacon Burger',
    subtitle: 'Spicy Burger',
    price: 25,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=600',
    description: 'Smoky bacon, melted cheese, and a juicy beef patty.',
  },
  {
    id: 'f6',
    title: 'Veggie Burger',
    subtitle: 'Spicy Burger',
    price: 25,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600',
    description: 'Plant-based patty with fresh greens and garlic aioli.',
  },
];

export const cartItems = [
  {
    id: 'c1',
    title: 'Cheese Burger',
    subtitle: 'Spicy Burger',
    rating: 4.5,
    qty: 1,
    price: 32.42,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
  },
  {
    id: 'c2',
    title: 'Hot Dog',
    subtitle: 'Spicy Burger',
    rating: 4.5,
    qty: 1,
    price: 32.42,
    image:
      'https://images.unsplash.com/photo-1612392062422-ef19b42f74df?w=400',
  },
  {
    id: 'c3',
    title: 'Sandwich',
    subtitle: 'Spicy Burger',
    rating: 4.5,
    qty: 1,
    price: 32.42,
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400',
  },
  {
    id: 'c4',
    title: 'French Fries',
    subtitle: 'Spicy Burger',
    rating: 4.5,
    qty: 1,
    price: 32.43,
    image:
      'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400',
  },
];

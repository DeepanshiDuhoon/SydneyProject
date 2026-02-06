const products = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1,
  title: `Event Admin Dashboard ${i + 1}`,
  price: i % 4 === 0 ? 0 : 24 + (i % 10),
  rating: (i % 5) + 1,
  sales: i * 3,                 // 🔥 sales count
  dateAdded: new Date(2024, i % 12, i + 1), // 🔥 date
  image: `https://picsum.photos/seed/event${i}/600/350`
}));

export default products;
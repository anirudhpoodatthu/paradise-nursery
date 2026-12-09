import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../features/CartSlice.jsx";
import Navbar from "./Navbar.jsx";

const categories = [
  {
    name: "Air-purifying favorites",
    plants: [
      { id: 1, name: "Snake Plant", price: 25, image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=800&q=80", description: "Architectural upright leaves and wonderfully easy care." },
      { id: 2, name: "Peace Lily", price: 30, image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=800&q=80", description: "Elegant deep-green foliage with graceful white blooms." },
      { id: 3, name: "Areca Palm", price: 35, image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=800&q=80", description: "A soft, tropical silhouette for a bright corner." },
      { id: 4, name: "Spider Plant", price: 18, image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=800&q=80", description: "Cheerful arching leaves that are easy to love." },
      { id: 5, name: "Rubber Plant", price: 28, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80", description: "Glossy, bold leaves make a lovely statement." },
      { id: 6, name: "Boston Fern", price: 22, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=80", description: "Lush, feathery fronds bring a forest feel indoors." }
    ]
  },
  {
    name: "Decorative foliage",
    plants: [
      { id: 7, name: "Monstera Deliciosa", price: 40, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80", description: "Iconic split leaves with a bold tropical presence." },
      { id: 8, name: "Calathea", price: 32, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80", description: "Decorative patterned foliage full of personality." },
      { id: 9, name: "Philodendron", price: 26, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=800&q=80", description: "A versatile leafy companion for your home." },
      { id: 10, name: "ZZ Plant", price: 24, image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80", description: "A resilient beauty that asks for very little." },
      { id: 11, name: "Golden Pothos", price: 16, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=80", description: "Trailing heart-shaped leaves for shelves and baskets." },
      { id: 12, name: "Chinese Evergreen", price: 29, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80", description: "A rewarding foliage plant with beautifully patterned leaves." }
    ]
  },
  {
    name: "Succulents & cacti",
    plants: [
      { id: 13, name: "Aloe Vera", price: 15, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=800&q=80", description: "Sculptural, fleshy leaves and an easygoing nature." },
      { id: 14, name: "Jade Plant", price: 20, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80", description: "A compact succulent with rounded, glossy leaves." },
      { id: 15, name: "Echeveria", price: 14, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80", description: "A tidy rosette that adds charm to small spaces." },
      { id: 16, name: "Golden Barrel Cactus", price: 19, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80", description: "A striking sun-loving shape with golden spines." },
      { id: 17, name: "Haworthia", price: 17, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80", description: "A petite, striped succulent for desks and windowsills." },
      { id: 18, name: "String of Pearls", price: 23, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=80", description: "A playful trailing plant with bead-like leaves." }
    ]
  }
];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  return (
    <>
      <Navbar />
      <main className="shop-page">
        <header className="product-header">
          <p class="eyebrow">Find your kind of green</p>
          <h1>Plants for every space</h1>
          <p>Meet the leafy companions that make a house feel like home.</p>
        </header>
        {categories.map((category) => (
          <section className="plant-category" key={category.name}>
            <div className="category-heading"><h2>{category.name}</h2><span>{category.plants.length} plants</span></div>
            <div className="plant-grid">
              {category.plants.map((plant) => {
                const added = cartItems.some((item) => item.id === plant.id);
                return (
                  <article className="plant-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} className="plant-image" loading="lazy" />
                    <div className="plant-details">
                      <div className="plant-title-row"><h3>{plant.name}</h3><span className="plant-price">${plant.price.toFixed(2)}</span></div>
                      <p>{plant.description}</p>
                      <button className="add-to-cart-btn" type="button" disabled={added} onClick={() => dispatch(addItem(plant))}>
                        {added ? "Added to Cart ✓" : "Add to Cart"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} Paradise Nursery · Grow a little joy.</footer>
    </>
  );
}


import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../features/CartSlice";

const plantCategories = [
  {
    name: "Air Purifying Plants",
    plants: [
      { id: 1, name: "Snake Plant", price: 25, image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee", description: "A low-maintenance plant known for improving indoor air quality." },
      { id: 2, name: "Peace Lily", price: 30, image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee", description: "An elegant flowering plant with beautiful white blooms." },
      { id: 3, name: "Areca Palm", price: 35, image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78", description: "A tropical palm that adds freshness to indoor spaces." },
      { id: 4, name: "Spider Plant", price: 18, image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333", description: "An easy-growing plant with attractive arching leaves." },
      { id: 5, name: "Rubber Plant", price: 28, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", description: "A decorative plant with glossy green leaves." },
      { id: 6, name: "Boston Fern", price: 22, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", description: "A lush fern that brings a refreshing natural look." }
    ]
  },
  {
    name: "Decorative Foliage Plants",
    plants: [
      { id: 7, name: "Monstera Deliciosa", price: 40, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b", description: "A popular tropical plant with distinctive split leaves." },
      { id: 8, name: "Calathea", price: 32, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411", description: "A striking foliage plant with patterned leaves." },
      { id: 9, name: "Philodendron", price: 26, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09", description: "A versatile indoor plant with attractive green foliage." },
      { id: 10, name: "ZZ Plant", price: 24, image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85", description: "A hardy plant that thrives with minimal care." },
      { id: 11, name: "Pothos", price: 16, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", description: "A trailing plant suitable for shelves and hanging baskets." },
      { id: 12, name: "Chinese Evergreen", price: 29, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", description: "A beautiful foliage plant with colorful leaf patterns." }
    ]
  },
  {
    name: "Succulents and Cacti",
    plants: [
      { id: 13, name: "Aloe Vera", price: 15, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09", description: "A popular succulent with thick, fleshy leaves." },
      { id: 14, name: "Jade Plant", price: 20, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a", description: "A compact succulent with rounded green leaves." },
      { id: 15, name: "Echeveria", price: 14, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411", description: "A rosette-shaped succulent perfect for small spaces." },
      { id: 16, name: "Golden Barrel Cactus", price: 19, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a", description: "A distinctive round cactus with golden spines." },
      { id: 17, name: "Haworthia", price: 17, image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", description: "A small succulent with attractive striped leaves." },
      { id: 18, name: "String of Pearls", price: 23, image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", description: "A trailing succulent with bead-like leaves." }
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isInCart = (plantId) =>
    cartItems.some((item) => item.id === plantId);

  return (
    <div className="product-page">
      <nav className="navbar">
        <a href="/" className="nav-brand">
          Paradise Nursery
        </a>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <a href="/cart" className="cart-link">
            🛒 Cart ({cartCount})
          </a>
        </div>
      </nav>

      <header className="product-header">
        <h1>Our Houseplant Collection</h1>
        <p>
          Bring nature home with our beautiful collection
          of carefully selected houseplants.
        </p>
      </header>

      <main className="plant-categories">
        {plantCategories.map((category) => (
          <section
            className="plant-category"
            key={category.name}
          >
            <h2>{category.name}</h2>

            <div className="plant-grid">
              {category.plants.map((plant) => (
                <article
                  className="plant-card"
                  key={plant.id}
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-image"
                  />

                  <div className="plant-details">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p className="plant-price">
                      ${plant.price.toFixed(2)}
                    </p>

                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.id)}
                    >
                      {isInCart(plant.id)
                        ? "Added to Cart"
                        : "Add to Cart"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;

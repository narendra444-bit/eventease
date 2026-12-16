
import { useState } from 'react'
import './App.css'
import heroImg from './assets/images/hero-event.png'

const categories = [
  { name: 'Tents & Canopies', icon: '⛺' },
  { name: 'Chairs & Seating', icon: '🪑' },
  { name: 'Tables', icon: '▤' },
  { name: 'Stages & Decor', icon: '💐' },
  { name: 'Sound Systems', icon: '🔊' },
  { name: 'Lighting', icon: '💡' },
  { name: 'Decorations', icon: '🌸' },
  { name: 'Kitchen Equipment', icon: '🍽️' },
]

const products = [
  { id: 1, name: '10×10 ft Event Tent', category: 'Tents & Canopies', icon: '⛺', price: 1000, rating: 4.8, reviews: 124, vendor: 'Demo Rentals' },
  { id: 2, name: 'Plastic Chairs (Set of 50)', category: 'Chairs & Seating', icon: '🪑', price: 750, rating: 4.7, reviews: 89, vendor: 'Demo Rentals' },
  { id: 3, name: 'Round Table (6 Seater)', category: 'Tables', icon: '▤', price: 600, rating: 4.6, reviews: 72, vendor: 'Event Supplies' },
  { id: 4, name: 'Wedding Stage Setup', category: 'Stages & Decor', icon: '💐', price: 5000, rating: 4.9, reviews: 201, vendor: 'Celebration Decor' },
  { id: 5, name: 'Professional Speakers', category: 'Sound Systems', icon: '🔊', price: 1500, rating: 4.7, reviews: 63, vendor: 'Sound House' },
  { id: 6, name: 'LED Par Lights (Set of 4)', category: 'Lighting', icon: '💡', price: 900, rating: 4.5, reviews: 48, vendor: 'Sound House' },
  { id: 7, name: 'Floral Decoration Set', category: 'Decorations', icon: '🌸', price: 2000, rating: 4.8, reviews: 91, vendor: 'Celebration Decor' },
  { id: 8, name: 'Food Serving Set', category: 'Kitchen Equipment', icon: '🍽️', price: 1200, rating: 4.6, reviews: 54, vendor: 'Event Supplies' },
]

function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  function handleSearch(event) {
    event.preventDefault()
    document.getElementById('rentals')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <header className="navbar">
        <a href="/" className="logo">EventEase<span>.</span></a>

        <nav>
          <a href="#categories">Categories</a>
          <a href="#how-it-works">How it works</a>
          <a href="#vendors">For Vendors</a>
        </nav>

        <div className="nav-actions">
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">EVENT PLANNING, SIMPLIFIED</span>

            <h1>
              Everything your event needs.
              <span> Delivered to your door.</span>
            </h1>

            <p>
              Rent chairs, tents, tables and more from trusted local vendors.
              Book easily and focus on celebrating.
            </p>

            <form className="search-box" onSubmit={handleSearch}>
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setActiveCategory('All')
                }}
                placeholder="Search tents, chairs, tables..."
                aria-label="Search rental products"
              />
              <button type="submit">Explore Rentals</button>
            </form>

            <div className="trust-text">
              Simple booking · Trusted vendors · Convenient delivery
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={heroImg}
              alt="Outdoor event setup with a decorated tent"
            />
          </div>
        </section>

        <section className="categories" id="categories">
          <div className="section-heading">
            <span className="eyebrow">BROWSE RENTALS</span>
            <h2>Shop by Category</h2>
            <p>Find the right equipment for every occasion.</p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button
                className={`category-card ${
                  activeCategory === category.name ? 'active' : ''
                }`}
                key={category.name}
                onClick={() => {
                  setActiveCategory(category.name)
                  setSearch('')
                  document.getElementById('rentals')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-link">Explore rentals →</span>
              </button>
            ))}
          </div>
        </section>

        <section className="rentals-section" id="rentals">
          <div className="rentals-heading">
            <div>
              <span className="eyebrow">FIND YOUR EQUIPMENT</span>
              <h2>
                {activeCategory === 'All' ? 'Popular Rentals' : activeCategory}
              </h2>
              <p>Equipment for your next celebration.</p>
            </div>

            <button
              className="clear-filter"
              onClick={() => {
                setActiveCategory('All')
                setSearch('')
              }}
            >
              View All →
            </button>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <span className="product-visual">{product.icon}</span>
                    <span className="demo-tag">Sample listing</span>
                  </div>

                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p className="product-rating">
                      <span>★</span> {product.rating} ({product.reviews} reviews)
                    </p>
                    <p className="product-vendor">{product.vendor}</p>
                    <div className="product-price">
                      <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                      <span>/ day</span>
                    </div>
                    <button className="details-btn">View Details</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No matching rentals found</h3>
              <p>Try another product name or browse all categories.</p>
              <button
                className="signup-btn"
                onClick={() => {
                  setSearch('')
                  setActiveCategory('All')
                }}
              >
                Show all rentals
              </button>
            </div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>Three steps. Less stress.</h2>

          <div className="steps">
            <div><span>01</span><h3>Choose</h3><p>Browse equipment and select what you need.</p></div>
            <div><span>02</span><h3>Book</h3><p>Choose your rental dates and delivery address.</p></div>
            <div><span>03</span><h3>Celebrate</h3><p>Get your supplies delivered and enjoy your event.</p></div>
          </div>
        </section>

        <section className="vendor-section" id="vendors">
          <h2>Own event equipment?</h2>
          <p>Reach more customers by listing your rental inventory on EventEase.</p>
          <button>Become a Vendor</button>
        </section>
      </main>

      <footer>
        <a href="/" className="logo">EventEase<span>.</span></a>
        <p>Making every event easier.</p>
      </footer>
    </div>
  )
}

export default App

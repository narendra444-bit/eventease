
import './App.css'

function App() {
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

            <div className="search-box">
              <input
                type="text"
                placeholder="What do you need for your event?"
              />
              <button>Explore Rentals</button>
            </div>

            <div className="trust-text">
              Simple booking · Trusted vendors · Convenient delivery
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-placeholder">
              <span>YOUR EVENT</span>
              <h2>Starts here.</h2>
              <p>Chairs · Tents · Tables · More</p>
            </div>
          </div>
        </section>

        <section className="categories" id="categories">
          <div className="section-heading">
            <span className="eyebrow">BROWSE RENTALS</span>
            <h2>Everything you need for a perfect event</h2>
            <p>Find the right equipment for every occasion.</p>
          </div>

          <div className="category-grid">
            {[
              'Chairs & Seating',
              'Tents & Canopies',
              'Tables',
              'Kitchen Equipment',
              'Fans & Cooling',
              'Lighting & Decor',
            ].map((category) => (
              <div className="category-card" key={category}>
                <div className="category-icon">✦</div>
                <h3>{category}</h3>
                <p>Explore rentals →</p>
              </div>
            ))}
          </div>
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

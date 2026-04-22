import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="home-shell">
      <section className="hero-panel mb-4 mb-md-5">
        <p className="kicker mb-2">NEW SEASON DROP</p>
        <h1 className="display-4 fw-bold text-uppercase mb-3">Sport Essentials, Curated Like Streetwear</h1>
        <p className="lead text-muted mb-4">
          Performance shoes, match-day jerseys, training balls, and gym equipment with a cleaner,
          retail-first look.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/products" className="btn btn-dark btn-lg px-4 rounded-0 text-uppercase">
            Shop All
          </Link>
          <Link
            to="/products?category=football"
            className="btn btn-outline-dark btn-lg px-4 rounded-0 text-uppercase"
          >
            Football Picks
          </Link>
        </div>
      </section>

      <section className="row g-3 category-tiles">
        <div className="col-md-4">
          <div className="tile tile-dark">
            <h4 className="text-uppercase">Football</h4>
            <p>Boots, balls, grip gear, and match-ready kits.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="tile tile-light">
            <h4 className="text-uppercase">Basketball</h4>
            <p>Court shoes, jerseys, and pro-style accessories.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="tile tile-mid">
            <h4 className="text-uppercase">Fitness</h4>
            <p>Strength tools and functional training equipment.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

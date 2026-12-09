import { Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import AboutUs from "./components/AboutUs.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="landing-page">
          <div className="hero-content">
            <p className="eyebrow">Make room for something wonderful</p>
            <h1>Paradise Nursery</h1>
            <p>Beautiful houseplants for calmer, greener, happier spaces.</p>
            <Link to="/plants" className="button button-light">Get Started <span aria-hidden="true">→</span></Link>
          </div>
          <a className="hero-scroll" href="#about">Discover our story ↓</a>
        </section>
        <AboutUs />
        <section className="home-cta">
          <div><p className="eyebrow">Find your new favorite</p><h2>Your greener home starts here.</h2></div>
          <Link to="/plants" className="button">Explore plants <span aria-hidden="true">→</span></Link>
        </section>
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} Paradise Nursery · Grow a little joy.</footer>
    </>
  );
}

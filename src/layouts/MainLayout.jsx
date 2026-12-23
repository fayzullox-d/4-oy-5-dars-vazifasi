/** @format */

import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import brandLogo from "../assets/Link.png";

export default function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand-col">
            <Link to="/" className="brand-link" aria-label="Blogify Home">
              <img src={brandLogo} alt="Blogify" className="brand-logo" />
            </Link>
            <p className="footer__text">
              Discover amazing stories, share your ideas, and connect with
              creators.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Connect</h3>
            <p className="footer__text">hello@blogify.app</p>
            <p className="footer__text">Tashkent, Uzbekistan</p>
          </div>
        </div>

        <div className="container footer__bottom">
          <span>© 2026 Blogify. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

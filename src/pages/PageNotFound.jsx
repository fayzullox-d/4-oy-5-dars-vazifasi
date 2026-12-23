/** @format */

import { Link } from "react-router-dom";

export default function PageNotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <h1>404</h1>
        <p>Sahifa topilmadi.</p>
        <Link to="/" className="btn btn--primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

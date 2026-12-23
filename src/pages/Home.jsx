/** @format */

import { Link } from "react-router-dom";
import heroIllustration from "../assets/Hero illustration.png";
import { assetsIcons, featuresData, latestPostsData } from "../data/postsData";

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <h1 className="hero__title">
              Create, Read,
              <br />
              <span>Inspire.</span>
            </h1>
            <p className="hero__subtitle">
              Discover stories written by amazing people. Share your knowledge
              and inspire others with your unique perspective.
            </p>

            <div className="hero__actions">
              <Link to="/about" className="btn btn--primary">
                Explore Posts →
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Get Started
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <img
              src={heroIllustration}
              alt="Blogify creators illustration"
              className="hero__image"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Blogify */}
      <section className="section">
        <div className="container">
          <div className="section__header section__header--center">
            <h2 className="section__title">Why Choose Blogify?</h2>
            <p className="section__subtitle">
              Built with modern technologies and best practices to provide the
              best blogging experience.
            </p>
          </div>

          <div className="features-grid">
            {featuresData.map((item) => (
              <article key={item.id} className="feature-card">
                <div className="feature-card__icon-wrap">
                  <img
                    src={item.icon}
                    alt={`${item.title} icon`}
                    className="feature-card__icon"
                  />
                </div>
                <h3 className="feature-card__title">{item.title}</h3>
                <p className="feature-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="section section--muted">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <h2 className="section__title">Latest Posts</h2>
              <p className="section__subtitle">
                Check out our most recent articles
              </p>
            </div>
            <Link to="/about" className="view-all-link">
              View All →
            </Link>
          </div>

          <div className="posts-grid">
            {latestPostsData.map((post) => (
              <article key={post.id} className="post-card">
                <div className="post-card__media">
                  <img src={post.image} alt={post.title} loading="lazy" />
                  <span className={`post-tag post-tag--${post.tagTone}`}>
                    {post.tag}
                  </span>
                </div>

                <div className="post-card__body">
                  <div className="post-card__meta">
                    <img
                      src={assetsIcons.calendarIcon}
                      alt=""
                      className="post-card__date-icon"
                      aria-hidden="true"
                    />
                    <time className="post-card__date">{post.date}</time>
                  </div>
                  <h3 className="post-card__title">{post.title}</h3>
                  <p className="post-card__excerpt">{post.excerpt}</p>
                  <Link to="/about" className="post-card__cta">
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

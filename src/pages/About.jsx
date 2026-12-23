/** @format */

import { Link } from "react-router-dom";
import { assetsIcons, latestPostsData } from "../data/postsData";

export default function About() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__header">
          <h1 className="section__title">About Blogify & All Posts</h1>
          <p className="section__subtitle">
            Blogify is a clean, fast publishing platform built for writers,
            designers, and engineers.
          </p>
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
                <h2 className="post-card__title">{post.title}</h2>
                <p className="post-card__excerpt">{post.excerpt}</p>
                <Link to="/contact" className="post-card__cta">
                  Discuss article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

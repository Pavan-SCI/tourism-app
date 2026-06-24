import React from 'react';
import { Clock, ArrowRight, Tag } from 'lucide-react';

const JOURNAL_ARTICLES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?q=80&w=800',
    category: 'Wildlife',
    title: 'A Photographer\'s Guide to Yala\'s Elusive Leopards',
    excerpt: 'Discover the best time of day, ideal game drives, and ethical wildlife photography tips for capturing Sri Lanka\'s majestic leopards in their natural habitat.',
    author: 'Damith Perera',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100',
    date: 'May 2025',
    readTime: '7 min read',
    featured: true
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800',
    category: 'Highland Journey',
    title: 'The Colombo to Ella Train: Everything You Need to Know',
    excerpt: 'Arguably the most scenic railway journey in Asia. We\'ve compiled the ultimate traveler\'s guide — best seats, timing, snacks, and photography spots along the route.',
    author: 'Sithara De Silva',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100',
    date: 'April 2025',
    readTime: '10 min read',
    featured: false
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1563185387-3211516e87f7?q=80&w=800',
    category: 'Culture',
    title: 'Inside Galle Fort: A Living Colonial Heritage Site',
    excerpt: 'Step through the arched gateway of Galle Fort and into a perfectly preserved Dutch colonial world — with contemporary boutique hotels, art galleries, and ocean views.',
    author: 'Kavinda Weerasinghe',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100',
    date: 'March 2025',
    readTime: '6 min read',
    featured: false
  }
];

function FeaturedArticle({ article }) {
  return (
    <div className="featured-article">
      <div
        className="featured-image"
        style={{ backgroundImage: `url(${article.image})` }}
      >
        <div className="featured-overlay" />
        <div className="featured-image-content">
          <span className="article-category">
            <Tag size={12} /> {article.category}
          </span>
          <h3 className="featured-title">{article.title}</h3>
          <div className="author-strip">
            <img src={article.authorImage} alt={article.author} className="author-avatar" />
            <div className="author-info">
              <span className="author-name">{article.author}</span>
              <span className="article-meta">{article.date} · {article.readTime}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="featured-body">
        <p className="featured-excerpt">{article.excerpt}</p>
        <a href="#journal" className="read-more-link">
          <span>Continue Reading</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}

function SmallArticle({ article }) {
  return (
    <div className="small-article-card glass-card">
      <div
        className="small-article-img"
        style={{ backgroundImage: `url(${article.image})` }}
      >
        <span className="article-category small-cat">
          <Tag size={11} /> {article.category}
        </span>
      </div>
      <div className="small-article-body">
        <h4 className="small-article-title">{article.title}</h4>
        <p className="small-article-excerpt">{article.excerpt}</p>
        <div className="small-article-footer">
          <div className="author-strip small-author-strip">
            <img src={article.authorImage} alt={article.author} className="author-avatar small-avatar" />
            <div className="author-info">
              <span className="author-name">{article.author}</span>
              <span className="article-meta">
                <Clock size={11} /> {article.readTime}
              </span>
            </div>
          </div>
          <a href="#journal" className="read-more-link small-read-more">
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function TravelJournal() {
  const featured = JOURNAL_ARTICLES.find((a) => a.featured);
  const others = JOURNAL_ARTICLES.filter((a) => !a.featured);

  return (
    <section className="journal-section" id="journal">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-label">Our Travel Journal</span>
          <h2 className="section-title-main">Stories from the Island</h2>
          <p className="section-desc-main">
            Immerse yourself in authentic travel narratives, expert photography tips, and local cultural insights from our team on the ground.
          </p>
        </div>

        <div className="journal-grid">
          {/* Featured Large Article */}
          {featured && <FeaturedArticle article={featured} />}

          {/* Side small articles */}
          <div className="side-articles">
            {others.map((article) => (
              <SmallArticle key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .journal-section {
          padding: 7rem 0;
          background-color: #f0f4f1;
        }

        .journal-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 2.5rem;
          align-items: start;
        }

        /* Featured Article */
        .featured-article {
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--bg-white);
          box-shadow: var(--card-shadow);
          transition: var(--transition-smooth);
        }

        .featured-article:hover {
          transform: translateY(-6px);
          box-shadow: var(--card-hover-shadow);
        }

        .featured-image {
          height: 380px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: flex-end;
          padding: 2rem;
        }

        .featured-overlay {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: linear-gradient(to top, rgba(10, 34, 27, 0.9) 0%, rgba(10, 34, 27, 0.1) 55%);
        }

        .featured-image-content {
          position: relative;
          z-index: 2;
          color: var(--bg-cream);
          width: 100%;
        }

        .article-category {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background-color: var(--secondary);
          color: var(--primary);
          padding: 0.3rem 0.85rem;
          border-radius: 50px;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.85rem;
        }

        .featured-title {
          font-size: 1.65rem;
          margin-bottom: 1rem;
          color: var(--bg-cream);
          line-height: 1.3;
        }

        .author-strip {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .author-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--secondary);
        }

        .author-name {
          font-size: 0.85rem;
          font-weight: 700;
          display: block;
        }

        .article-meta {
          font-size: 0.72rem;
          opacity: 0.7;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .featured-body {
          padding: 1.75rem 2rem;
        }

        .featured-excerpt {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.65;
          margin-bottom: 1.25rem;
        }

        .read-more-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--primary);
          border-bottom: 2px solid var(--secondary);
          padding-bottom: 2px;
          transition: var(--transition-fast);
        }

        .read-more-link:hover {
          color: var(--secondary);
        }

        /* Side articles */
        .side-articles {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .small-article-card {
          border-radius: 16px;
          overflow: hidden;
          background-color: var(--bg-white);
          display: grid;
          grid-template-columns: 160px 1fr;
          transition: var(--transition-smooth);
        }

        .small-article-card:hover {
          transform: translateX(4px);
          box-shadow: var(--card-hover-shadow);
        }

        .small-article-img {
          background-size: cover;
          background-position: center;
          position: relative;
          min-height: 160px;
        }

        .small-cat {
          position: absolute;
          bottom: 0.75rem;
          left: 0.75rem;
          font-size: 0.65rem;
          padding: 0.2rem 0.6rem;
        }

        .small-article-body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .small-article-title {
          font-size: 1rem;
          color: var(--primary);
          margin-bottom: 0.5rem;
          line-height: 1.35;
        }

        .small-article-excerpt {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.55;
          margin-bottom: 1rem;
          flex: 1;
        }

        .small-article-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
        }

        .small-author-strip {
          gap: 0.5rem;
        }

        .small-avatar {
          width: 28px;
          height: 28px;
        }

        .small-article-footer .author-name {
          font-size: 0.75rem;
        }

        .small-read-more {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background-color: var(--primary);
          color: var(--bg-cream);
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: none;
          flex-shrink: 0;
        }

        .small-read-more:hover {
          background-color: var(--secondary);
          color: var(--primary);
        }

        /* Responsive */
        @media (max-width: 992px) {
          .journal-grid {
            grid-template-columns: 1fr;
          }

          .featured-image {
            height: 280px;
          }

          .small-article-card {
            grid-template-columns: 130px 1fr;
          }
        }

        @media (max-width: 576px) {
          .small-article-card {
            grid-template-columns: 1fr;
          }

          .small-article-img {
            min-height: 160px;
          }
        }
      `}</style>
    </section>
  );
}

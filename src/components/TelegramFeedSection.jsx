import React, { useState } from 'react';
import {
  AK_TOUR_CONFIG,
  TELEGRAM_CATEGORIES,
  UI_TEXT,
  localizePost
} from '../data/akTourData';
import LogoLoaderCanvas from './LogoLoaderCanvas';
import ProgressiveImage from './ProgressiveImage';

function formatDisplayDate(isoStr) {
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch (_) {
    return '';
  }
}

function isSystemServiceMessage(post) {
  if (!post) return true;
  const t = `${post.title || ''} ${post.text || ''}`.trim().toLowerCase();
  return (
    t === 'channel created' ||
    t === 'channel photo updated' ||
    t.startsWith('channel name was changed') ||
    t.startsWith('channel photo ')
  );
}

function formatCustomerArticleBody(text = '') {
  return text
    .split('\n')
    .filter((line) => !/^(#[A-Za-z0-9_]+\s*)+$/.test(line.trim()))
    .join('\n')
    .trim();
}

export default function TelegramFeedSection({
  lang = 'my',
  posts,
  isTransitionLoading,
  onBackHome,
  onNavigateOffices
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPost, setExpandedPost] = useState(null);

  const t = UI_TEXT[lang] || UI_TEXT.my;
  const isEn = lang === 'en';

  const validPosts = posts
    .filter((post) => !isSystemServiceMessage(post))
    .map((post) => localizePost(post, lang));

  const filteredPosts = validPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      post.category === selectedCategory ||
      (selectedCategory === 'passport' && post.category === 'border');

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      (post.title && post.title.toLowerCase().includes(q)) ||
      (post.text && post.text.toLowerCase().includes(q)) ||
      (post.categoryLabel && post.categoryLabel.toLowerCase().includes(q));

    return matchesCategory && matchesQuery;
  });

  const featuredPost =
    selectedCategory === 'all' && !searchQuery.trim() && filteredPosts.length > 0
      ? filteredPosts[0]
      : null;

  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <section className="news-page-section" id="news">
      <div className="section-container">
        <div className="news-top-bar">
          <button type="button" onClick={onBackHome} className="news-back-btn">
            {t.newsBackBtn}
          </button>
        </div>

        <div className="tg-header-card">
          <div className="tg-header-left">
            <div className="badge-gold">{t.newsBadge}</div>
            <h1 className="section-title" style={{ marginBottom: '10px' }}>
              {t.newsTitlePrefix}
              <span>{t.newsTitleHighlight}</span>
            </h1>
            <p className="tg-header-desc">{t.newsDesc}</p>
          </div>
        </div>

        <div className="tg-controls-bar">
          <div className="tg-category-tabs">
            {TELEGRAM_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`tg-cat-tab ${selectedCategory === cat.id ? 'active' : ''}`}
              >
                {isEn ? cat.label_en : cat.label}
              </button>
            ))}
          </div>

          <div className="tg-search-box">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.newsSearchPlaceholder}
              aria-label={t.newsSearchPlaceholder}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="tg-clear-btn"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {isTransitionLoading ? (
          <div className="news-loading-stage">
            <LogoLoaderCanvas
              label={t.newsLoaderLabel}
              subLabel={t.newsLoaderSub}
            />

            <div className="fb-skeleton-grid" aria-hidden="true">
              {[0, 1, 2].map((item) => (
                <div className="fb-skeleton-card" key={item}>
                  <div className="fb-skeleton-thumb fb-shimmer-layer" />
                  <div className="fb-skeleton-line short fb-shimmer-layer" />
                  <div className="fb-skeleton-line title fb-shimmer-layer" />
                  <div className="fb-skeleton-line full fb-shimmer-layer" />
                  <div className="fb-skeleton-line medium fb-shimmer-layer" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="news-content-fade-in">
            {featuredPost && (
              <article className="tg-featured-card">
                <div
                  className="tg-featured-img-wrap"
                  onClick={() => setExpandedPost(featuredPost)}
                >
                  <ProgressiveImage
                    src={featuredPost.imageUrl}
                    videoUrl={featuredPost.videoUrl}
                    isVideo={featuredPost.mediaType === 'video'}
                    title={featuredPost.title}
                    categoryLabel={featuredPost.categoryLabel}
                    alt={featuredPost.title}
                    className="tg-featured-progressive"
                  />
                </div>

                <div className="tg-featured-content">
                  <div className="tg-post-meta-top">
                    <span className="tg-featured-inline-pill">{t.newsFeaturedBadge}</span>
                    <span className="tg-post-cat-badge">{featuredPost.categoryLabel}</span>
                    <span className="tg-post-date">
                      📅 {formatDisplayDate(featuredPost.date)}
                    </span>
                  </div>

                  <h2 className="tg-featured-title">{featuredPost.title}</h2>

                  <p className="tg-featured-text">
                    {(() => {
                      const cleanBody = formatCustomerArticleBody(featuredPost.text);
                      return cleanBody.length > 380
                        ? `${cleanBody.slice(0, 380)}...`
                        : cleanBody;
                    })()}
                  </p>

                  {featuredPost.highlights && featuredPost.highlights.length > 0 && (
                    <div className="tg-post-chips" style={{ marginBottom: '20px' }}>
                      {featuredPost.highlights.map((chip, idx) => (
                        <span className="highlight-chip" key={idx}>
                          {chip}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="tg-featured-actions">
                    <button
                      type="button"
                      onClick={() => setExpandedPost(featuredPost)}
                      className="btn-primary"
                    >
                      {featuredPost.mediaType === 'video'
                        ? t.newsWatchVideoDetail
                        : t.newsReadDetail}
                    </button>
                    <a
                      href={AK_TOUR_CONFIG.facebookMessengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      {t.newsInquireMessenger}
                    </a>
                  </div>
                </div>
              </article>
            )}

            {filteredPosts.length === 0 ? (
              <div className="tg-empty-state">
                <p>{t.newsEmptyText}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="btn-outline"
                >
                  {t.newsResetBtn}
                </button>
              </div>
            ) : (
              <div className="tg-posts-grid">
                {gridPosts.map((post, idx) => {
                  const cleanBody = formatCustomerArticleBody(post.text);
                  return (
                    <article
                      className="tg-post-card fb-card-appear"
                      style={{ animationDelay: `${Math.min(idx * 65, 360)}ms` }}
                      key={post.id}
                    >
                      <div
                        className="tg-post-image-wrap"
                        onClick={() => setExpandedPost(post)}
                      >
                        <ProgressiveImage
                          src={post.imageUrl}
                          videoUrl={post.videoUrl}
                          isVideo={post.mediaType === 'video'}
                          title={post.title}
                          categoryLabel={post.categoryLabel}
                          alt={post.title}
                          className="tg-card-progressive"
                        />
                      </div>

                      <div className="tg-post-body">
                        <div className="tg-post-meta-top">
                          <span className="tg-post-cat-badge">{post.categoryLabel}</span>
                          <span className="tg-post-date">
                            📅 {formatDisplayDate(post.date)}
                          </span>
                        </div>

                        <h3 className="tg-post-title">{post.title}</h3>

                        <p className="tg-post-excerpt">
                          {cleanBody.length > 200 ? `${cleanBody.slice(0, 200)}...` : cleanBody}
                        </p>

                        {post.highlights && post.highlights.length > 0 && (
                          <div className="tg-post-chips">
                            {post.highlights.map((chip, chipIdx) => (
                              <span className="highlight-chip" key={chipIdx}>
                                {chip}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="tg-post-footer">
                        <button
                          type="button"
                          onClick={() => setExpandedPost(post)}
                          className="tg-btn-read"
                        >
                          {post.mediaType === 'video'
                            ? t.newsWatchVideo
                            : t.newsReadMore}
                        </button>
                        <a
                          href={AK_TOUR_CONFIG.facebookMessengerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tg-btn-channel"
                        >
                          {t.newsInquire}
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {expandedPost && (
        <div
          className="tg-modal-backdrop"
          onClick={() => setExpandedPost(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="tg-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="tg-modal-header">
              <div>
                <span className="tg-post-cat-badge">{expandedPost.categoryLabel}</span>
                <small className="tg-modal-channel-id">
                  📅 {formatDisplayDate(expandedPost.date)}
                </small>
              </div>
              <button
                type="button"
                onClick={() => setExpandedPost(null)}
                className="tg-modal-close"
              >
                ✕
              </button>
            </div>

            <h3 className="tg-modal-title">{expandedPost.title}</h3>

            <div className="tg-modal-img">
              <ProgressiveImage
                src={expandedPost.imageUrl}
                videoUrl={expandedPost.videoUrl}
                isVideo={expandedPost.mediaType === 'video'}
                title={expandedPost.title}
                categoryLabel={expandedPost.categoryLabel}
                alt={expandedPost.title}
                showControls={true}
                className="tg-modal-progressive"
              />
            </div>

            <div className="tg-modal-text">
              {formatCustomerArticleBody(expandedPost.text)}
            </div>

            <div className="tg-modal-actions">
              <a
                href={AK_TOUR_CONFIG.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {t.newsModalMessenger}
              </a>
              <button
                type="button"
                onClick={() => {
                  setExpandedPost(null);
                  if (onNavigateOffices) onNavigateOffices();
                }}
                className="btn-outline"
              >
                {t.newsModalOffices}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

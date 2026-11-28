import React, { useState, useEffect, useRef } from 'react';
import DynamicPostCoverCanvas from './DynamicPostCoverCanvas';

/**
 * Renders:
 * 1. Real Telegram Video Player (<video>) if post has a videoUrl
 * 2. Real Telegram Photo with Facebook-style shimmer + blur-to-crisp fade-in if post has a photo
 * 3. Automatic Runtime HTML5 Canvas Cover (DynamicPostCoverCanvas) if post is text-only (or if a CDN link expires)
 *    — works 100% automatically on Netlify for all future posts without needing any manual image generation.
 */
export default function ProgressiveImage({
  src,
  videoUrl,
  isVideo = false,
  title = '',
  categoryLabel = '🇦🇪 Visa သတင်းနှင့် လမ်းညွှန်',
  alt = '',
  className = '',
  showControls = false,
  onClick
}) {
  const isRealRemoteMedia =
    Boolean(src) && !src.startsWith('/images/news/');

  const [imgFailed, setImgFailed] = useState(false);
  const [fullLoaded, setFullLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setImgFailed(false);
    setFullLoaded(false);
  }, [src, videoUrl]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '260px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 1. If post has a direct Video stream from Telegram, render native HTML5 Video Player
  if (videoUrl) {
    return (
      <div
        ref={containerRef}
        className={`fb-progressive-img-box video-media-box ${className}`}
        onClick={showControls ? undefined : onClick}
      >
        {inView && (
          <video
            src={videoUrl}
            poster={isRealRemoteMedia && !imgFailed ? src : undefined}
            controls={showControls}
            muted={!showControls}
            loop={!showControls}
            playsInline
            preload="metadata"
            onLoadedData={() => setFullLoaded(true)}
            className={`fb-main-fade-img ${fullLoaded ? 'fade-in-complete' : 'fade-in-complete'}`}
          />
        )}
        {!showControls && (
          <div className="video-play-overlay-badge">
            <span>▶ ဗီဒီယို</span>
          </div>
        )}
      </div>
    );
  }

  // 2. If post is text-only (no remote photo attached on Telegram) or remote link expired,
  // automatically render the live runtime Canvas Cover using the post's own title & category!
  if (!isRealRemoteMedia || imgFailed) {
    return (
      <div
        ref={containerRef}
        className={`fb-progressive-img-box is-loaded ${className}`}
        onClick={onClick}
      >
        <DynamicPostCoverCanvas
          title={title}
          categoryLabel={categoryLabel}
        />
        {isVideo && (
          <div className="video-play-overlay-badge">
            <span>▶ ဗီဒီယို ပို့စ်</span>
          </div>
        )}
      </div>
    );
  }

  // 3. Real Telegram Photo with Facebook-style shimmer skeleton + blur-to-crisp fade-in
  return (
    <div
      ref={containerRef}
      className={`fb-progressive-img-box ${fullLoaded ? 'is-loaded' : 'is-loading'} ${className}`}
      onClick={onClick}
    >
      {!fullLoaded && <div className="fb-shimmer-layer" aria-hidden="true" />}

      {inView && (
        <img
          src={src}
          alt={alt || title}
          referrerPolicy="no-referrer"
          decoding="async"
          loading="lazy"
          onLoad={() => setFullLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`fb-main-fade-img ${fullLoaded ? 'fade-in-complete' : ''}`}
        />
      )}

      {isVideo && (
        <div className="video-play-overlay-badge">
          <span>▶ ဗီဒီယို</span>
        </div>
      )}
    </div>
  );
}

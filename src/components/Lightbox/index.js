import React, { useState, useEffect, useCallback, useRef } from "react";
import "./styles.css";

/**
 * Progressive image loader for HD galleries.
 * Shows the thumbnail immediately, then loads the full-res in the background
 * and crossfades once ready.
 */
function ProgressiveImage({ thumb, full, alt }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setLoaded(false);
    if (!full || full === thumb) {
      setLoaded(true);
      return;
    }
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = full;
    return () => {
      img.onload = null;
    };
  }, [full, thumb]);

  return (
    <div className="lightbox-progressive-wrapper">
      {/* Thumbnail (always visible until full loads) */}
      {!loaded && (
        <img
          src={thumb}
          alt={alt}
          className="lightbox-image lightbox-image-thumb"
          draggable={false}
        />
      )}
      {/* Full-res (fades in once loaded) */}
      <img
        ref={imgRef}
        src={loaded ? full || thumb : thumb}
        alt={alt}
        className={`lightbox-image ${loaded ? "lightbox-image-loaded" : "lightbox-image-loading"}`}
        draggable={false}
      />
      {!loaded && (
        <div className="lightbox-loading-spinner" aria-label="Ładowanie…">
          <div className="lightbox-spinner" />
        </div>
      )}
    </div>
  );
}

export default function Lightbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState(null);
  const [isHd, setIsHd] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const open = useCallback((gallery, index) => {
    const hdMode = gallery.classList.contains("screenshot-gallery-hd");
    const imgs = Array.from(gallery.querySelectorAll("img")).map((img) => {
      const anchor = img.closest("a");
      return {
        thumb: img.src,
        src: anchor?.href || img.src,
        alt: img.alt || "",
      };
    });
    setImages(imgs);
    setCurrentIndex(index);
    setIsHd(hdMode);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setImages([]);
    setSlideDirection(null);
    setIsHd(false);
    document.body.style.overflow = "";
  }, []);

  const goTo = useCallback(
    (direction) => {
      if (isAnimating || images.length <= 1) return;
      setIsAnimating(true);
      setSlideDirection(direction);
      setTimeout(() => {
        setCurrentIndex((prev) => {
          if (direction === "next") return (prev + 1) % images.length;
          return (prev - 1 + images.length) % images.length;
        });
        setSlideDirection(null);
        setIsAnimating(false);
      }, 250);
    },
    [isAnimating, images.length],
  );

  const goNext = useCallback(() => goTo("next"), [goTo]);
  const goPrev = useCallback(() => goTo("prev"), [goTo]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, close, goNext, goPrev]);

  // Click handler on screenshot-gallery and screenshot-gallery-hd images
  useEffect(() => {
    const handleClick = (e) => {
      const img = e.target.closest(
        ".screenshot-gallery img, .screenshot-gallery-hd img",
      );
      if (!img) return;
      e.preventDefault();
      e.stopPropagation();

      const gallery = img.closest(
        ".screenshot-gallery, .screenshot-gallery-hd",
      );
      if (!gallery) return;

      const allImgs = Array.from(gallery.querySelectorAll("img"));
      const index = allImgs.indexOf(img);
      open(gallery, index >= 0 ? index : 0);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [open]);

  // Touch/swipe handling
  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (touchStartX.current === null) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      const deltaY = e.changedTouches[0].clientY - touchStartY.current;
      touchStartX.current = null;
      touchStartY.current = null;

      // Only swipe if horizontal movement is dominant
      if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < 0) goNext();
        else goPrev();
      }
    },
    [goNext, goPrev],
  );

  if (!isOpen || images.length === 0) return null;

  const current = images[currentIndex];

  return (
    <div
      className="lightbox-overlay"
      onClick={close}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close button */}
      <button className="lightbox-close" onClick={close} aria-label="Zamknij">
        ✕
      </button>

      {/* Counter */}
      {images.length > 1 && (
        <div className="lightbox-counter">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* Open full-res in new tab (HD galleries only) */}
      {isHd && current.src !== current.thumb && (
        <a
          href={current.src}
          target="_blank"
          rel="noopener noreferrer"
          className="lightbox-fullres-link"
          onClick={(e) => e.stopPropagation()}
          title="Otwórz w pełnej rozdzielczości"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          <span>Pełna rozdzielczość</span>
        </a>
      )}

      {/* Previous arrow */}
      {images.length > 1 && (
        <button
          className="lightbox-arrow lightbox-arrow-left"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Poprzedni"
        >
          ‹
        </button>
      )}

      {/* Image */}
      <div
        className={`lightbox-image-wrapper ${
          slideDirection === "next"
            ? "lightbox-slide-out-left"
            : slideDirection === "prev"
              ? "lightbox-slide-out-right"
              : "lightbox-slide-in"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {isHd ? (
          <ProgressiveImage
            key={currentIndex}
            thumb={current.thumb}
            full={current.src}
            alt={current.alt}
          />
        ) : (
          <img
            src={current.src}
            alt={current.alt}
            className="lightbox-image"
            draggable={false}
          />
        )}
      </div>

      {/* Next arrow */}
      {images.length > 1 && (
        <button
          className="lightbox-arrow lightbox-arrow-right"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Następny"
        >
          ›
        </button>
      )}
    </div>
  );
}

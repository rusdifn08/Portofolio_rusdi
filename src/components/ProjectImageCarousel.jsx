import React, { useState, useEffect, useRef, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ProjectImageCarousel = ({
  images = [],
  title = "",
  to = null,
  aspectClass = "aspect-[16/9]",
  intervalMs = 3600,
  staggerIndex = 0,
  activeIndex = null,
  onIndexChange = null,
  showArrows = true,
  showCaption = true,
  roundedClass = "rounded-lg",
}) => {
  const isControlled =
    typeof activeIndex === "number" && typeof onIndexChange === "function";

  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef(null);

  const safeImages =
    Array.isArray(images) && images.length > 0 ? images : [];
  const total = safeImages.length;

  const currentIndex = isControlled
    ? Math.max(0, Math.min(activeIndex, Math.max(0, total - 1)))
    : Math.max(0, Math.min(internalIndex, Math.max(0, total - 1)));

  const setIndex = useCallback(
    (next) => {
      if (total <= 1) return;
      const target =
        typeof next === "function"
          ? (next(currentIndex) + total) % total
          : (next + total) % total;
      if (isControlled) {
        onIndexChange(target);
      } else {
        setInternalIndex(target);
      }
    },
    [total, currentIndex, isControlled, onIndexChange]
  );

  // Observe visibility so only on-screen carousels auto-advance
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance horizontal slide with staggered initial cadence
  useEffect(() => {
    if (total <= 1 || isPaused || !isInView) return;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let intervalId = null;
    const initialDelay = (staggerIndex % 6) * 420;
    const delayTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setIndex((prev) => prev + 1);
      }, intervalMs);
    }, initialDelay);

    return () => {
      clearTimeout(delayTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [total, isPaused, isInView, intervalMs, staggerIndex, setIndex]);

  const activeItem = safeImages[currentIndex] || { src: "", label: title };
  const currentLabel =
    typeof activeItem === "string" ? title : activeItem.label || title;

  const trackContent = (
    <div
      className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
    >
      {safeImages.map((item, idx) => {
        const src = typeof item === "string" ? item : item.src;
        const label =
          typeof item === "string" ? `${title} ${idx + 1}` : item.label || title;
        return (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={`${title} — ${label}`}
            loading={idx === 0 ? "eager" : "lazy"}
            draggable={false}
            className="w-full h-full shrink-0 object-cover object-top select-none"
          />
        );
      })}
    </div>
  );

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`group/carousel relative w-full ${aspectClass} overflow-hidden ${roundedClass} bg-[#181B26]`}
    >
      {to ? (
        <Link
          to={to}
          aria-label={`${title} — ${currentLabel}`}
          className="block w-full h-full focus:outline-none"
        >
          {trackContent}
        </Link>
      ) : (
        <div className="w-full h-full">{trackContent}</div>
      )}

      {/* Subtle bottom contrast scrim (flat overlay, zero bordered sub-card) */}
      {(showCaption || total > 1) && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090A0F]/95 via-[#090A0F]/80 to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Page label + index indicator */}
      {showCaption && total > 0 && (
        <div className="pointer-events-none absolute left-2.5 bottom-2 right-24 z-10 flex items-center gap-2 min-w-0">
          <div className="preserve-dark inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#090A0F] max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
            <span className="font-mono text-xs font-medium text-[#F4F4F6] truncate">
              {currentLabel}
            </span>
            {total > 1 && (
              <span className="font-mono text-xs text-[#FBBF24] tabular-nums shrink-0">
                {currentIndex + 1}/{total}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Clickable indicator dots (siblings to Link — valid HTML5) */}
      {total > 1 && (
        <div
          className="absolute right-3 bottom-2.5 z-20 flex items-center gap-1.5"
          role="tablist"
          aria-label={`Slide ${title}`}
        >
          {safeImages.map((item, idx) => {
            const label =
              typeof item === "string"
                ? `Halaman ${idx + 1}`
                : item.label || `Halaman ${idx + 1}`;
            const active = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${title}: ${label}`}
                title={label}
                onClick={() => setIndex(idx)}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                  active
                    ? "w-4 bg-[#F59E0B]"
                    : "w-1.5 bg-white/45 hover:bg-white/80"
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Hover prev/next arrows (siblings to Link — valid HTML5) */}
      {showArrows && total > 1 && (
        <>
          <button
            type="button"
            aria-label={`Previous screen for ${title}`}
            onClick={() => setIndex((prev) => prev - 1)}
            className="preserve-dark absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-[#090A0F]/80 hover:bg-[#F59E0B] text-[#F4F4F6] hover:text-[#090A0F] inline-flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 transition-[opacity,background-color,color] duration-150 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label={`Next screen for ${title}`}
            onClick={() => setIndex((prev) => prev + 1)}
            className="preserve-dark absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-[#090A0F]/80 hover:bg-[#F59E0B] text-[#F4F4F6] hover:text-[#090A0F] inline-flex items-center justify-center opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 transition-[opacity,background-color,color] duration-150 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  );
};

export default memo(ProjectImageCarousel);

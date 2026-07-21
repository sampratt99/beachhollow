// gallery.jsx — room photograph carousel for Ghosts of Beach Hollow
// ----------------------------------------------------------------------------
// Flips through one photo at a time (arrows + counter + thumbnail rail) so a
// room can hold many photographs without showing them all at once. Fed by the
// per-room arrays in photos.jsx. Rendered by the Drawer; falls back to the old
// placeholder grid when a room has no photos yet.
// ----------------------------------------------------------------------------

const { useState: useGState, useEffect: useGEffect, useRef: useGRef } = React;

function Gallery({ photos = [], roomName = "", onOpenImage }) {
  const [i, setI] = useGState(0);
  const railRef = useGRef(null);

  const count = photos.length;
  const has = count > 0;
  const cur = has ? photos[Math.min(i, count - 1)] : null;

  const go = (n) => setI((v) => (n + count) % count);
  const prev = () => go(i - 1);
  const next = () => go(i + 1);

  // Keep the active thumbnail scrolled into view within the rail.
  useGEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const active = rail.querySelector(`[data-idx="${i}"]`);
    if (active) {
      const lo = active.offsetLeft;
      const hi = lo + active.offsetWidth;
      if (lo < rail.scrollLeft) rail.scrollTo({ left: lo - 16, behavior: "smooth" });
      else if (hi > rail.scrollLeft + rail.clientWidth)
        rail.scrollTo({ left: hi - rail.clientWidth + 16, behavior: "smooth" });
    }
  }, [i]);

  if (!has) return null;

  const onKey = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };

  return (
    <div className="gallery" tabIndex={0} onKeyDown={onKey} aria-label={`${roomName} photographs`}>
      <div className="gallery-stage">
        {count > 1 &&
        <button className="gallery-arrow left" onClick={prev} aria-label="Previous photograph">‹</button>
        }

        <figure className="gallery-frame">
          <div
            className="gallery-photo"
            role="button"
            tabIndex={-1}
            onClick={() => onOpenImage && onOpenImage({ src: cur.src, caption: cur.caption, label: roomName })}
            title="Click to enlarge">
            {/* keyed so the cross-fade re-runs on every change */}
            <img key={cur.src} src={cur.src} alt={cur.caption || roomName} draggable={false} />
            {cur.year && <span className="gallery-year">{cur.year}</span>}
            <span className="gallery-zoom" aria-hidden="true">⤢</span>
          </div>
          <figcaption className="gallery-cap">
            <span className="cap-text">{cur.caption || "\u00A0"}</span>
            <span className="cap-count">{String(i + 1).padStart(2, "0")} <em>/</em> {String(count).padStart(2, "0")}</span>
          </figcaption>
        </figure>

        {count > 1 &&
        <button className="gallery-arrow right" onClick={next} aria-label="Next photograph">›</button>
        }
      </div>

      {count > 1 &&
      <div className="gallery-rail" ref={railRef}>
        {photos.map((p, n) =>
        <button
          key={p.src + n}
          data-idx={n}
          className={`gallery-thumb ${n === i ? "on" : ""}`}
          onClick={() => setI(n)}
          aria-label={`Photograph ${n + 1}`}
          aria-current={n === i}>
          <img src={p.src} alt="" draggable={false} />
        </button>
        )}
      </div>
      }
    </div>
  );
}

Object.assign(window, { Gallery });

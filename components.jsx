// components.jsx — shared building blocks for Ghosts of Beach Hollow
// Globals expected: React (from CDN). We export everything to window at the bottom.

const { useState, useEffect, useRef, useCallback } = React;

/* ────────────────────────────────────────────────────────────────
   Placeholder image slot — striped paper with a tag
   ──────────────────────────────────────────────────────────────── */
function ImgSlot({ label = "PHOTO", className = "", style, onClick, tall }) {
  return (
    <div
      className={`img-slot ${className}`}
      style={style}
      onClick={onClick}
      role={onClick ? "button" : undefined}>
      
      <span className="tag">{label}</span>
    </div>);

}

/* ────────────────────────────────────────────────────────────────
   Lightbox — click any img-slot to enlarge
   ──────────────────────────────────────────────────────────────── */
function Lightbox({ label, caption, src, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="lightbox" onClick={onClose}>
      <button className="close" onClick={onClose}>Close ✕</button>
      <figure className="frame" onClick={(e) => e.stopPropagation()}>
        {src ?
        <img className="lightbox-img" src={src} alt={caption || label || ""} /> :
        <ImgSlot label={label} />
        }
        {(caption || !src) &&
        <figcaption>{caption || "Caption — drop in details later"}</figcaption>
        }
      </figure>
    </div>);

}

/* ────────────────────────────────────────────────────────────────
   Poem — paginated stanza viewer for the verse left to a room
   ──────────────────────────────────────────────────────────────── */
function Poem({ poem, index = 0 }) {
  const stanzas = poem.stanzas || [];
  const total = stanzas.length;
  // Paginate only when the poem is very long (e.g. The Verandah, 8 stanzas).
  // Otherwise show the whole poem at once so it reads as a single piece.
  const LONG_STANZA_THRESHOLD = 4;
  const paginated = total > LONG_STANZA_THRESHOLD;

  const [s, setS] = useState(0);
  const next = () => setS((v) => Math.min(total - 1, v + 1));
  const prev = () => setS((v) => Math.max(0, v - 1));

  // Lines to render: either one stanza (paginated) or every stanza joined
  // with a blank line between them.
  let lines;
  if (paginated) {
    lines = stanzas[s] || [];
  } else {
    lines = [];
    stanzas.forEach((st, i) => {
      if (i > 0) lines.push("");
      st.forEach((ln) => lines.push(ln));
    });
  }

  return (
    <div className={`poem-card ${paginated ? "multi" : "single"}${poem.image ? " has-figure" : ""}`}>
      <div className="poem-corner tl" />
      <div className="poem-corner tr" />
      <div className="poem-corner bl" />
      <div className="poem-corner br" />

      {poem.image &&
      <figure className="poem-figure">
        <img src={resolveAsset(poem.image)} alt={poem.imageCaption || poem.title} />
        {poem.imageCaption &&
        <figcaption>{poem.imageCaption}</figcaption>
        }
      </figure>
      }

      <div className="poem-hd">
        {paginated &&
        <div className="poem-eyebrow">
            <span className="poem-page">
              Stanza {s + 1} <em>of</em> {total}
            </span>
          </div>
        }
        <h4 className="poem-title">{poem.title}</h4>
        <div className="poem-attr">
          <span className="poem-author">{poem.author}</span>
          <span className="poem-source">{poem.source}</span>
        </div>
      </div>

      <div className="poem-body" key={paginated ? s : "all"}>
        {lines.map((ln, i) =>
        <div className={`poem-line${ln === "" ? " blank" : ""}`} key={i}>
            {ln || "\u00A0"}
          </div>
        )}
      </div>

      {paginated &&
      <div className="poem-nav">
          <button className="poem-btn" onClick={prev} disabled={s === 0} aria-label="Previous stanza">
            ‹ Prev
          </button>
          <div className="poem-dots">
            {stanzas.map((_, i) =>
          <button
            key={i}
            className={`poem-dot ${i === s ? "on" : ""}`}
            onClick={() => setS(i)}
            aria-label={`Go to stanza ${i + 1}`} />

          )}
          </div>
          <button className="poem-btn" onClick={next} disabled={s === total - 1} aria-label="Next stanza">
            Next ›
          </button>
        </div>
      }
    </div>);

}

/* ────────────────────────────────────────────────────────────────
   PoemsBlock — the whole "From the Poet" section in a room drawer
   ──────────────────────────────────────────────────────────────── */
function PoemsBlock({ poems, roomName }) {
  if (!poems || poems.length === 0) return null;
  return (
    <div className="poems-block">
      <div className="poems-stack">
        {poems.map((p, i) =>
        <Poem key={i} poem={p} index={i} />
        )}
      </div>
    </div>);

}
/* ────────────────────────────────────────────────────────────────
   Notable objects grid
   ──────────────────────────────────────────────────────────────── */
function Objects({ items }) {
  return (
    <div className="objects">
      {items.map((o, i) =>
      <div className="o" key={i}>
          <div className="n">No. {String(i + 1).padStart(2, "0")}</div>
          <div className="nm">{o.name}</div>
          <div className="d">{o.note}</div>
        </div>
      )}
    </div>);

}

/* ────────────────────────────────────────────────────────────────
   Drawer — pulls up from bottom, holds room detail
   ──────────────────────────────────────────────────────────────── */
function Drawer({ room, onClose, onOpenImage }) {
  const drawerRef = useRef(null);
  const dragRef = useRef({ active: false, startY: 0, dy: 0 });
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Drag / swipe the handle down to dismiss (works with mouse + touch).
  const CLOSE_THRESHOLD = 110;
  const onHandleDown = (e) => {
    dragRef.current = { active: true, startY: e.clientY, dy: 0 };
    setDragging(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
    const move = (ev) => {
      if (!dragRef.current.active) return;
      const dy = Math.max(0, ev.clientY - dragRef.current.startY);
      dragRef.current.dy = dy;
      setDragY(dy);
    };
    const up = () => {
      dragRef.current.active = false;
      setDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (dragRef.current.dy > CLOSE_THRESHOLD) onClose();
      else setDragY(0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  if (!room) return null;

  const photos = (typeof photosFor === "function" ? photosFor(room.id) : []);
  const hasPhotos = photos.length > 0;
  const hasPoems = room.poems && room.poems.length > 0;

  // Room-specific epigraph: the opening stanza of the room's namesake poem,
  // set as an italic quote to lead "The Story".
  const STORY_EPIGRAPHS = {
    verandah: {
      lines: [
        "From a neighbor\u2019s house, my daughter\u2019s laughter carries",
        "Over the darkening water, and the deeper",
        "Tones of the boy I tell her she\u2019ll someday marry,",
        "Though she tells me she\u2019s known him forever,",
        "No chance of romance, while solitary",
        "On the verandah I watch the Necco-wafer-",
        "Pink sun sink (oh, sentimental hour)",
        "And from boat to boat the wrinkled water hurry",
        "Whispering Temporary, temporary."
      ],
      cite: "\u2014 Charles W. Pratt, \u201CThe Verandah\u201D"
    }
  };
  const epigraph = STORY_EPIGRAPHS[room.id];

  const storyCol = epigraph &&
    <div className="col">
      <h3>The Story</h3>
      <blockquote className="story-epigraph">
        <span className="story-mark" aria-hidden="true">&ldquo;</span>
        {epigraph.lines.map((ln, i) =>
        <span className="line" key={i}>{ln}</span>
        )}
        <cite>{epigraph.cite}</cite>
      </blockquote>
    </div>;

  const photosCol = hasPhotos &&
    <div className="col">
      <h3>Photographs</h3>
      <Gallery photos={photos} roomName={room.name} onOpenImage={onOpenImage} />
    </div>;

  return (
    <>
      <div className="drawer-back" onClick={onClose} />
      <div
        ref={drawerRef}
        className="drawer"
        role="dialog"
        aria-modal="true"
        style={{
          transform: dragY ? `translateY(${dragY}px)` : undefined,
          animation: (dragging || dragY) ? "none" : undefined,
          transition: dragging ? "none" : "transform .28s cubic-bezier(.4,0,.2,1)"
        }}>
        <div
          className="drawer-handle"
          onPointerDown={onHandleDown}
          style={{ cursor: "grab", touchAction: "none" }}>
          <div className="pull" />
          PULL TO CLOSE
        </div>
        <button className="drawer-x" onClick={onClose} aria-label="Close">✕</button>
        <div className="drawer-body">
          <header className="drawer-hd">
            <h2>{room.name}</h2>
          </header>

          {room.id === "dock" && typeof CDCNotebook === "function" &&
          <CDCNotebook onOpenImage={onOpenImage} />
          }

          {room.id === "living" && typeof SailingFlags === "function" &&
          <SailingFlags onOpenImage={onOpenImage} />
          }

          {epigraph && hasPhotos ?
          <div className="drawer-grid story-photos">
            {storyCol}
            {photosCol}
          </div> :
          epigraph ?
          storyCol :
          hasPhotos ?
          <div className="drawer-photos-full" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
            <h3>Photographs</h3>
            <Gallery photos={photos} roomName={room.name} onOpenImage={onOpenImage} />
          </div> :
          null
          }

          {room.id === "verandah" && typeof Recitation === "function" &&
          <Recitation />
          }

          {hasPoems &&
          <PoemsBlock poems={room.poems} roomName={room.name} />
          }

          {!hasPhotos && !hasPoems && !epigraph &&
          <p className="drawer-empty">
            Photographs and stories for this room are still being gathered.
          </p>
          }
        </div>
      </div>
    </>);

}

/* ────────────────────────────────────────────────────────────────
   Ambient sound floater
   ──────────────────────────────────────────────────────────────── */
function Ambient() {
  const [on, setOn] = useState(false);
  return (
    <div className={`ambient ${on ? "on" : ""}`} onClick={() => setOn((v) => !v)}>
      <span className="dot" />
      {on ? "Ocean & gulls · on" : "Ambient sound · off"}
    </div>);

}

Object.assign(window, {
  ImgSlot, Lightbox, Objects, Drawer, Ambient,
  Poem, PoemsBlock
});
// floorplan.jsx — architect's technical drawing of Beach Hollow
// Two floors, clickable rooms. Pure SVG.

function Floor1({ activeId, onPick }) {
  // The blueprint scan (1412 × 1114) is the visual base. Each clickable
  // room is a text label sitting where the printed name was — with a
  // paper-filled rect placed _behind_ it to cleanly erase the original
  // typography, and the label drawn on top in our display font.
  //   mw / mh = mask rectangle dimensions in image-space pixels.
  const Pin = ({ id, x, y, text, size = 30, mw, mh }) => {
    const halfW = text.length * size * 0.30 + 14;
    const maskW = mw ?? halfW * 2;
    const maskH = mh ?? size * 1.4;
    return (
      <g
        className={`map-label fp1-label ${activeId === id ? "active" : ""}`}
        onClick={() => onPick(id)}
      >
        {/* Erase the printed label underneath */}
        <rect
          className="fp1-mask"
          x={x - maskW / 2}
          y={y - maskH * 0.72}
          width={maskW}
          height={maskH}
        />
        {/* Generous click target */}
        <rect
          className="hit"
          x={x - halfW}
          y={y - size * 0.95}
          width={halfW * 2}
          height={size * 1.55}
        />
        <text
          x={x} y={y}
          textAnchor="middle"
          className="label-text"
          style={{ fontSize: size, letterSpacing: ".14em" }}
        >
          {text}
        </text>
      </g>
    );
  };

  return (
    <div className="floorplan-image-wrap">
      <img
        className="floorplan-image"
        src={resolveAsset("first-floor.png")}
        alt="Beach Hollow — first-floor plan"
      />
      <svg
        viewBox="0 0 1412 1114"
        className="floorplan floorplan-overlay grounds"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Clickable rooms"
      >
        {/* Each Pin's mask (mw × mh) is sized to fully cover its
            printed label. Font sizes were tuned so labels stay
            inside their room walls. */}
        <Pin id="verandah"   x={340}  y={155} text="Verandah"    size={32} mw={180} mh={48} />
        <Pin id="living"     x={482}  y={388} text="Living Room" size={32} mw={210} mh={48} />
        <Pin id="fbed-stair" x={900}  y={378} text="Bedroom"     size={26} mw={150} mh={42} />
        <Pin id="dining"     x={340}  y={735} text="Dining Room" size={24} mw={210} mh={84} />
        <Pin id="kitchen"    x={628}  y={790} text="Kitchen"     size={28} mw={140} mh={44} />
        <Pin id="fbed-east"  x={1248} y={640} text="Bedroom"     size={22} mw={150} mh={38} />
        <Pin id="fbed-side"  x={1042} y={893} text="Bedroom"     size={28} mw={150} mh={44} />
        <Pin id="backhall"   x={1010} y={572} text="Back Hall"  size={28} mw={186} mh={56} />
      </svg>
    </div>
  );
}

function Floor2({ activeId, onPick }) {
  // Same technique as Floor1: the scanned plan (1408 × 1117) is the
  // visual base; each clickable room is a text label in our display
  // font, with a paper-filled rect behind it to erase the printed name.
  // The two "WC" rooms are left as printed and are NOT clickable.
  const Pin = ({ id, x, y, text, size = 30, mw, mh }) => {
    const halfW = text.length * size * 0.30 + 14;
    const maskW = mw ?? halfW * 2;
    const maskH = mh ?? size * 1.4;
    return (
      <g
        className={`map-label fp1-label ${activeId === id ? "active" : ""}`}
        onClick={() => onPick(id)}
      >
        <rect
          className="fp1-mask"
          x={x - maskW / 2}
          y={y - maskH * 0.72}
          width={maskW}
          height={maskH}
        />
        <rect
          className="hit"
          x={x - halfW}
          y={y - size * 0.95}
          width={halfW * 2}
          height={size * 1.55}
        />
        <text
          x={x} y={y}
          textAnchor="middle"
          className="label-text"
          style={{ fontSize: size, letterSpacing: ".14em" }}
        >
          {text}
        </text>
      </g>
    );
  };

  return (
    <div className="floorplan-image-wrap" style={{ aspectRatio: "1408 / 1117" }}>
      <img
        className="floorplan-image"
        src={resolveAsset("second-floor.png")}
        alt="Beach Hollow — second-floor plan"
      />
      <svg
        viewBox="0 0 1408 1117"
        className="floorplan floorplan-overlay grounds"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Clickable rooms"
      >
        <Pin id="bedNW"    x={308}  y={332} text="Bedroom"     size={30} mw={210} mh={50} />
        <Pin id="frontW"   x={648}  y={412} text="Bedroom"     size={30} mw={210} mh={50} />
        <Pin id="frontE"   x={1035} y={412} text="Bedroom"     size={30} mw={210} mh={50} />
        <Pin id="back"     x={1245} y={632} text="Bedroom"     size={21} mw={150} mh={38} />
        <Pin id="hallBed"  x={1045} y={796} text="Bedroom"     size={30} mw={210} mh={50} />
        <Pin id="yellow"   x={323}  y={836} text="Yellow Room" size={23} mw={210} mh={40} />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   GROUNDS — site plan. The property survey PNG is the visual base.
   Click targets are the labels themselves (no polygon hit-zones).
   Each clickable label has hover/active effects to make it obvious.
   Labels:
     • Waterfront — opens the Dock drawer
     • House      — navigates to the First Floor plan
     • Verandah   — opens the Verandah drawer
     • Lawn       — opens the Lawn drawer
     • Buzzards Bay — atmospheric (not clickable)
   ───────────────────────────────────────────────────────────────── */
function FloorGrounds({ activeId, onPick, onLabelEnter, onLabelLeave }) {
  // Clickable label component — SVG text with a generous hit rect.
  // Underline uses native text-decoration (auto-sized to text).
  const Pin = ({ x, y, text, id, size = 28 }) => {
    const halfW = text.length * size * 0.28 + 8;
    return (
      <g
        className={`map-label ${activeId === id ? "active" : ""}`}
        onClick={() => onPick(id)}
        onMouseEnter={() => onLabelEnter && onLabelEnter(id)}
        onMouseLeave={() => onLabelLeave && onLabelLeave()}
      >
        <rect
          className="hit"
          x={x - halfW}
          y={y - size * 0.95}
          width={halfW * 2}
          height={size * 1.45}
        />
        <text
          x={x} y={y}
          textAnchor="middle"
          className="label-text"
          style={{ fontSize: size, letterSpacing: ".18em" }}
        >
          {text}
        </text>
      </g>
    );
  };

  return (
    <div className="grounds-wrap">
      <img
        className="grounds-base"
        src={resolveAsset("property-map.png")}
        alt="Property survey of Beach Hollow, Cataumet"
      />
      <svg
        viewBox="0 0 941 1325"
        className="floorplan grounds"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Compass rose — top-right corner */}
        <g transform="translate(870, 88)" pointerEvents="none" className="compass-rose">
          {/* faint outer halo */}
          <circle r="62" fill="var(--paper)" fillOpacity=".78" stroke="none" />
          {/* outer ring */}
          <circle r="46" fill="none" stroke="currentColor" strokeWidth="1.1" strokeOpacity=".7" />
          {/* inner ring */}
          <circle r="38" fill="none" stroke="currentColor" strokeWidth=".5" strokeOpacity=".45" />

          {/* degree ticks — every 15°, major every 90° */}
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i * 15) * Math.PI / 180;
            const major = i % 6 === 0;
            const r1 = major ? 31 : 35;
            const r2 = 38;
            const x1 = Math.sin(a) * r1, y1 = -Math.cos(a) * r1;
            const x2 = Math.sin(a) * r2, y2 = -Math.cos(a) * r2;
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="currentColor"
                strokeWidth={major ? 1.1 : 0.5}
                strokeOpacity={major ? 0.75 : 0.45}
              />
            );
          })}

          {/* Inter-cardinal points (NE, SE, SW, NW) */}
          <g className="rose-minor">
            <path d="M 21,-21 L 4,-2 L 2,-4 Z" fill="var(--ink)" fillOpacity=".55" />
            <path d="M 21,-21 L 2,-4 L 0,0 Z" fill="var(--ink)" fillOpacity=".22" />
            <path d="M 21,21 L 4,2 L 2,4 Z" fill="var(--ink)" fillOpacity=".22" />
            <path d="M 21,21 L 2,4 L 0,0 Z" fill="var(--ink)" fillOpacity=".55" />
            <path d="M -21,21 L -4,2 L -2,4 Z" fill="var(--ink)" fillOpacity=".55" />
            <path d="M -21,21 L -2,4 L 0,0 Z" fill="var(--ink)" fillOpacity=".22" />
            <path d="M -21,-21 L -4,-2 L -2,-4 Z" fill="var(--ink)" fillOpacity=".22" />
            <path d="M -21,-21 L -2,-4 L 0,0 Z" fill="var(--ink)" fillOpacity=".55" />
          </g>

          {/* Major points (N, E, S, W) */}
          <path d="M 0,-40 L 5.5,-1.5 L 0,0 Z" fill="var(--accent)" />
          <path d="M 0,-40 L -5.5,-1.5 L 0,0 Z" fill="var(--ink)" />
          <path d="M 40,0 L 1.5,-5.5 L 0,0 Z" fill="var(--ink)" fillOpacity=".55" />
          <path d="M 40,0 L 1.5,5.5 L 0,0 Z" fill="var(--ink)" />
          <path d="M 0,40 L 5.5,1.5 L 0,0 Z" fill="var(--ink)" />
          <path d="M 0,40 L -5.5,1.5 L 0,0 Z" fill="var(--ink)" fillOpacity=".55" />
          <path d="M -40,0 L -1.5,-5.5 L 0,0 Z" fill="var(--ink)" />
          <path d="M -40,0 L -1.5,5.5 L 0,0 Z" fill="var(--ink)" fillOpacity=".55" />

          {/* Center hub */}
          <circle r="3" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1" />

          {/* Cardinal letters */}
          <g className="rose-letters">
            <text x="0" y="-55" textAnchor="middle" dominantBaseline="middle">N</text>
            <text x="55" y="0" textAnchor="middle" dominantBaseline="middle">E</text>
            <text x="0" y="55" textAnchor="middle" dominantBaseline="middle">S</text>
            <text x="-55" y="0" textAnchor="middle" dominantBaseline="middle">W</text>
          </g>
        </g>

        {/* Buzzards Bay — atmospheric, not clickable */}
        <text
          x="120" y="55"
          className="label"
          style={{ letterSpacing: ".3em", fontStyle: "italic", fontSize: 26, opacity: .65 }}
          pointerEvents="none"
        >
          Red Brook Harbor
        </text>

        {/* Clickable labels */}
        <Pin id="dock"     x={560} y={380} text="Waterfront" size={32} />
        <Pin id="verandah" x={406} y={855} text="Verandah"   size={28} />
        <Pin id="house"    x={504} y={1020} text="House"     size={32} />
        <Pin id="lawn"     x={740} y={1020} text="Lawn"      size={32} />
      </svg>
    </div>
  );
}

function FloorPlan({ floor, activeId, onPick }) {
  if (floor === 0) return <FloorGrounds activeId={activeId} onPick={onPick} />;
  if (floor === 1) return <Floor1 activeId={activeId} onPick={onPick} />;
  return <Floor2 activeId={activeId} onPick={onPick} />;
}

Object.assign(window, { FloorPlan, FloorGrounds });

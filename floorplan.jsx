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
  const R = (id, x, y, w, h, label, sub) => (
    <g key={id} onClick={() => onPick(id)}>
      <rect
        className={`room-fill ${activeId === id ? "active" : ""}`}
        x={x} y={y} width={w} height={h}
      />
      <text className="label" x={x + w / 2} y={y + h / 2 - 4}>{label}</text>
      {sub && <text className="label sm" x={x + w / 2} y={y + h / 2 + 14} style={{ opacity: .75 }}>{sub}</text>}
    </g>
  );
  return (
    <svg viewBox="0 0 880 600" className="floorplan" preserveAspectRatio="xMidYMid meet">
      <rect x="20" y="20" width="840" height="560" fill="none" stroke="currentColor" strokeOpacity="0.18" />
      <rect x="20" y="20" width="840" height="560" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth=".5" />

      {/* compass */}
      <g transform="translate(820, 90)">
        <circle className="compass" r="22" />
        <text className="label sm" y="-8">N</text>
        <path d="M0,-16 L4,4 L0,0 L-4,4 Z" fill="currentColor" />
      </g>

      {/* exterior dim */}
      <g>
        <line className="dim-line" x1="80" y1="60" x2="800" y2="60" />
        <line className="dim-line" x1="80" y1="55" x2="80" y2="65" />
        <line className="dim-line" x1="800" y1="55" x2="800" y2="65" />
        <text className="dim" x="440" y="52">42'-6"</text>

        <line className="dim-line" x1="60" y1="80" x2="60" y2="500" />
        <line className="dim-line" x1="55" y1="80" x2="65" y2="80" />
        <line className="dim-line" x1="55" y1="500" x2="65" y2="500" />
        <text className="dim" x="44" y="294" transform="rotate(-90 44 294)">26'-0"</text>
      </g>

      {/* outer wall */}
      <path className="wall" d="M80,80 H800 V500 H80 Z" />

      {/* === TOP BAND (north-facing rooms) y: 80–260 === */}
      {R("captains",   80, 80, 180, 180, "Captain's Room", "20 × 18")}
      {R("masterBath", 260, 80, 80, 100, "Master Bath", "")}
      {/* Captain's closet — not clickable */}
      <g>
        <rect className="room-fill" x="260" y="180" width="80" height="80" pointerEvents="none" style={{ fill: "var(--paper-deep)" }} />
        <text className="label sm" x="300" y="222" style={{ opacity: .7 }}>CLOSET</text>
      </g>
      {R("frontE", 340, 80, 140, 180, "Front Bedroom", "East · 14 × 18")}
      {R("frontW", 480, 80, 140, 180, "Front Bedroom", "West · 14 × 18")}
      {R("hallBed", 620, 80, 180, 180, "Hall Bedroom", "18 × 18")}

      {/* === MIDDLE HALL y: 260–320 === */}
      <g>
        <rect className="room-fill" x="80" y="260" width="720" height="60" pointerEvents="none" style={{ fill: "var(--paper-deep)", fillOpacity: .6 }} />
        <text className="label sm" x="380" y="296" style={{ opacity: .75 }}>UPSTAIRS HALL</text>
      </g>

      {/* stair down */}
      <g className="stairs">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={88 + i * 13} y1="270" x2={88 + i * 13} y2="315" />
        ))}
        <text className="label num" x="150" y="288">DN</text>
        <path d="M195,290 L210,290 M210,290 L204,284 M210,290 L204,296" stroke="currentColor" strokeWidth=".8" fill="none" />
      </g>

      {/* attic ladder symbol */}
      <g transform="translate(700, 290)">
        <rect x="-14" y="-4" width="28" height="8" fill="none" stroke="currentColor" strokeWidth=".8" />
        <text className="label num" x="0" y="-8" textAnchor="middle">attic hatch</text>
      </g>

      {/* === BOTTOM BAND (south-facing rooms) y: 320–500 === */}
      {R("bunk",     80, 320, 160, 180, "Bunk Room",      "16 × 19")}
      {R("maids",    240, 320, 100, 180, "Maids' Room",   "11 × 19")}
      {R("sleeping", 340, 320, 150, 180, "Sleeping Porch","16 × 19")}
      {R("bath",     490, 320, 70, 180, "Hall Bath",     "")}
      {R("nursery",  560, 320, 120, 180, "Nursery",       "11 × 19")}
      {R("back",     680, 320, 120, 180, "Back Bedroom", "12 × 19")}

      {/* fixtures — Master Bath */}
      <g>
        <rect className="fixture" x="270" y="92" width="42" height="22" />
        <text className="label num" x="291" y="106">tub</text>
        <circle className="fixture" cx="318" cy="142" r="10" />
        <text className="label num" x="291" y="158">sink</text>
        <rect className="fixture" x="270" y="155" width="16" height="22" />
      </g>

      {/* fixtures — Hall Bath */}
      <g>
        <rect className="fixture" x="498" y="332" width="42" height="22" />
        <text className="label num" x="519" y="346">tub</text>
        <circle className="fixture" cx="548" cy="395" r="10" />
        <text className="label num" x="519" y="412">sink</text>
        <rect className="fixture" x="498" y="450" width="18" height="26" />
      </g>

      {/* doors (swing arcs) */}
      <g>
        {/* room doors off hall */}
        <path className="door" d="M180,260 A20,20 0 0,1 200,280" />
        <path className="door" d="M410,260 A20,20 0 0,0 430,280" />
        <path className="door" d="M550,260 A20,20 0 0,1 570,280" />
        <path className="door" d="M700,260 A20,20 0 0,0 720,280" />
        <path className="door" d="M170,320 A20,20 0 0,1 190,340" />
        <path className="door" d="M400,320 A20,20 0 0,0 420,340" />
        <path className="door" d="M610,320 A20,20 0 0,1 630,340" />
      </g>

      {/* windows */}
      <g>
        {/* north wall */}
        <line className="window" x1="120" y1="80" x2="170" y2="80" />
        <line className="window" x1="180" y1="80" x2="230" y2="80" />
        <line className="window" x1="370" y1="80" x2="450" y2="80" />
        <line className="window" x1="510" y1="80" x2="590" y2="80" />
        <line className="window" x1="650" y1="80" x2="730" y2="80" />
        <line className="window" x1="740" y1="80" x2="790" y2="80" />
        {/* west wall */}
        <line className="window" x1="80" y1="120" x2="80" y2="200" />
        <line className="window" x1="80" y1="370" x2="80" y2="450" />
        {/* south wall */}
        <line className="window" x1="100" y1="500" x2="170" y2="500" />
        <line className="window" x1="180" y1="500" x2="230" y2="500" />
        <line className="window" x1="270" y1="500" x2="340" y2="500" />
        <line className="window" x1="390" y1="500" x2="450" y2="500" />
        <line className="window" x1="470" y1="500" x2="520" y2="500" />
        <line className="window" x1="650" y1="500" x2="720" y2="500" />
        {/* east wall */}
        <line className="window" x1="800" y1="120" x2="800" y2="190" />
        <line className="window" x1="800" y1="370" x2="800" y2="450" />
      </g>

      {/* title block */}
      <g transform="translate(610, 522)">
        <rect x="0" y="0" width="220" height="56" fill="none" stroke="currentColor" strokeOpacity=".55" />
        <line x1="0" y1="20" x2="220" y2="20" stroke="currentColor" strokeOpacity=".4" />
        <line x1="0" y1="38" x2="220" y2="38" stroke="currentColor" strokeOpacity=".4" />
        <line x1="120" y1="0" x2="120" y2="56" stroke="currentColor" strokeOpacity=".4" />
        <text className="label sm" x="6" y="13" textAnchor="start" style={{ opacity: .85 }}>BEACH HOLLOW</text>
        <text className="label sm" x="6" y="32" textAnchor="start" style={{ opacity: .7 }}>SECOND FLOOR</text>
        <text className="label num" x="6" y="50" textAnchor="start">9 bed · 2 bath</text>
        <text className="label sm" x="126" y="13" textAnchor="start" style={{ opacity: .85 }}>DWG 02/02</text>
        <text className="label sm" x="126" y="32" textAnchor="start" style={{ opacity: .7 }}>SCRAGGY NK</text>
        <text className="label num" x="126" y="50" textAnchor="start">est. 1882</text>
      </g>
    </svg>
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

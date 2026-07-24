// sailing-flags.jsx — The ceiling of sailing pennants over the living room.
// A click-through viewer of the flags beside the story of a century of racing.
const { useState: useStateSF } = React;

const SF_FLAGS = [
  { src: "img/flags/01.png",  cap: "A century of pennants over the living room ceiling" },
  { src: "img/flags/02.jpeg", cap: "MANOWAR \u00B7 July 22, 1923 \u2014 the oldest flag in the house" },
  { src: "img/flags/03.jpeg", cap: "LARRY \u00B7 July 5, 1956 \u2014 a Buzzards second, skippered by J. Pratt" },
  { src: "img/flags/04.jpeg", cap: "METAPHOR \u00B7 July 19, 1970 \u2014 Children\u2019s Hospital Race, skipper Charlie Pratt, crew Ethan Brisbee" },
];

function SailingFlags({ onOpenImage }) {
  const [idx, setIdx] = useStateSF(0);
  const flag = SF_FLAGS[idx];
  const go = (dir) => setIdx((i) => (i + dir + SF_FLAGS.length) % SF_FLAGS.length);
  const open = () => onOpenImage && onOpenImage({ src: flag.src, label: "Sailing Flags", caption: flag.cap });

  // A string of pennants that drapes over the title, echoing the ceiling.
  const bunting = () => {
    const cols = ["#243b63", "#8f2a24", "#c98a2b", "#243b63", "#8f2a24", "#c98a2b",
      "#243b63", "#8f2a24", "#c98a2b", "#243b63", "#8f2a24", "#c98a2b", "#243b63"];
    const W = 1000, n = cols.length, step = W / (n - 1), sag = 26;
    const y = (x) => 14 + sag * Math.sin((x / W) * Math.PI); // shallow catenary droop
    const pts = cols.map((_, i) => [i * step, y(i * step)]);
    const path = "M0," + y(0) + " " + pts.map(([px, py]) => `L${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
    return (
      <svg className="sflags-bunting" viewBox={`0 0 ${W} 96`} preserveAspectRatio="none" aria-hidden="true">
        <path d={path} className="sflags-rope" />
        {pts.map(([px, py], i) => {
          const w = 30;
          return (
            <g key={i}>
              <polygon points={`${px - w},${py} ${px + w},${py} ${px},${py + 52}`} fill={cols[i]} className="sflags-pennant" />
              <line x1={px - w} y1={py} x2={px + w} y2={py} className="sflags-pennant-top" />
            </g>);
        })}
      </svg>);
  };

  return (
    <section className="sflags">
      {bunting()}
      <h3 className="sflags-title">Sailing Flags</h3>
      <div className="sflags-layout">
        <div className="sflags-viewer">
          <div className="sflags-frame">
            <button className="sflags-mat" onClick={open} aria-label="Enlarge this flag">
              <img key={idx} src={flag.src} alt={flag.cap} />
              <span className="sflags-grommet sflags-g-tl" aria-hidden="true" />
              <span className="sflags-grommet sflags-g-tr" aria-hidden="true" />
              <span className="sflags-grommet sflags-g-bl" aria-hidden="true" />
              <span className="sflags-grommet sflags-g-br" aria-hidden="true" />
            </button>
          </div>
          <div className="sflags-controls">
            <button className="sflags-nav" onClick={() => go(-1)} aria-label="Previous flag">&larr;</button>
            <span className="sflags-count">{idx + 1} / {SF_FLAGS.length}</span>
            <button className="sflags-nav" onClick={() => go(1)} aria-label="Next flag">&rarr;</button>
          </div>
          <p className="sflags-cap">{flag.cap}</p>
        </div>
        <div className="sflags-text">
          <p>Look up in Beach Hollow and you&rsquo;ll find the ceiling flying with sailing pennants in navy, red, and gold. Sailing has a long history in Cataumet. The waters off Scraggy Neck are among the best small-boat racing grounds in New England, and the families who summered along this shore built a culture around them. Generation after generation of Pratts, Dawleys, Hardings, Winsors, Callaways, Wares and Welds have built up the collection of pennants you see over the course of a century. The oldest flag is dated July 22, 1923.</p>
          <p>A staple of local sailing is the annual Chowder Race, an old Buzzards tradition consisting of a lap around Bassetts Island in whichever direction you please, ignoring the channel markers, finishing by crossing the line backwards, and collecting a keeper chowder cup at the clubhouse afterward (an impressive collection can be found in the pantry). And the children of this house, Pratts and Dawleys alike, learned to sail at the Buzzards Sailing School, the club that awarded many of these pennants to their grandparents and great-grandparents.</p>
          <p className="sflags-read"><strong>How to read the flags:</strong> the color indicates the finish &mdash; blue for first, red for second, yellow for third. The letter indicates the sailing club that gave the prize: B for Buzzards, C for Cataumet.</p>
        </div>
      </div>
    </section>);
}

Object.assign(window, { SailingFlags });

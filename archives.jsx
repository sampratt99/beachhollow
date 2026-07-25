// archives.jsx — THE ARCHIVES: vertical chronological spine + exhibit-case popups.
// Data lives in ARCHIVE_EXHIBITS. Each entry:
//   { id, year, dateLabel, title, kind, preface:[paras], images:[{src,cap}], notebook?:true }
// `year` positions it on the spine; `dateLabel` is what the visitor reads.

const { useState: useStateAr, useEffect: useEffectAr, useRef: useRefAr } = React;

const ARCHIVE_EXHIBITS = [
  { id: "winsor1904", year: 1904, dateLabel: "Fall 1904", title: "The Winsor Family", kind: "Photograph",
    preface: ["A family photograph of the Winsors, accompanied by a hand-drawn key that identifies every person by number; the names in bold belong to the children of the matriarch, Ann Bent Ware Winsor.",
      "The infant at the right, number 30, is Theresa Winsor, who would later marry Frederick Wolsey Pratt."],
    images: [
      { src: "img/archives/winsor-1904/wf-01.jpg", cap: "The Winsor family, fall 1904" },
      { src: "img/archives/winsor-1904/wf-02.jpg", cap: "The hand-drawn key, naming all thirty-one" }] },
  { id: "lawley110", year: 1940, dateLabel: "July 22, 1940", title: "Lawley \u201c110\u201d Class Certificate and Rigging Instructions", kind: "Papers",
    preface: ["Papers for a new \u201c110\u201d Class racing sailboat, mailed from the George Lawley & Son Corporation \u2014 a well-known Boston yacht builder in Neponset \u2014 and postmarked Quincy, Massachusetts, on July 22, 1940. The typed certificate, signed by the company\u2019s treasurer, attests that Lawley \u201c110\u201d hull #121 met the requirements of the \u201c110\u201d Class Yacht Racing Association for hull, spars, and rigging.",
      "With it are three stapled pages of rigging instructions explaining how to assemble the boat on arrival: bolting on the keel, hanging the rudder, stepping the mast, bending on the mainsail and jib, and carrying the hull down to the water.",
      "The envelope is addressed to Mrs. Woolsey Pratt of Cataumet."],
    images: [
      { src: "img/archives/lawley-110/lawley-01.jpg", cap: "The envelope, postmarked Quincy, Mass., July 22, 1940" },
      { src: "img/archives/lawley-110/lawley-02.jpg", cap: "Certificate for Lawley \u201c110\u201d #121, signed by the treasurer" },
      { src: "img/archives/lawley-110/lawley-03.jpg", cap: "Instructions for rigging \u2014 keel and rudder" },
      { src: "img/archives/lawley-110/lawley-04.jpg", cap: "Instructions for rigging, page 2 \u2014 launching, mast and boom" },
      { src: "img/archives/lawley-110/lawley-05.jpg", cap: "Instructions for rigging, page 3 \u2014 mainsail, jib and lifting the boat" }] },
  { id: "hardinggrandchildren", year: 1946, dateLabel: "c. 1946 \u2013 1949", title: "The Harding Grandchildren", kind: "Photograph",
    preface: ["Eleven children lined up on the steps of the house, the smallest ones held in the laps of the older ones.",
      "Joanie Callaway is in the middle, in the plaid shirt."],
    images: [{ src: "img/archives/harding-grandchildren/hg-01.jpg", cap: "The Harding grandchildren on the steps" }] },
  { id: "cdc", year: 1946, dateLabel: "1946 \u2013 1948", title: "The Cataumet Dinghy Club Journal", kind: "Notebook",
    preface: ["Charlie Pratt kept the records of the Cataumet Dinghy Club in a pocket notebook \u2014 three summers of regattas, handicaps, blue and red pennants, and the fortunes of Snow White, Laviathan and Idiots Delight.",
      "It is written in a boy\u2019s hand in red ink for 1946 and 1947, and in pencil for 1948, where it stops mid-sentence. The notebook is also kept in the Living Room; here it sits in the record, in its place in time."],
    notebook: true, images: [{ src: "img/cdc/cdc-01.jpg" }, { src: "img/cdc/cdc-02.jpg" }, { src: "img/cdc/cdc-10.jpg" }] },
  { id: "buzzards1951", year: 1951, dateLabel: "July 8, 1951", title: "The Buzzards \u2014 Turning Marks", kind: "Chart",
    preface: ["A printed chart of Buzzards Bay from Wings Cove and Bird Island down to Cleveland Ledge, with the race buoys lettered A through T and a key beneath: Eustis Rock, Atkinson\u2019s Buoy at the entrance to Pocasset Harbor, the Southwest Ledge nuns, and special courses through Pocasset Harbor channel around Bassett\u2019s Island, leaving Hen and Chickens to starboard.",
      "Folded inside it is the race committee\u2019s own tally for the second race of July 8, 1951 \u2014 course, wind southwest, three starts at 4:05, 4:10 and 4:15, and then the fleet by number, name, skipper, finish and elapsed time. Thistle takes the Hs, and in the 110s Flying Cloud, sailed by a Pratt, comes in second."],
    images: [
      { src: "img/archives/buzzards-1951/bz-01.jpg", cap: "The chart, with the turning marks and their key" },
      { src: "img/archives/buzzards-1951/bz-02.jpg", cap: "Second race, July 8, 1951 \u2014 finishes and elapsed times" }] },
  { id: "society1954", year: 1954, dateLabel: "January 10, 1954", title: "Charlie Pratt in the Society Pages", kind: "Clipping",
    preface: ["A page from the Society section of the Boston Sunday Herald, surveying the Boston holiday debutante season.",
      "One of the photographs shows Charlie Pratt of Concord, then eighteen, at a holiday party."],
    images: [
      { src: "img/archives/society-1954/sp-01.jpg", cap: "Society, Section II \u2014 Boston Sunday Herald, January 10, 1954" },
      { src: "img/archives/society-1954/sp-02.jpg", cap: "\u201cNancy Stevens of Chestnut Hill and Charlie Pratt of Concord have fun at a holiday party\u201d" }] },
  { id: "racecommittee", year: 1950, dateLabel: "c. 1950 \u2013 1975", title: "Markings for a Sailing Race", kind: "Manuscript",
    preface: ["Two sheets of graph paper, folded and delivered by hand. The cover is addressed in a careful script to \u201cMr. Charles Pratt and kind-hearted Race Committee.\u201d",
      "Inside, the second sheet is filled edge to edge with columns of small hand-drawn marks \u2014 a private shorthand for a sailing race, each figure a boat, a heading, or a finish, set down in a system whose key has not survived."],
    images: [
      { src: "img/archives/race-committee/rc-01.jpg", cap: "\u201cMr. Charles Pratt and kind-hearted Race Committee \u2014 By Hand\u201d" },
      { src: "img/archives/race-committee/rc-02.jpg", cap: "Columns of hand-drawn marks, filling the sheet" }] },
  { id: "mystifyingmaps", year: 1974, dateLabel: "c. 1974", title: "Tim Pratt\u2019s Mystifying Maps", kind: "Maps",
    preface: ["Hand-drawn maps made by Tim Pratt at about eight years old, gathered behind a cover sheet reading \u201cThis is a Mystifying Map.\u201d",
      "They range from Cape Cod \u2014 with Cataumet marked \u201chome\u201d \u2014 to Rhode Island and two views of Brittany, and the cover still carries its asking price: 25 cents, crossed out and marked down to 15."],
    images: [
      { src: "img/archives/mystifying-maps/mm-01.jpg", cap: "\u201cThis is a Mystifying Map\u201d \u2014 the cover, priced 25\u00a2, reduced to 15\u00a2" },
      { src: "img/archives/mystifying-maps/mm-02.jpg", cap: "Cape Cod, with Cataumet marked \u201chome\u201d" },
      { src: "img/archives/mystifying-maps/mm-03.jpg", cap: "Rhode Island \u2014 Providence, Pawtucket and Narragansett Bay" },
      { src: "img/archives/mystifying-maps/mm-04.jpg", cap: "Brittany, from Brest to Nantes, with the Canal de Nantes \u00e0 Brest" },
      { src: "img/archives/mystifying-maps/mm-05.jpg", cap: "Brittany again \u2014 roads, rivers, a sun and a sailboat" }] },
  { id: "sarahtimart", year: 1969, dateLabel: "c. 1969 \u2013 1978", title: "Sarah and Tim Pratt: Childhood Drawings", kind: "Drawings",
    preface: ["Crayon and paint pictures made by Sarah and Tim Pratt as children at Beach Hollow.",
      "Several are gifts with the recipient lettered across the top \u2014 two of them addressed to \u201cAunty A,\u201d and one a get-well card for their father carrying a small handwritten poem about the misery of being sick in bed."],
    images: [
      { src: "img/archives/sarah-tim-art/st-01.jpg", cap: "\u201cTo Aunty ~ A. Luv Sarah Pratt\u201d \u2014 crayon" },
      { src: "img/archives/sarah-tim-art/st-02.jpg", cap: "A sailboat, in torn and mended paper" },
      { src: "img/archives/sarah-tim-art/st-03.jpg", cap: "\u201cTo: Aunty A\u201d \u2014 painted medallion, dated 1974" },
      { src: "img/archives/sarah-tim-art/st-04.jpg", cap: "Brown bear under a striped sky" },
      { src: "img/archives/sarah-tim-art/st-05.jpg", cap: "Mountains and sea, signed SMP" },
      { src: "img/archives/sarah-tim-art/st-06.jpg", cap: "\u201cTo Daddy \u2014 get well.\u201d With \u201cA Little Poem\u201d in pencil" }] },
  { id: "july4concert", year: 2002, dateLabel: "July 4, 2002", title: "4th of July Concert", kind: "Program",
    preface: ["An evening concert on the Mansfields\u2019 lawn at 200 Scraggy Neck Road, performed by members and friends of the Choir of Trinity Church, Boston, and conducted by Tim Russell and Peter L. Mansfield.",
      "The program ran from Randall Thompson\u2019s setting of Jefferson\u2019s words through Rodgers waltzes and Copland to a patriotic medley with an audience sing-along. Someone has written \u201cwash windows\u201d across the bottom of the cover in pencil."],
    images: [
      { src: "img/archives/july4-2002/j4-01.jpg", cap: "The cover \u2014 soloists, conductors, and a pencilled reminder" },
      { src: "img/archives/july4-2002/j4-02.jpg", cap: "The program and the list of performers" },
      { src: "img/archives/july4-2002/j4-03.jpg", cap: "Text of \u201cThe Testament of Freedom\u201d \u2014 words of Thomas Jefferson" },
      { src: "img/archives/july4-2002/j4-04.jpg", cap: "The audience sing-along sheet" }] },
  { id: "hardingboats", year: 2003, dateLabel: "c. 2003 \u2013 2004", title: "Doughdish and Stuart Knockabout Brochures", kind: "Brochures",
    preface: ["Sales brochures for two fiberglass reproductions of Herreshoff designs, both built by William G. Harding at 732 Mill Street in Marion: the Doughdish, a copy of N. G. Herreshoff\u2019s Herreshoff 12\u00bd of 1914, and the Stuart Knockabout, a copy of L. Francis Herreshoff\u2019s 28-foot sloop of 1932.",
      "The Knockabout brochure recounts how the original boat was found sitting idle in a boatyard in 1984, her plans identified, and reproductions begun in 1988."],
    images: [
      { src: "img/archives/harding-boats/hb-01.jpg", cap: "The Doughdish \u2014 cover, with sail and hull plans" },
      { src: "img/archives/harding-boats/hb-02.jpg", cap: "Doughdish history and specifications" },
      { src: "img/archives/harding-boats/hb-03.jpg", cap: "Doughdish features, options and standard colors" },
      { src: "img/archives/harding-boats/hb-04.jpg", cap: "Doughdish under sail" },
      { src: "img/archives/harding-boats/hb-05.jpg", cap: "The Stuart Knockabout \u2014 cover, with sail plan" },
      { src: "img/archives/harding-boats/hb-06.jpg", cap: "History and background \u2014 finding the original in 1984" },
      { src: "img/archives/harding-boats/hb-07.jpg", cap: "Lines, dimensions and a description of the boat" },
      { src: "img/archives/harding-boats/hb-08.jpg", cap: "The description continued, with photographs" }] },
  { id: "hurricanebob", year: 1991, dateLabel: "August 19, 1991", title: "Hurricane Bob", kind: "Photographs",
    preface: ["Hurricane Bob came ashore on the afternoon of August 19, 1991 as a Category 2 storm, crossing Block Island and Newport before driving a storm surge of ten to fifteen feet into Buzzards Bay, with Bourne among the hardest hit; it remains the last hurricane to make landfall in New England.",
      "These photographs were taken at Beach Hollow that day \u2014 the harbor running white, floats and docks torn loose, dinghies stranded on the lawn \u2014 as the water rose until it surrounded the house on every side. Beach Hollow survived thanks to the slight hill it is built on."],
    images: [
      { src: "img/archives/hurricane-bob/hb91-01.jpg", cap: "The harbor running white; the float torn loose against the bank" },
      { src: "img/archives/hurricane-bob/hb91-02.jpg", cap: "The grounds under water, branches down around the house" },
      { src: "img/archives/hurricane-bob/hb91-03.jpg", cap: "Recovering the boats from the flooded lawn" }] },
  { id: "artshow", year: 2000, dateLabel: "c. 2000 – 2014", title: "The Family Art Show", kind: "Drawings",
    preface: ["Drawings by the five cousins — Liza, Anna, Devin, Sam, and Ben — made for the family’s annual art show, a summer tradition in which the children set up a shop and sold their work to the assembled parents.",
      "Several still carry their hand-lettered asking prices in cents, and one, a pencil view of the shoreline with a moored boat and a swimmer, is captioned “A Cataumet Life for Me!”"],
    images: [
      { src: "img/archives/art-show/art-01.jpg" }, { src: "img/archives/art-show/art-02.jpg" },
      { src: "img/archives/art-show/art-03.jpg" }, { src: "img/archives/art-show/art-04.jpg" },
      { src: "img/archives/art-show/art-05.jpg" }, { src: "img/archives/art-show/art-06.jpg" },
      { src: "img/archives/art-show/art-07.jpg" }, { src: "img/archives/art-show/art-08.jpg" },
      { src: "img/archives/art-show/art-09.jpg" }, { src: "img/archives/art-show/art-10.jpg" },
      { src: "img/archives/art-show/art-11.jpg" }, { src: "img/archives/art-show/art-12.jpg" },
      { src: "img/archives/art-show/art-13.jpg" }] }
];

/* ---------- a plate that falls back to a hatched placeholder ---------- */
function ArchPlate({ src, alt, className }) {
  const [bad, setBad] = useStateAr(!src);
  const [ori, setOri] = useStateAr("");
  const onLoad = (e) => {
    const t = e.target, r = t.naturalWidth / t.naturalHeight;
    setOri(r > 1.12 ? " is-landscape" : r < 0.9 ? " is-portrait" : " is-square");
  };
  if (bad || !src) {
    return (
      <div className={"arch-plate is-empty " + (className || "")} aria-label="Awaiting document scan">
        <span className="arch-plate-mark">no scan</span>
      </div>);
  }
  return <img className={"arch-plate " + (className || "") + ori} src={src} alt={alt || ""} onLoad={onLoad} onError={() => setBad(true)} />;
}

/* ---------- one exhibit on the spine ---------- */
function ArchExhibit({ ex, index, side, gap, onOpen }) {
  const ref = useRefAr(null);
  const [seen, setSeen] = useStateAr(false);
  useEffectAr(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const stack = Math.min(ex.images.length, 3);
  return (
    <div ref={ref} className={"arch-row side-" + side + (seen ? " in" : "")} style={{ marginTop: gap + "px" }}>
      <div className="arch-tie" />
      <div className="arch-rivet"><span className="arch-rivet-year">{ex.year}</span></div>
      <button className="arch-card" onClick={() => onOpen(ex)}>
        <div className={"arch-stack depth-" + stack}>
          {stack > 2 && <span className="arch-leaf leaf-3" />}
          {stack > 1 && <span className="arch-leaf leaf-2" />}
          <div className="arch-mat">
            <ArchPlate src={ex.images[0] && ex.images[0].src} alt={ex.title} />
          </div>
        </div>
        <div className="arch-label">
          <div className="arch-label-top">
            <span className="arch-no">Exhibit No. {String(index + 1).padStart(2, "0")}</span>
            <span className="arch-kind">{ex.kind}</span>
          </div>
          <div className="arch-ttl">{ex.title}</div>
          <div className="arch-date">{ex.dateLabel}
            <span className="arch-pages">{ex.images.length} {ex.images.length === 1 ? "page" : "pages"}</span>
          </div>
        </div>
      </button>
    </div>);
}

/* ---------- the exhibit case (popup) ---------- */
function ArchCase({ ex, index, onClose }) {
  const [i, setI] = useStateAr(0);
  const [zoom, setZoom] = useStateAr(null); // null | {x,y}
  const imgs = ex.images.length ? ex.images : [{}];
  const clamp = (n) => Math.max(0, Math.min(imgs.length - 1, n));

  useEffectAr(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { zoom ? setZoom(null) : onClose(); }
      if (e.key === "ArrowRight") setI((v) => clamp(v + 1));
      if (e.key === "ArrowLeft") setI((v) => clamp(v - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom, imgs.length]);

  // touch-friendly magnify: tap the document to zoom in on that spot, tap again to release
  const tapZoom = (e) => {
    if (zoom) { setZoom(null); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setZoom({ x, y });
  };

  const cur = imgs[i] || {};
  return ReactDOM.createPortal(
    <div className="arch-case-wrap arch-portal" role="dialog" aria-modal="true" aria-label={ex.title} onClick={onClose}>
      <div className={"arch-case" + (ex.notebook ? " is-notebook" : "")} onClick={(e) => e.stopPropagation()}>
        <button className="arch-close" onClick={onClose} aria-label="Close the case">&times;</button>
        <header className="arch-case-hd">
          <span className="arch-case-no">Exhibit No. {String(index + 1).padStart(2, "0")}</span>
          <h3>{ex.title}</h3>
          <span className="arch-case-meta">{ex.dateLabel} <em>&middot;</em> {ex.kind}{!ex.notebook && imgs.length > 1 && <React.Fragment> <em>&middot;</em> page {i + 1} of {imgs.length}</React.Fragment>}</span>
        </header>
        <div className="arch-case-body">
          <div className="arch-case-text">
            {ex.preface.map((p, k) => <p key={k}>{p}</p>)}
          </div>
          {ex.notebook ?
          <div className="arch-notebook">
            <CDCNotebook />
          </div> :
          <div className="arch-case-view">
            <div className={"arch-desk" + (zoom ? " zoomed" : "")} onClick={tapZoom}>
              <ArchPlate
                src={cur.src}
                alt={ex.title + " \u2014 page " + (i + 1)}
                className="arch-desk-img" />
              {zoom &&
              <div className="arch-loupe" style={{ backgroundImage: cur.src ? `url("${cur.src}")` : "none", backgroundPosition: `${zoom.x}% ${zoom.y}%` }} />
              }
              <span className="arch-zoom-hint">{zoom ? "tap to release" : "tap to magnify"}</span>
            </div>
            <div className="arch-rail">
              <button className="arch-step" onClick={() => setI(clamp(i - 1))} disabled={i === 0} aria-label="Previous page">&larr;</button>
              <div className="arch-thumbs">
                {imgs.map((im, k) =>
                <button key={k} className={"arch-thumb" + (k === i ? " on" : "")} onClick={() => { setI(k); setZoom(null); }} aria-label={"Page " + (k + 1)}>
                    <ArchPlate src={im.src} alt="" />
                    <span>{k + 1}</span>
                  </button>
                )}
              </div>
              <button className="arch-step" onClick={() => setI(clamp(i + 1))} disabled={i === imgs.length - 1} aria-label="Next page">&rarr;</button>
            </div>
            {cur.cap && <div className="arch-caption">{cur.cap}</div>}
          </div>
          }
        </div>
      </div>
    </div>, document.body);
}

/* ---------- the section ---------- */
function ArchivesSection({ mood = "vault" }) {
  const [open, setOpen] = useStateAr(null);
  useEffectAr(() => {
    document.documentElement.setAttribute("data-arch", mood);
    return () => document.documentElement.removeAttribute("data-arch");
  }, [mood]);

  const list = [...ARCHIVE_EXHIBITS].sort((a, b) => a.year - b.year);
  const span = list.length ? list[0].year + "\u2013" + list[list.length - 1].year : "";

  const rows = [];
  let prevYear = null, prevDecade = null;
  list.forEach((ex, n) => {
    const gap = prevYear === null ? 0 : Math.max(64, Math.min(240, (ex.year - prevYear) * 8));
    const decade = Math.floor(ex.year / 10) * 10;
    if (decade !== prevDecade) {
      rows.push(
        <div className="arch-decade" key={"d" + decade} style={{ marginTop: (prevYear === null ? 0 : Math.round(gap / 2)) + "px" }}>
          <span>{decade}s</span>
        </div>);
    }
    rows.push(
      <ArchExhibit
        key={ex.id}
        ex={ex}
        index={n}
        side={n % 2 === 0 ? "left" : "right"}
        gap={decade !== prevDecade ? Math.round(gap / 2) : gap}
        onOpen={setOpen} />);
    prevYear = ex.year; prevDecade = decade;
  });

  const openIndex = open ? list.findIndex((e) => e.id === open.id) : -1;

  return (
    <section className="section archives" data-screen-label="The Archives">
      <div className="arch-head">
        <h2>The Archives</h2>
        <div className="sub">{list.length} exhibits <em>&middot;</em> {span}</div>
      </div>
      <div className="arch-spine-wrap">
        <div className="arch-spine" />
        {rows}
        <div className="arch-spine-end"><span>present day</span></div>
      </div>
      {open && <ArchCase ex={open} index={openIndex} onClose={() => setOpen(null)} />}
    </section>);
}

Object.assign(window, { ArchivesSection, ARCHIVE_EXHIBITS });

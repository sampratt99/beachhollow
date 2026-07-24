// cdc-notebook.jsx — The Cataumet Dinghy Club flip-through journal.
// A cover + 18 transcribed pages of Charlie Pratt's 1946–48 racing log.
const { useState: useStateCDC, useRef: useRefCDC } = React;

// era → ink color of the transcription (matches the notebook: red ink '46–'47, pencil '48)
const CDC_INK = { "1946": "#7c2f27", "1947": "#7c2f27", "1948": "#40403c" };

// page 0 is the cover. pages carry: notebook page no., year tab, optional heading, paragraphs.
const CDC_PAGES = [
  { src: "img/cdc/cdc-01.jpg", cover: true },
  { src: "img/cdc/cdc-02.jpg", page: 1, year: "1946", head: "The C.D.C.",
    paras: ["In the first year of the club the response was excellent. 10 boats entered the annual regatta, while in the extra races that were held in the Childrens Hospital week the response was as good or better.",
      "The winner of the Regatta was Dick Carter in Laviathan. There was a tie for second place, but Idiots Delight, sailed be Nick and Toby Baker won out over Dave Cabot, who sailed a Dyer Dink, in the toss."] },
  { src: "img/cdc/cdc-03.jpg", page: 2, year: "1946",
    paras: ["Small BLUE flags were given to the winners in each race, and RED ones to those who finished second. A large BLUE flag with the letters C.D.C. on it was given to the winner of the Regatta, while yellow and red flags lettered the same way were presented to the third place & second place winners respectively.",
      "The races were handicapped by John Pratt, and the buoys supplied by Mr. G.P. Winsor.",
      "The races went"] },
  { src: "img/cdc/cdc-04.jpg", page: 3, year: "1946",
    paras: ["off well, though the air was fluky, and dropping below that in the second race, rising to moderate for the third race, held the next day.",
      "In the first race Dink 18 won, being sailed by David Cabot, who won third place. 4 seconds on it's heels came Dink 52, manned by Ned Johnson. The Loafer, sailed by Billy Russell came in third, after going once around the course. It was followed in by the regatta winner, Dick Carter, who in turn gave way to Nick Baker in Idiots Delight. Carter"] },
  { src: "img/cdc/cdc-05.jpg", page: 4, year: "1946",
    paras: ["sailed Laviathan. 6th place was taken by a Dyer Dhow, as was the fifth spot, which was abely manned by Ned Weld. Teddy Bear, sailed by P. Partridge came in seventh, after going \u00BD course. 8th was Snow White, with Pat Pratt sailing, and Tippy Tim with Far Laidlaw at the helm, groaned in a long last, so late that it's time could not be taken.",
      "Idiots Delight, this time manned by Toby Baker, took the second"] },
  { src: "img/cdc/cdc-06.jpg", page: 5, year: "1946",
    paras: ["race, with the other Dhow, Puffin (N. Weld) slipped in 18 seconds later for second place. Dicky Carters Laviathan came up to third place, while Peter Partridge and Teddy Bear took fourth, moving up from seventh. Dink 52 dropped back to fifth, with Dink 18 trailing it by a minute. Snow White moved up to seventh, and Loafer, this time sailed by Nick Baker, dropped back to eighth place from it's secure third. Tippy Tim neglected finishing"] },
  { src: "img/cdc/cdc-07.jpg", page: 6, year: "1946",
    paras: ["The third race was taken by John Pratt in Snow White, which had risen to seventh place from eighth the race before. Laviathan took second and Ned Weld in Puffin third. Dink 18, took fourth, Idiots Delight fifth. Then came Teddy Bear with 6th, and Dink 52 came in 7th, 2 minutes and 10 seconds behind Dink 18 which took fourth. The Dinks went 1\u00BD times as far as the other boats. X took eighth place, the new entry being sailed"] },
  { src: "img/cdc/cdc-08.jpg", page: 7, year: "1946",
    paras: ["by Synthia Clare. Loafer finished last, and our old friend Tippy Tim did not race.",
      "Laviathan won with 21 points, sailed all the way by Dick Carter. 19 points and a flip got Nick and Toby Baker second place, and Dave Cabots Dink 18 got 19 points, and the wrong side of the coin for third. Puffin, too, got 19 points but it didn't win enough races, or come close enough, and it got fourth place. 16 points was all Dink 52 needed for fifth place"] },
  { src: "img/cdc/cdc-09.jpg", page: 8, year: "1946",
    paras: ["and it took Snow White only 14 for 6th place. Teddy Bear got seventh place with only 13 points, and Loafer took eighth with only 10 points on hand. X, after only one race, took ninth place, but had just 2 points. Tippy Tim, after starting twice, only finishing once, and not ever being timed wound up last with one point!!"],
    sign: "C.P." },
  { src: "img/cdc/cdc-10.jpg", page: 9, year: "1947", head: "1947",
    paras: ["This year we only had a few boats, and it was not as satasfactory as could be wished.",
      "We had the regatta with a dollar fee for the Childrens Hospital Week. 6 boats paid, one did not wish to race, one had moved to new ports the year before, and two had been disabled, while one more could not race for other reasons. This should leave only five, but one of the 6 which paid did not race, and was new; while two others were"] },
  { src: "img/cdc/cdc-11.jpg", page: 10, year: "1947",
    paras: ["new. This leaves out 2 boats which are unaccounted for. One, Ned Johnsons Dink was out of the water, and so was Laviathan.",
      "Those which could not race were Loafer, Laviathan, Dink 52, Dink 18, Idiots Delight, and X. A boat belonging to the Wheelers paid, but didn't race, while Bashfull, belonging to a Mr. Blackmur, and Goon, Bright, were the extras. The Wheelers boat incedentally, was Dingo",
      "The first race was one by C. Pratt in Snow White. Bashfull"] },
  { src: "img/cdc/cdc-12.jpg", page: 11, year: "1947",
    paras: ["came in second, Teddy Bear third, and Puffin fourth. Goon came in fifth.",
      "The second race was won by Peter Partridge in Teddy Bear. Goon finished second, and was sailed by M. Weld, as she was in the first race. Third was Ned Weld in Puffin, fourth Bashfull, now being sailed by John Carter, and having been sailed by Dick Carter in the race before. Snow White, with a mad skipper, for the race was to be counted double, came in last."] },
  { src: "img/cdc/cdc-13.jpg", page: 12, year: "1947",
    paras: ["Snow White and Teddy Bear got blue pennants for winning separate races, and red ones were given to Bashfull and Goon. Peter Partridge and Teddy Bear also copped a big blue flag, lettered C.D.R, for winning the caboodle with 13\u00BD points while Molly Weld proudly displayed here C.D.R lettered red flag, for she won second place with 9 points. Bashfull got third place with 8 points, and Ned Weld got gypped"] },
  { src: "img/cdc/cdc-14.jpg", page: 13, year: "1947",
    paras: ["again. He also had eight points, but he didn't have a second, while Bashfull did. Poor old Snow White came in last, by merit of her loss, which was doubled. The year before she only got sixth place \u2014 but there were 10 boats then (nine boats raced all the races, by averages)",
      "1947 was a doubtful season, I am afraid, and it's records are not so good as they might be, but we all hope for a better 48!"],
    sign: "C.P." },
  { src: "img/cdc/cdc-15.jpg", page: 14, year: "1948", head: "1948 \u00B7 Details",
    paras: ["Race winners were given small Blue flags with C's \u2014 second place takers got red flags marked the same way, and third spot holders yellow flags resembling in marking the other two.",
      "There were 5 dhows, so the winner of a private series contained in the Regattas got a left over silver mug.",
      "The regatta winner"] },
  { src: "img/cdc/cdc-16.jpg", page: 15, year: "1948",
    paras: ["got a BLUE flag lettered CDR, the second place taker a RED flag, lettered the same as the BLUE. The yellow flag for the person who took third was lettered CDR too.",
      "FIRST RACE.",
      "After a trial heat the first race was sailed. Tim Russell sailed the Snow White to beat the record turnout of ten boats. Tobey Baker sailed his dhow, Idiots Delight across the line second, beating Crab, sailed by Mrs."] },
  { src: "img/cdc/cdc-17.jpg", page: 16, year: "1948",
    paras: ["Jones, easily. Her margin over CUA, sailed by V. Claire, was not so great. The CUA used to be X. Goon, the second Dhow, sailed by N Weld came in next, down in 5th place. T. Baker beat him in by over 7 min. Lolly Pop, another Dhow came over next, 42 seconds later. 6 minutes later another Dhow, belonging to the Perrins, sailed by B. Russell crossed. The last Dhow, Puffin M. Weld skippered finished next, shortly followed by Teddy Bear."] },
  { src: "img/cdc/cdc-18.jpg", page: 17, year: "1948",
    paras: ["After trying valiantly D. Shearers Doodlebug gave up trying to finish. It was sailed this race by W. Baker.",
      "The Dhows traversed the triangular course 3 times, and the rest 2ce; except for Doodle Bug which didn't get around even 1ce. It, however, was expected to sail once around.",
      "SECOND RACE.",
      "Valerie Claire won this one easily, in CUA. Charlie Pratt sailed across the line 3 min later, in Snow White,"] },
  { src: "img/cdc/cdc-19.jpg", page: 18, year: "1948",
    paras: ["and Teddy Bear"], last: true }
];

function CDCNotebook({ onOpenImage }) {
  const [idx, setIdx] = useStateCDC(0);
  const [turning, setTurning] = useStateCDC(null);   // null | { from, to, dir }
  const busy = useRefCDC(false);
  const endT = useRefCDC(null);

  const finish = (to) => {
    clearTimeout(endT.current);
    setIdx(to);
    setTurning(null);
    busy.current = false;
  };

  const go = (dir) => {
    if (busy.current) return;
    const to = idx + dir;
    if (to < 0 || to >= CDC_PAGES.length) return;
    busy.current = true;
    setTurning({ from: idx, to, dir });
    clearTimeout(endT.current);
    endT.current = setTimeout(() => finish(to), 1300);  // safety net if onAnimationEnd never fires
  };

  const jump = (i) => {
    if (busy.current || i === idx) return;
    setIdx(i);
  };

  const openImg = (pg) => onOpenImage && onOpenImage({ src: pg.src, label: "The C.D.C. \u2014 " + (pg.year || ""), caption: pg.page ? "Page " + pg.page + " of Charlie Pratt\u2019s notebook" : "The C.D.C. notebook, cover" });

  // A spread is two facing leaves: Lpage = the photograph, Rpage = the transcription.
  const photoHalf = (i) => {
    const pg = CDC_PAGES[i];
    return (
      <div className="cdc-page cdc-page-photo">
        <button className="cdc-photo" onClick={() => openImg(pg)} aria-label="Enlarge this page">
          <img src={pg.src} alt={"Notebook page " + pg.page} />
        </button>
      </div>);
  };
  const textHalf = (i) => {
    const pg = CDC_PAGES[i];
    const pink = pg.year ? CDC_INK[pg.year] : "#40403c";
    return (
      <div className="cdc-page cdc-page-text" style={{ "--ink": pink }}>
        <div className="cdc-text-inner">
          {pg.head && <div className="cdc-head">{pg.head}</div>}
          {pg.paras.map((tx, j) => {
            const heading = /^[A-Z. ]+RACE\.$/.test(tx.trim());
            return heading ? <p key={j} className="cdc-race">{tx}</p> : <p key={j}>{tx}</p>;
          })}
          {pg.sign && <div className="cdc-sign">{pg.sign}</div>}
          {pg.last && <div className="cdc-endnote">&mdash; the record ends here &mdash;</div>}
        </div>
      </div>);
  };
  const coverHalf = () => (
    <div className="cdc-page cdc-page-cover" onClick={() => go(1)} role="button" aria-label="Open the notebook">
      <img src={CDC_PAGES[0].src} alt="The C.D.C. pocket notebook, cover" />
      {idx === 0 && !turning && <span className="cdc-open-hint">Open the notebook &rarr;</span>}
    </div>);
  const Lpage = (i) => (i === 0 ? <div className="cdc-page cdc-page-blank" /> : photoHalf(i));
  const Rpage = (i) => (i === 0 ? coverHalf() : textHalf(i));

  const p = CDC_PAGES[idx];
  const atStart = idx === 0, atEnd = idx === CDC_PAGES.length - 1;
  const t = turning;

  // The turning leaf has two faces. Forward: the right page folds left, its back
  // (the next photograph) landing on the left. Backward: the left page unfolds right.
  let leftUnder = null, rightUnder = null, faceFront = null, faceBack = null;
  if (t) {
    if (t.dir > 0) {
      leftUnder = Lpage(t.from); rightUnder = Rpage(t.to);
      faceFront = Rpage(t.from); faceBack = Lpage(t.to);
    } else {
      leftUnder = Lpage(t.to); rightUnder = Rpage(t.from);
      faceFront = Lpage(t.from); faceBack = Rpage(t.to);
    }
  }

  return (
    <section className="cdc">
      <h3 className="cdc-title">The Cataumet Dinghy Club <span className="cdc-title-date">1946&ndash;1948</span></h3>
      <div className="cdc-layout">
        <aside className="cdc-preface">
          <p>In the summer of 1946, eleven-year-old Charlie Pratt appointed himself historian of the Cataumet Dinghy Club &mdash; the &ldquo;C.D.C.,&rdquo; inscribed on the cover of this pocket memo book with a dedication borrowed from the Psalms: <em>&ldquo;for those that go down to the sea in dinghys.&rdquo;</em></p>
          <p>The club was a children&rsquo;s racing fleet on the waters off Scraggy Neck: Dyer Dinks and Dyer Dhows crewed by the Pratts and their summer neighbors &mdash; the Cabots, Welds, Bakers, Carters, Russells, and Partridges &mdash; with boats bearing names like <em>Snow White</em>, <em>Idiots Delight</em>, <em>Teddy Bear</em>, <em>Puffin</em>, and the perpetually last-place <em>Tippy Tim</em>. Entry fees went to Children&rsquo;s Hospital Week, race marks were supplied by Mr. G.P. Winsor of the family&rsquo;s Winsor side, and the handicapping fell to Charlie&rsquo;s older brother John, then fifteen. Winners took home small blue flags; a large blue flag lettered with the club&rsquo;s initials went to the regatta champion.</p>
        </aside>

        <div className="cdc-book-wrap">
          <div className="cdc-book">
            <div className={`cdc-stage${t ? " turning" : ""}`}>
              <div className="cdc-half cdc-half-left">{t ? leftUnder : Lpage(idx)}</div>
              <div className="cdc-half cdc-half-right">{t ? rightUnder : Rpage(idx)}</div>
              {t &&
              <div
                className={`cdc-leaf cdc-leaf-${t.dir > 0 ? "next" : "prev"}`}
                onAnimationEnd={() => finish(t.to)}>
                <div className="cdc-face cdc-face-front">{faceFront}</div>
                <div className="cdc-face cdc-face-back">{faceBack}</div>
              </div>
              }
              <div className="cdc-spine" aria-hidden="true" />
            </div>
          </div>

          <div className="cdc-controls">
            <button className="cdc-nav" onClick={() => go(-1)} disabled={atStart}>&larr; Prev</button>
            <select className="cdc-jump" value={idx} onChange={(e) => jump(+e.target.value)} aria-label="Jump to a page">
              <option value={0}>Cover</option>
              {CDC_PAGES.slice(1).map((pg, k) =>
              <option key={k} value={k + 1}>Page {pg.page} of 18</option>
              )}
            </select>
            <button className="cdc-nav" onClick={() => go(1)} disabled={atEnd}>Next &rarr;</button>
          </div>
        </div>
      </div>
    </section>);
}

Object.assign(window, { CDCNotebook });

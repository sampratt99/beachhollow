// sections.jsx — the four museum sections + the room dataset

/* ───────── POEM DATA ─────────
   Charles W. Pratt's poems about Cape Cod, keyed to room id.
   Each poem may have multiple stanzas (paginated in the UI).
   ──────────────────────────── */
const POEMS = {
  verandah: [
  {
    title: "The Verandah",
    author: "Charles W. Pratt",
    source: "From the Box Marked Some Are Missing",
    stanzas: [
    [
    "From a neighbor\u2019s house, my daughter\u2019s laughter carries",
    "Over the darkening water, and the deeper",
    "Tones of the boy I tell her she\u2019ll someday marry,",
    "Though she tells me she\u2019s known him forever,",
    "No chance of romance, while solitary",
    "On the verandah I watch the Necco-wafer-",
    "Pink sun sink (oh, sentimental hour)",
    "And from boat to boat the wrinkled water hurry",
    "Whispering Temporary, temporary."],

    [
    "Full moon high tide, the harbor brimful, quivering.",
    "The evening quickens with the passionate cries",
    "Of children, Come on, come on, and Coming, coming,",
    "To kick the can or catching fireflies",
    "Or lighting firecrackers on a string",
    "To throw them from a float and get a rise",
    "From pogies and dark watchers-from-verandahs,",
    "Who bark a few clich\u00e9s about the young",
    "And then subside, ashamed, remembering."],

    [
    "My mother had a sort of swinging divan",
    "On which she glided through decades of summers",
    "On the verandah, out of the mad-dog sun.",
    "From it one day she watched her youngest plummet",
    "Down from the sky like an angel heaved from heaven",
    "Or sun-singed Icarus plunging from his summit.",
    "Silent I fell\u2014into a fortunate privet.",
    "Silent she glided. The roof I knew forbidden,",
    "And I knew myself neither condemned nor forgiven."],

    [
    "No running on the pier or horseplay on the float;",
    "An hour after meals before you swim;",
    "Bait your own hook; no standing up in rowboats;",
    "Never half-hitch the main sheet on the wind;",
    "Voices carry over water, so don\u2019t shout.",
    "Such were the laws, sensible and simple,",
    "And from verandahs on the harbor\u2019s rim",
    "Binoculars kept every child in sight",
    "And registered what we did wrong or right."],

    [
    "All day on the verandah my mother swayed",
    "Like a sailboat from its mooring swaying,",
    "Watching the sunlit stage on which we played",
    "(Darkness lurking always in the wings,",
    "For shimmering surfaces and friends betray)",
    "And finding cause for praise in everything",
    "But outboards, barking dogs, and children whining.",
    "So with the easy tether of her gaze",
    "She moored us in the casual drift of days."],

    [
    "Sunset verandahs? Cocktails and philandering?",
    "Not on this one, since I can remember.",
    "Pandering, yes; verandah-sitters scanned",
    "The stars and brought my wife and me together",
    "One Sunday afternoon on the verandah.",
    "A nice girl, a nice boy, and nearly neighbors,",
    "You might have thought that we\u2019d been friends forever",
    "As we drank iced tea and shared a tuna sandwich",
    "And began to ponder what our fates had planned."],

    [
    "Night and day on the verandah, Love,",
    "We hear the foghorn sounding from the Bay:",
    "A mourning dove, you say, a warning dove,",
    "Dark undertone to our complacent days.",
    "What does it mourn, what does it warn us of,",
    "Alone there in the middle of the waves,",
    "Unmoving center of their mirrored maze,",
    "Until our thoughts and dreams seem woven of",
    "That sound as lonely as the loss of love."],

    [
    "A summer house: a house of many rooms",
    "Where the dead, the living and the still unborn",
    "Mingle like jigsaw-puzzle pieces from",
    "The box marked Some are missing that entertained",
    "Our family through the annual three-day storm.",
    "They brush against each other at each turning,",
    "Presence familiar and unknown,",
    "And on the verandah now a shadowy form",
    "Seining for ghosts with his loose nets of rhyme."]]


  },
  {
    title: "Great Blue at Dusk",
    author: "Charles W. Pratt",
    source: "Great Blue",
    stanzas: [[
    "Standing still watching",
    "A great blue heron",
    "Standing still watching",
    "Getting no richer",
    "Getting no poorer",
    "Getting no fatter",
    "Getting no dinner",
    "What are we doing",
    "Still standing watching",
    "Getting no bluer",
    "Getting no greyer",
    "Getting no wiser",
    "Standing still watching"]]

  },
  {
    title: "Four Rusty Rings",
    author: "Kerrin Pratt",
    source: "Christmas Poem 2020 \u2014 for Devin, Sam, and Ben",
    image: "rusty-rings-min.jpg",
    stanzas: [[
    "Four rusty rings.",
    "Two sets of swings.",
    "Two generations.",
    "Phantom children",
    "swinging endlessly,",
    "propelled by weary, grateful,",
    "sun-drenched parents,",
    "coaxing a smile from a half-awakened child",
    "after an afternoon nap,",
    "drips of popsicle sliding down an arm,",
    "drying on a well-worn seat.",
    "",
    "Giggles.",
    "Tickled toes.",
    "\u201cPeek-a-boo!\u201d",
    "The sing-song of metal on metal\u2014",
    "the soundtrack",
    "to childhood.",
    "",
    "A Little Tikes throne, bright red,",
    "swinging freely,",
    "not a care in the world,",
    "securely latched in place,",
    "squealing, \u201cHigher! Higher!\u201d",
    "Suspended in air.",
    "Suspended in time.",
    "",
    "A Great Blue Heron calls from the shore.",
    "The ghosts of Cataumet.",
    "All good ghosts."]]

  }],

  lawn: [
  {
    title: "Driving to Cape Cod",
    author: "Charles W. Pratt",
    source: "In The Orchard (1986)",
    stanzas: [
    [
    "Summers, when he drove us to Cape Cod,",
    "My father missed red lights, abruptly stopped",
    "For green. His eyes kept wandering from the road:",
    "He’d see a heron stoic in a bog,",
    "A fold of field, a woods, pronounce them good;",
    "Converse with my mother till his foot forgot",
    "The pressure of progress and the old coupe slowed—"],

    [
    "Thirty-five, thirty . . . We itched, but Father knew",
    "We had all summer to spend beside the point,",
    "Stopped at a slow green light. He’s dead now,",
    "And caught between cars on the Interstate, intent",
    "On a strip of macadam laid down like the Law,",
    "So much attention focussed on accident,",
    "How can his children see the things he saw?"]]


  },
  {
    title: "Oh, Say Can You See",
    author: "Charles W. Pratt",
    source: "From the Box Marked Some Are Missing",
    stanzas: [
    [
    "This morning we walked the beach, the dog and I,",
    "A morning so still that everything on the horizon",
    "Floated on air like the new high-speed trains: islands, boats,",
    "The lighthouse\u2019s admonishing finger in the bay.",
    "And isn\u2019t it so, I wondered, that nothing truly touches,",
    "Not ship and water, not lover and lover, not neutron and protons,",
    "As the dog bounded after the skitter of plovers in air",
    "Or swam towards mergansers serenely steaming away,",
    "Her pleasures all in the chase, since never, never,",
    "Could she dream to catch one."],

    [
    "As we walked the long curve",
    "Of the beach, over the rubble of stones, I thought again,",
    "As so often, of a beach in Ireland where years ago",
    "I wandered away from my wife and our children",
    "(They were sitting legs out in the sand, and we\u2019d formed the bodies",
    "Of racing cars over them: Vroom! Vroom! they cried as I vanished)",
    "To clamber a rocky headland in search of the curlews",
    "Yeats had reproved in a poem\u2014and find them,",
    "The long downward curve of their beaks, their broken calls",
    "Fading across the waves as they flew from me, symbols in Yeats",
    "Of unfulfilled, unappeasable longing."],

    [
    "And I came back again in memory",
    "To the racing cars gone, wife and children gone,",
    "Myself gone with them\u2014carried off as in some Irish myth",
    "To T\u00eer na n\u00d3g, the country of the young.",
    "",
    "What are we all but fictions?"],

    [
    "Tonight the whole neighborhood gathered for the first night game",
    "In the history of Thomas T. Tree stadium, brothers and sisters,",
    "Parents, grandparents; hands over hearts we sang",
    "\u201cThe Star-spangled Banner,\u201d faltering only in places,",
    "Then played nine innings of laughter and arguments,",
    "With an umpire whose allegiance was transparently not to truth",
    "But to beautiful symmetry, a tie game right to the end.",
    "Floodlights glittered in the eyes of the children up past their bedtimes",
    "As we drove a whiffleball into the stars or the Tree",
    "Or missed it with a mighty blow, seeing the pitch only",
    "In retrospect, when the catcher was holding the ball.",
    "From across the harbor, Roman candles left over from the Fourth of July",
    "Spattered the dark like applause."]]


  }],

  dock: [
  {
    title: "The Pleasure of Summer Light",
    author: "Charles W. Pratt",
    source: "From the Box Marked Some Are Missing",
    stanzas: [[
    "Over the white insouciance of yachts",
    "like confetti on the water and the wide bright arcs",
    "of waterskiers, over the mudflat clammers,",
    "beachliers, porchsitters, grasscutters, over the bark-",
    "ing dogs, the radio racket, the pock pop smack",
    "of balls big and small, over the kites and the cookouts,",
    "the gardeners bent to their lettuce, the snoozers in hammocks,",
    "over the baby-blue tug with its coalbarge out by",
    "the lighthouse, the children splashing in shallows, the joggers",
    "and bicycle riders, over the rotary traffic",
    "of minnows under the caucusing terns, and over",
    "the cormorant stretching, stretching its long black neck",
    "and lugging itself from the water over the white",
    "insouciance of yachts, flies the old biplane,",
    "Experience the Pleasure of Summer Light",
    "trailing behind like a comic strip speech balloon."]]

  },
  {
    title: "Holding My Breath",
    author: "Charles W. Pratt",
    source: "Great Blue",
    stanzas: [
    [
    "It was a favorite aunt who used to tell",
    "How, when I learned to swim, I\u2019d cry out",
    "To the attendant angels on the float,",
    "\u201cGoing undah now,\u201d and disappear",
    "For as long as I could hold my breath,",
    "Then breach spouting: call me Moby Dick."],

    [
    "She\u2019s gone under now, and all her memories.",
    "She won\u2019t come up at sunset on the porch",
    "To suck the orange slice from her old-fashioned,",
    "Or cross-stitch dresses for the German dolls",
    "Ranged in a glass-front case for neighbor children\u2014",
    "She had none\u2014to visit. Where are they?"],

    [
    "Bedtime. I pull the covers up and murmur",
    "(So my attendant angel doesn\u2019t hear),",
    "\u201cGoing undah now.\u201d"]]


  }]

};

/* ───────── ROOM DATA (all placeholders) ───────── */
const ROOMS = [
// Grounds — outdoor rooms (clickable on the site plan)
{ id: "verandah", num: "00", name: "The Verandah", floor: "Grounds", dims: "wraps the NW corner", exposure: "Northwest · faces the bay" },
{ id: "dock", num: "0D", name: "The Waterfront", floor: "Grounds", dims: "dock & shoreline", exposure: "Northwest · Red Brook Harbor" },
{ id: "lawn", num: "0L", name: "The Lawn", floor: "Grounds", dims: "encircles the house", exposure: "All sides" },

// First floor — common rooms
{ id: "kitchen", num: "01", name: "The Kitchen", floor: "First", dims: "20'-0\" × 16'-0\"", exposure: "North-facing" },
{ id: "dining", num: "02", name: "The Dining Room", floor: "First", dims: "24'-0\" × 16'-0\"", exposure: "North & east" },
{ id: "living", num: "03", name: "The Living Room", floor: "First", dims: "29'-0\" × 22'-0\"", exposure: "South-facing" },
{ id: "study", num: "04", name: "The Study", floor: "First", dims: "14'-0\" × 22'-0\"", exposure: "East-facing" },
{ id: "hall", num: "05", name: "The Front Hall", floor: "First", dims: "14'-0\" × 20'-0\"", exposure: "West-facing" },
{ id: "porch", num: "06", name: "The Sun Porch", floor: "First", dims: "22'-0\" × 4'-0\"", exposure: "South-facing" },
{ id: "mudroom", num: "07", name: "The Mudroom", floor: "First", dims: "12'-0\" × 9'-0\"", exposure: "North-facing" },
{ id: "pantry", num: "08", name: "The Pantry", floor: "First", dims: "10'-0\" × 9'-0\"", exposure: "Interior" },
{ id: "powder", num: "09", name: "The W.C.", floor: "First", dims: "8'-0\" × 6'-0\"", exposure: "Interior" },
{ id: "fbed-stair", num: "0A", name: "The Back Stair Bedroom", floor: "First", dims: "14'-0\" × 10'-0\"", exposure: "East-facing" },
{ id: "fbed-east", num: "0B", name: "The East Bedroom", floor: "First", dims: "12'-0\" × 10'-0\"", exposure: "East-facing" },
{ id: "fbed-side", num: "0C", name: "The Side-Porch Bedroom", floor: "First", dims: "16'-0\" × 14'-0\"", exposure: "South & east" },
{ id: "backhall", num: "0E", name: "The Back Hall", floor: "First", dims: "—", exposure: "Interior · the working spine of the house" },

// Second floor — 9 bedrooms + 2 baths
{ id: "captains", num: "10", name: "The Captain's Room", floor: "Second", dims: "20'-0\" × 18'-0\"", exposure: "North & west" },
{ id: "masterBath", num: "11", name: "The Master Bath", floor: "Second", dims: "8'-0\" × 10'-0\"", exposure: "North-facing" },
{ id: "frontE", num: "12", name: "The Front Bedroom, East", floor: "Second", dims: "14'-0\" × 18'-0\"", exposure: "North-facing" },
{ id: "frontW", num: "13", name: "The Front Bedroom, West", floor: "Second", dims: "14'-0\" × 18'-0\"", exposure: "North-facing" },
{ id: "hallBed", num: "14", name: "The Hall Bedroom", floor: "Second", dims: "18'-0\" × 18'-0\"", exposure: "North & east" },
{ id: "bunk", num: "15", name: "The Bunk Room", floor: "Second", dims: "16'-0\" × 19'-0\"", exposure: "South & west" },
{ id: "maids", num: "16", name: "The Maids' Room", floor: "Second", dims: "11'-0\" × 19'-0\"", exposure: "South-facing" },
{ id: "sleeping", num: "17", name: "The Sleeping Porch", floor: "Second", dims: "16'-0\" × 19'-0\"", exposure: "South-facing" },
{ id: "bath", num: "18", name: "The Hall Bath", floor: "Second", dims: "8'-0\" × 19'-0\"", exposure: "South-facing" },
{ id: "nursery", num: "19", name: "The Nursery", floor: "Second", dims: "11'-0\" × 19'-0\"", exposure: "South-facing" },
{ id: "back", num: "20", name: "The Back Bedroom", floor: "Second", dims: "12'-0\" × 19'-0\"", exposure: "East-facing" },
{ id: "yellow", num: "21", name: "The Yellow Room", floor: "Second", dims: "14'-0\" × 12'-0\"", exposure: "South & west" },
{ id: "bedNW", num: "22", name: "Bedroom", floor: "Second", dims: "18'-0\" × 16'-0\"", exposure: "North & west" }];


/* default per-room story content (placeholder objects + sleepers) */
function objectsFor(id) {
  return [
  { name: "[Object 01]", note: "Placeholder note about this object." },
  { name: "[Object 02]", note: "Placeholder note about this object." },
  { name: "[Object 03]", note: "Placeholder note about this object." },
  { name: "[Object 04]", note: "Placeholder note about this object." }];

}
function sleepersFor(id) {
  // small variety so each room's chart looks different.
  // All ranges sit within 1948 (the year the family bought the house)
  // and 2026 (the present).
  const seed = id.charCodeAt(0) + id.charCodeAt(id.length - 1);
  const off = seed % 8;
  return [
  { name: "[Patriarch]", rel: "1st generation", from: 1948, to: 1979 + off % 4 },
  { name: "[Matriarch]", rel: "1st generation", from: 1948, to: 1986 + off % 4 },
  { name: "[Eldest Daughter]", rel: "2nd generation", from: 1955 + off, to: 1998 + off % 5 },
  { name: "[Eldest Son]", rel: "2nd generation", from: 1958 + off, to: 2004 + off % 5 },
  { name: "[Grandchild A]", rel: "3rd generation", from: 1981 + off % 4, to: 2015 },
  { name: "[Grandchild B]", rel: "3rd generation", from: 1986 + off % 4, to: 2022 },
  { name: "[Great-grandchild]", rel: "4th generation", from: 2009, to: 2026 },
  { name: "[Guest, summer of —]", rel: "Visitor", from: 2012 + off % 6, to: 2014 + off % 6 }];

}

function getRoom(id) {
  const meta = ROOMS.find((r) => r.id === id);
  if (!meta) return null;
  // Rooms where people actually slept — only these show the
  // "Who Slept Here" occupancy chart.
  const BED_IDS = new Set([
    "fbed-stair", "fbed-east", "fbed-side",
    "captains", "frontE", "frontW", "hallBed",
    "bunk", "maids", "sleeping", "nursery", "back", "yellow", "bedNW"]);
  return {
    ...meta,
    bed: BED_IDS.has(id),
    objects: objectsFor(id),
    sleepers: sleepersFor(id),
    poems: POEMS[id] || []
  };
}

/* ─────────────────────────────────────────────────────────────────
   HOME
   ───────────────────────────────────────────────────────────────── */
function HomeSection({ onJump, onOpenImage }) {
  return (
    <section className="section home">
      <div className="col-left">
        <h1>Beach<br />Hollow</h1>
        <div className="placard">
          <div className="row"><span className="key">Address</span><span className="val">272 Scraggy Neck Road</span></div>
          <div className="row"><span className="key">Town</span><span className="val">Cataumet, Massachusetts</span></div>
          <div className="row"><span className="key">BUILT</span><span className="val">1882</span></div>
          <div className="row"><span className="key">Style</span><span className="val">Shingled Cape</span></div>
        </div>

        <div className="pull">
          <div><div className="k">Generations</div><div className="v">4</div></div>
          <div><div className="k">Summers</div><div className="v">78</div></div>
        </div>

        <div className="home-cta-row">
          <button className="cta" onClick={() => onJump("house")}>Tour the House →</button>
          <button className="cta ghost" onClick={() => onJump("timeline")}>Read the Timeline</button>
        </div>
        <style>{`
          .cta {
            appearance: none;
            background: var(--ink);
            color: var(--paper);
            border: 0;
            padding: 14px 22px;
            font-family: var(--label);
            font-size: 11px;
            letter-spacing: .28em;
            text-transform: uppercase;
            cursor: default;
            transition: background .2s, transform .2s;
          }
          .cta:hover { background: var(--accent); transform: translateY(-2px); }
          .cta.ghost {
            background: transparent;
            color: var(--fg);
            border: 1px solid var(--rule);
          }
          .cta.ghost:hover { background: var(--plate-bg); color: var(--fg); transform: translateY(-2px); }
          [data-tone="curiosity"] .cta { background: var(--gold); color: var(--paper-deep); }
        `}</style>
      </div>

      <div className="col-right">
        <figure className="hero-frame">
          <img
            className="hero-photo"
            src={resolveAsset("img/home/hero.png")}
            alt="Beach Hollow from the dock at Red Brook Harbor"
            onClick={() => onOpenImage({ src: "img/home/hero.png", label: "BEACH HOLLOW", caption: "From the dock at Red Brook Harbor, a summer evening" })}
          />
        </figure>
      </div>

      <Vignette />
    </section>);

}

/* ─────────────────────────────────────────────────────────────────
   VIGNETTE — Kerrin Pratt's recollection
   ───────────────────────────────────────────────────────────────── */
function Vignette() {
  return (
    <article className="vignette" aria-labelledby="vignette-title">
      <header className="vignette-hd">
        <h2 id="vignette-title">
          Summers at Beach Hollow
        </h2>
        <div className="byline">
          By <span className="author">Kerrin Pratt</span>
          <span className="sep">·</span>
          September 26, 2023
        </div>
      </header>

      <div className="vignette-body">
        <p>
          <span className="dropcap">T</span>he house at Beach Hollow in
          Cataumet, Massachusetts was built as a summer home in the late
          1800's and bought by my husband's grandfather, Frederick Wolsey
          Pratt in the mid 1900's. There had been only one owner before
          "Wolsey", and, at that time, the house was the only one on the
          small quiet inlet called Hospital Cove. Today, Hospital Cove is
          lined with many large summer homes whose families have been
          coming every summer for generations. I spent my first summer at
          Beach Hollow with my future husband Tim, in 1992. We would
          eventually raise our three boys, Devin, Sam, and Ben there in
          the summers alongside their two cousins, Anna and Liza; their
          parents, Sarah and Jack; and the children's grandparents, Joanie
          and Charlie; along with a number of yellow labs and golden
          retrievers.
        </p>

        <p>
          Tim, Sarah, and I were all teachers during those years, and we
          had the great fortune of spending whole summers at Beach Hollow
          with the children from mid-June to Labor Day. Joanie and
          Charlie, who had retired from teaching when Charlie was fifty to
          become farmers, would come down from Brentwood, New Hampshire as
          often as they could, timing visits around vegetable picking, pig
          and chicken care, and apple orchard sprays. Joanie maintained an
          organic vegetable garden at Beach Hollow too, and it gave her
          great pleasure to provide fresh, organic vegetables for her
          grandchildren, and to teach them about growing food. The Pratts
          were a big sailing family, sailing 12&nbsp;ft. wooden hulled
          Hereshoffs, Sunfishes, and a 21-foot Stone Horse sloop named{" "}
          <em>Metaphor</em>, so the boys and their cousins gained a great
          respect and appreciation for the wind and water.
        </p>

        <aside className="pullquote" aria-hidden="true">
          <span className="mark">“</span>
          <p>
            There was no end to the creativity: art projects, a homemade
            Monopoly gameboard (in French!), drawings of a future dream
            yacht called the <em>Bay Queen</em>, tree house building,
            dress-up and make believe.
          </p>
        </aside>

        <p>
          There was no TV or internet at Beach Hollow in those early
          years, though during one particularly rainy summer, a television
          and DVD player appeared, allowing the children to enjoy "Friday
          Movie Nights", complete with homemade movie tickets for purchase
          with Monopoly money, "usher service", and popcorn. It was always
          an adventure watching the children search for and come to a
          consensus on a family movie at the tiny town library. But
          generally, the summers were spent swimming, sailing, motor
          boating, reading, writing stories, and playing outdoors. There
          was no end to the creativity: art projects, a homemade Monopoly
          gameboard (in French!), drawings of a future dream yacht called
          the <em>Bay Queen</em>, tree house building, dress-up and make
          believe; army, superheroes, firemen, pirates, and policemen.
          They created a cousins' soccer camp one summer where Devin was
          the coach (complete with whistle and practice plans), and the
          cousins were the campers. Anna, who did not want to participate,
          was the athletic trainer. Devin created camp t-shirts for
          everyone, using fabric markers, and Anna's shirt had a big red
          cross painted on the front. She set up a table on the side-lines
          with a cooler of ice water, snacks, band-aids, and an ace wrap.
          The cousins even held a band concert one summer at the swing
          set, singing "You had a Bad Day" over and over, with homemade
          drums (kitchen pots) and air guitars, while the music blared
          from Devin's second floor bedroom window.
        </p>

        <p>
          One summer the cousins wrote a play about Abraham Lincoln's
          assassination. They set up beach chairs in front of their
          makeshift stage and "sold" tickets to the parents and
          grandparents to come watch the performance. One time they set up
          an art store, selling their drawings at a table inside the
          abandoned large chain link dog kennel. I have a drawer full of
          drawings at 10 cents a pop. They painted shells, rocks, and
          birdhouses that are still on display in the dining room. They
          dug for clams at low tide and chased fiddler crabs at "Itchy
          Goomy," a marshy inlet a short walk down the beach from the
          house. They splashed in the "high tide bathtub" on the beach out
          in front of the house, learned to swim off the dock ("no running
          on the pier" and "No going to the dock without a 'boat coat' or
          supervision, unless you've passed the swim test"), and sailed
          the Opti, a bathtub sized beginner sailboat. They jumped off the
          sandbar into the channel at Bassett's Island, a small island
          across the cove from the house. They played tennis with their
          parents and grandparents, sometimes hitting the ball over the
          fence into the water, and yelling, "home run!" With Dad, "Uncle
          Tim", they played hours of catch, whiffle ball, croquet, and
          badminton. They played board games like Sorry, Monopoly, Master
          Mind, and Clue. And card games like Rat-a-tat-Cat, Uno,
          Solitaire (double solitaire vs. the grandparents), and Hearts
          (as they got older).
        </p>

        <p>
          There was always a puzzle set up in the corner of the dining
          room on a wobbly old card table that seemed as old as the house.
          A few puzzle boxes were marked <em>"some pieces missing,"</em>{" "}
          which would later become the inspiration for the title of a book
          of Charlie's poetry. There was Buzzard's sailing camp, YMCA
          Animal Friends summer camp, art camp at Cataumet Art Center, and
          a golf camp for anyone looking for something extra to do for a
          week at a time. But mostly, the summer was unstructured.
          Everyone read a lot! The kids always participated in the town
          library summer reading program where they would receive little
          weekly prizes for reaching their reading goals. A favorite prize
          was the coupon for a free ice cream cone at "Smitty's" nearby.
          They were always so proud to present their coupons at the
          counter. There was the S.S. Devin, a raft Devin built from
          materials found around the house and in the garage. He attached
          a sheet for a sail and off he sailed. The children camped in the
          yard and created pirate treasure hunts on the beach and on
          Bassett's Island for summer birthdays. There are too many
          wonderful memories to list, and I am endlessly grateful for
          every minute spent at Beach Hollow with my boys, watching them
          use their imaginations, become like siblings with their cousins,
          and create their own memories.
        </p>

        <div className="endmark" aria-hidden="true">❦</div>
      </div>
    </article>);

}

/* ─────────────────────────────────────────────────────────────────
   HOUSE — floor plan + clickable rooms
   ───────────────────────────────────────────────────────────────── */
function HouseSection({ onOpenRoom }) {
  const [floor, setFloor] = useState(0);
  const [hover, setHover] = useState(null);

  const floorName = floor === 0 ? "Grounds" : floor === 1 ? "First" : "Second";
  const floorLabel = floor === 0 ? "The Grounds" : floor === 1 ? "First Floor" : "Second Floor";
  const visible = ROOMS.filter((r) => r.floor === floorName);

  return (
    <section className="section house">
      <div className="house-left">
        <h2>The House</h2>

        <div className="floor-controls">
          <button className={floor === 0 ? "active" : ""} onClick={() => setFloor(0)}>Grounds</button>
          <button className={floor === 1 ? "active" : ""} onClick={() => setFloor(1)}>First Floor</button>
          <button className={floor === 2 ? "active" : ""} onClick={() => setFloor(2)}>Second Floor</button>
        </div>

        <div className="floorplan-frame">
          <FloorPlan
            floor={floor}
            activeId={hover}
            onPick={(id) => {
              if (id === "house") {
                setFloor(1);
                setHover(null);
              } else {
                onOpenRoom(getRoom(id));
              }
            }} />
          
        </div>
      </div>
    </section>);

}

/* ─────────────────────────────────────────────────────────────────
   FAMILY — vertical family tree
   ───────────────────────────────────────────────────────────────── */

const FT_GENERATIONS = [
{
  id: "gen-i", roman: "I",
  units: [
  { id: "founders", descKey: "a", spouseSide: "right",
    a: { name: "Frederick Wolsey Pratt", born: 1902, died: 1957, sex: "m", photo: "img/family/frederick-wolsey-pratt.jpg" },
    b: { name: "Theresa Pratt", maiden: "Winsor", born: 1904, died: 1985, sex: "f", photo: "img/family/theresa-pratt.png" } }]
},
{
  id: "gen-ii", roman: "II",
  units: [
  { id: "john", a: { name: "John W. Pratt", born: 1931, sex: "m", photo: "img/family/john-pratt.jpg" } },
  { id: "pat", a: { name: "Frederick A. Pratt", born: 1933, died: 2024, sex: "m", photo: "img/family/frederick-a-pratt.jpg" } },
  { id: "charles", descKey: "a", spouseSide: "right",
    a: { name: "Charles W. Pratt", born: 1935, died: 2012, sex: "m", photo: "img/family/charles-w-pratt.jpg", audio: true },
    b: { name: "Joan Pratt", maiden: "Callaway", born: 1939, sex: "f", photo: "img/family/joan-pratt.png" } }]
},
{
  id: "gen-iii", roman: "III",
  units: [
  { id: "sarah", descKey: "a", spouseSide: "left",
    a: { name: "Sarah Dawley", maiden: "Pratt", born: 1964, sex: "f", photo: "img/family/sarah-dawley.png" },
    b: { name: "Jack Dawley", born: 1961, sex: "m", photo: "img/family/jack-dawley.png" } },
  { id: "tim", descKey: "a", spouseSide: "right",
    a: { name: "Tim Pratt", born: 1966, sex: "m", photo: "img/family/tim-pratt.jpg" },
    b: { name: "Kerri Pratt", maiden: "Talty", born: 1969, sex: "f", photo: "img/family/kerri-pratt.jpg" } }]
},
{
  id: "gen-iv", roman: "IV",
  units: [
  { id: "liza", descKey: "a", spouseSide: "left",
    a: { name: "Liza Aaseng", maiden: "Dawley", born: 1994, sex: "f", photo: "img/family/liza-aaseng.png" },
    b: { name: "Kris Aaseng", born: 1994, sex: "m", photo: "img/family/kris-aaseng.png" } },
  { id: "anna", descKey: "a", spouseSide: "right",
    a: { name: "Anna Dawley", born: 1996, sex: "f", photo: "img/family/anna-dawley.png" },
    b: { name: "Shannon Lipe", born: 1996, sex: "f", photo: "img/family/shannon.png" } },
  { id: "devin", a: { name: "Devin Pratt", born: 1996, sex: "m", photo: "img/family/devin-pratt.jpg" } },
  { id: "sam", a: { name: "Sam Pratt", born: 1999, sex: "m", photo: "img/family/sam-pratt.jpg" } },
  { id: "ben", a: { name: "Ben Pratt", born: 2002, sex: "m", photo: "img/family/ben-pratt.jpg" } }]
}];


// Parent unit id → list of child unit ids
const FT_LINKS = [
{ parent: "founders", children: ["john", "pat", "charles"] },
{ parent: "charles", children: ["sarah", "tim"] },
{ parent: "sarah", children: ["liza", "anna"] },
{ parent: "tim", children: ["devin", "sam", "ben"] }];


function ftYears(p) {
  if (!p.born) return "—";
  const approx = p.approx ? "c. " : "";
  const end = p.died ? p.died : "·";
  return `${approx}${p.born} — ${end}`;
}

function FtPortrait({ person }) {
  // Real photograph when available; otherwise a sepia-striped placeholder
  // with a faint silhouette + monogram overlay.
  if (person.photo) {
    return (
      <div className="ft-portrait has-photo">
        <img
          src={resolveAsset(person.photo)}
          alt={person.name} />
      </div>);

  }
  return (
    <div className="ft-portrait">
      <svg viewBox="0 0 80 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="80" height="100" fill="rgba(107,58,28,.06)" />
        {/* diagonal hatch */}
        <g stroke="rgba(107,58,28,.16)" strokeWidth="1">
          <line x1="-20" y1="20" x2="100" y2="-100" />
          <line x1="-20" y1="40" x2="100" y2="-80" />
          <line x1="-20" y1="60" x2="100" y2="-60" />
          <line x1="-20" y1="80" x2="100" y2="-40" />
          <line x1="-20" y1="100" x2="100" y2="-20" />
          <line x1="-20" y1="120" x2="100" y2="0" />
          <line x1="-20" y1="140" x2="100" y2="20" />
          <line x1="-20" y1="160" x2="100" y2="40" />
          <line x1="-20" y1="180" x2="100" y2="60" />
          <line x1="-20" y1="200" x2="100" y2="80" />
        </g>
        {/* silhouette */}
        <circle cx="40" cy="40" r="13" fill="rgba(26,17,8,.20)" />
        <path d="M14,100 Q40,60 66,100 Z" fill="rgba(26,17,8,.20)" />
      </svg>
      <div className="ft-monogram">{person.name.charAt(0)}</div>
    </div>);

}

function FtCard({ person, isDescendant }) {
  return (
    <div
      className={`ft-card ${person.sex || ""}${isDescendant ? " is-desc" : ""}`}
      data-ft-desc={isDescendant ? "1" : undefined}>

      <span className="ft-corner tl">❦</span>
      <span className="ft-corner tr">❦</span>
      <span className="ft-corner bl">❦</span>
      <span className="ft-corner br">❦</span>
      <FtPortrait person={person} />
      <div className="ft-card-name">{person.name}</div>
      <div className="ft-card-maiden">
        {person.maiden ? <>n&eacute;e {person.maiden}</> :
        (person.audio && typeof RecitationChip === "function" ? <RecitationChip /> : "\u00a0")}
      </div>
      <div className="ft-card-rule"><span>◆</span></div>
      <div className="ft-card-dates">{ftYears(person)}</div>
    </div>);

}

function FtUnit({ unit }) {
  const isCouple = !!unit.b;
  if (!isCouple) {
    return (
      <div className="ft-unit" data-ft-unit={unit.id}>
        <FtCard person={unit.a} isDescendant={true} />
      </div>);
  }
  // For couples: order = [outside spouse, tie, inside descendant]
  const descKey = unit.descKey || "a";
  const desc = unit[descKey];
  const spouse = unit[descKey === "a" ? "b" : "a"];
  const spouseOnLeft = unit.spouseSide === "left";
  const first = spouseOnLeft ? spouse : desc;
  const second = spouseOnLeft ? desc : spouse;
  return (
    <div className="ft-unit is-couple" data-ft-unit={unit.id}>
      <FtCard person={first} isDescendant={first === desc} />
      <div className="ft-tie" aria-hidden="true">
        <span className="ft-tie-line" />
        <span className="ft-tie-mark">⚭</span>
        <span className="ft-tie-line" />
      </div>
      <FtCard person={second} isDescendant={second === desc} />
    </div>);

}

function FamilySection() {
  const treeRef = React.useRef(null);
  const [paths, setPaths] = React.useState([]);
  const [size, setSize] = React.useState({ w: 0, h: 0 });

  React.useLayoutEffect(() => {
    function compute() {
      const root = treeRef.current;
      if (!root) return;
      const cRect = root.getBoundingClientRect();
      // Anchor used for the PARENT side of a branch. For couples we return
      // both card centers so we can draw a horizontal "marriage bracket"
      // between them before the stem drops down.
      const parentAnchor = (id) => {
        const el = root.querySelector(`[data-ft-unit="${id}"]`);
        if (!el) return null;
        const cards = el.querySelectorAll(".ft-card");
        const rects = [...cards].map((c) => c.getBoundingClientRect());
        const xs = rects.map((r) => r.left + r.width / 2 - cRect.left);
        const bottom = Math.max(...rects.map((r) => r.bottom)) - cRect.top;
        return {
          xs, // card centers
          left: Math.min(...xs),
          right: Math.max(...xs),
          cx: (Math.min(...xs) + Math.max(...xs)) / 2,
          bottom: bottom
        };
      };
      // Anchor used for the CHILD side of a branch: top-center of the
      // descendant's CARD (so the line lands on the blood relative, not on
      // the spouse who married in).
      const childAnchor = (id) => {
        const unit = root.querySelector(`[data-ft-unit="${id}"]`);
        if (!unit) return null;
        const desc = unit.querySelector('[data-ft-desc="1"]') || unit;
        const r = desc.getBoundingClientRect();
        return {
          cx: r.left + r.width / 2 - cRect.left,
          top: r.top - cRect.top
        };
      };

      const out = [];
      for (const link of FT_LINKS) {
        const p = parentAnchor(link.parent);
        const kids = link.children.map(childAnchor).filter(Boolean);
        if (!p || kids.length === 0) continue;
        const minChildTop = Math.min(...kids.map((k) => k.top));
        // The "marriage bracket" sits just below the parent cards.
        const bracketY = p.bottom + 8;
        const trunkY = (bracketY + minChildTop) / 2;
        const minX = Math.min(p.cx, ...kids.map((k) => k.cx));
        const maxX = Math.max(p.cx, ...kids.map((k) => k.cx));

        // Marriage bracket — connects both parents' card bottoms with two
        // short verticals + a horizontal between them, then a stem drops
        // from the bracket center down to the trunk.
        if (p.xs.length > 1) {
          // verticals from each card bottom down to bracketY
          for (const x of p.xs) {
            out.push({ kind: "stem", d: `M${x},${p.bottom} L${x},${bracketY}` });
          }
          // horizontal bracket
          out.push({ kind: "bracket", d: `M${p.left},${bracketY} L${p.right},${bracketY}` });
          // node at bracket center
          out.push({ kind: "node", cx: p.cx, cy: bracketY });
        }
        // parent stem down to trunk
        out.push({ kind: "stem", d: `M${p.cx},${bracketY} L${p.cx},${trunkY}` });
        // horizontal trunk
        if (kids.length > 1 || Math.abs(maxX - minX) > 0.5) {
          out.push({ kind: "trunk", d: `M${minX},${trunkY} L${maxX},${trunkY}` });
        }
        // drops to each child + junction dots
        for (const k of kids) {
          out.push({ kind: "drop", d: `M${k.cx},${trunkY} L${k.cx},${k.top}` });
          out.push({ kind: "node", cx: k.cx, cy: trunkY });
        }
        // dot where parent stem meets trunk
        out.push({ kind: "node", cx: p.cx, cy: trunkY });
      }
      setPaths((prev) => {
        if (prev.length === out.length && prev.every((p, i) =>
        p.kind === out[i].kind && p.d === out[i].d &&
        p.cx === out[i].cx && p.cy === out[i].cy)) {
          return prev;
        }
        return out;
      });
      const w = root.scrollWidth,h = root.scrollHeight;
      setSize((prev) => prev.w === w && prev.h === h ? prev : { w, h });
    }

    compute();
    window.addEventListener("resize", compute);
    // recompute once webfonts and layout have settled
    const t1 = setTimeout(compute, 250);
    const t2 = setTimeout(compute, 1200);
    return () => {
      window.removeEventListener("resize", compute);
      clearTimeout(t1);clearTimeout(t2);
    };
  }, []);

  return (
    <section className="section family">
      <h2>The Family</h2>

      <div className="ft-tree">
        <div className="ft-tree-inner" ref={treeRef}>
          <svg
            className="ft-branches"
            width={size.w || 0}
            height={size.h || 0}
            aria-hidden="true">

            {paths.map((p, i) => {
              if (p.kind === "node") {
                return (
                  <circle key={i} cx={p.cx} cy={p.cy} r="3"
                  className="ft-branch-node" />);

              }
              return <path key={i} d={p.d} className={`ft-branch ${p.kind}`} />;
            })}
          </svg>

          {FT_GENERATIONS.map((gen) =>
          <div className="ft-gen" key={gen.id}>
          <aside className="ft-gen-marker">
            <div className="ft-gen-marker-inner">
              <div className="ft-gen-pre">Generation</div>
              <div className="ft-gen-roman">{gen.roman}</div>
            </div>
          </aside>
          <div className="ft-gen-row">
            {gen.units.map((u) => <FtUnit unit={u} key={u.id} />)}
          </div>
        </div>
          )}
        </div>
      </div>
    </section>);

}

/* ─────────────────────────────────────────────────────────────────
   TIMELINE — history of the house
   ───────────────────────────────────────────────────────────────── */
const TIMELINE = [
{ year: 1882, kind: "Construction", title: "Beach Hollow is built",
  body: "Beach Hollow is built on Scraggy Neck Rd., Cataumet, MA." },
{ year: 1948, kind: "Purchase", title: "The Pratts purchase Beach Hollow",
  body: "Beach Hollow is purchased as a summer retreat by Wolsey Pratt and his wife Theresa of Concord, MA. Wolsey was a Latin teacher, football coach, and housemaster at The Middlesex School in Concord. The couple's three sons, John, Pat, and Charlie grew up at Beach Hollow in the summers. The whole family loved sailing and volunteered for the Buzzard's Yacht Club and raced their sailboat there." },
{ year: 1957, kind: "Death", title: "Wolsey Pratt dies",
  body: "Wolsey Pratt dies. His wife Theresa and now grown boys continue to spend summers at Beach Hollow, adding wives and grandchildren to the family." },
{ year: 1985, kind: "Succession", title: "The house passes to Charlie",
  body: "Theresa Pratt dies. The house is left for the 3 boys. Charlie and his wife Joanie buy out his 2 older brothers (who now have summer homes elsewhere). From this point on, Charlie and family, including two children, Tim and Sarah (and 5 future grandchildren) come to Beach Hollow in Cataumet every summer." },
{ year: 1991, kind: "Marriage", title: "Sarah marries Jack",
  body: "Sarah Pratt marries Jack Dawley at the house." },
{ year: 1994, kind: "Marriage", title: "Tim marries Kerri",
  body: "Tim Pratt marries Kerri Talty at the house." },
{ year: 1995, kind: "Generation", title: "The grandchildren arrive",
  body: "1990's – 2000's — 5 grandchildren (Liza, Anna, Devin, Sam, and Ben) all enjoy entire summers at the house." },
{ year: 2012, kind: "Succession", title: "The house passes to Sarah and Tim",
  body: "Charlie Pratt dies. Beach Hollow turns over to Sarah and Tim." },
{ year: 2023, kind: "Marriage", title: "Liza marries Kris",
  body: "Oldest grandchild Liza Dawley marries Kris Aaseng at the house." },
{ year: 2023, kind: "Marriage", title: "Anna marries Shannon",
  body: "Anna Dawley marries Shannon Lipe." }];


function TimelineSection() {
  return (
    <section className="section timeline">
      <h2>The Timeline</h2>
      <div className="sub">One hundred and forty-four summers, in order</div>

      <div className="timeline-list">
        {TIMELINE.map((e, i) =>
        <div className="tl-entry" key={i}>
            <div className="tl-year">{e.year}</div>
            <div className="tl-dot" />
            <div className="tl-body">
              <h3>{e.title}</h3>
              <p>{e.body}</p>
            </div>
          </div>
        )}
      </div>
    </section>);

}

Object.assign(window, {
  HomeSection, HouseSection, FamilySection, TimelineSection,
  ROOMS, getRoom
});
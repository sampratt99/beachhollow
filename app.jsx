// app.jsx — the main App: masthead, nav, section routing, tweaks, drawer & lightbox.

const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showGrain": true,
  "stainIntensity": "standard",
  "archiveMood": "vault"
} /*EDITMODE-END*/;

const SECTIONS = [
{ id: "home", label: "Beach Hollow" },
{ id: "house", label: "The House" },
{ id: "family", label: "The Family" },
{ id: "timeline", label: "Timeline" },
{ id: "archives", label: "The Archives" },
{ id: "guestbook", label: "Guest Book" }];


function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [section, setSection] = useStateApp("home");
  const [room, setRoom] = useStateApp(null);
  const [image, setImage] = useStateApp(null);
  const [transitionKey, setTransitionKey] = useStateApp(0);

  // grain toggle
  useEffectApp(() => {
    const el = document.getElementById("grain");
    if (el) el.style.display = t.showGrain ? "" : "none";
  }, [t.showGrain]);

  // stain intensity (off / subtle / standard / heavy)
  useEffectApp(() => {
    const map = { off: 0, subtle: .3, standard: .55, heavy: .9 };
    const v = map[t.stainIntensity] ?? .55;
    document.documentElement.style.setProperty("--stain-opacity", String(v));
  }, [t.stainIntensity]);

  const onJump = (id) => {
    setSection(id);
    setTransitionKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app" data-screen-label="Beach Hollow">
      <header className="masthead">
        <div>
          <div className="title">Ghosts of Beach Hollow</div>
          <blockquote className="subtitle epigraph">
            <span className="mark mark-l">&ldquo;</span>
            A summer house: a house of many rooms where the dead, the living and the still unborn mingle like jigsaw-puzzle pieces from the box marked <em>Some are missing</em> that entertained our family through the annual three-day storm.<span className="mark mark-r">&rdquo;</span>
            <cite>— Charles W. Pratt, <em>The Verandah</em></cite>
          </blockquote>
        </div>
      </header>

      <nav className="nav">
        {SECTIONS.map((s) =>
        <button
          key={s.id}
          className={section === s.id ? "active" : ""}
          onClick={() => onJump(s.id)}>
          
            {s.label}
          </button>
        )}
      </nav>

      <div className="section-stage" key={transitionKey}>
        {section === "home" && <HomeSection onJump={onJump} onOpenImage={setImage} />}
        {section === "house" && <HouseSection onOpenRoom={setRoom} />}
        {section === "family" && <FamilySection />}
        {section === "timeline" && <TimelineSection />}
        {section === "archives" && <ArchivesSection mood={t.archiveMood} />}
        {section === "guestbook" && <GuestBookSection />}
      </div>

      <footer className="site-footer">
        <span className="footer-rule" />
        <div className="footer-text">Beach Hollow, Cataumet, Massachusetts.</div>
        <span className="footer-rule" />
      </footer>

      {room &&
      <Drawer
        room={room}
        onClose={() => setRoom(null)}
        onOpenImage={setImage} />

      }

      {image &&
      <Lightbox label={image.label} caption={image.caption} src={image.src} onClose={() => setImage(null)} />
      }

      <TweaksPanel>
        <TweakSection label="Display" />
        <TweakToggle
          label="Paper grain"
          value={t.showGrain}
          onChange={(v) => setTweak("showGrain", v)} />

        <TweakSelect
          label="Tea stains"
          value={t.stainIntensity}
          options={["off", "subtle", "standard", "heavy"]}
          onChange={(v) => setTweak("stainIntensity", v)} />

        <TweakSection label="The Archives" />
        <TweakRadio
          label="Gallery light"
          value={t.archiveMood}
          options={["vault", "lamplight", "paper"]}
          onChange={(v) => setTweak("archiveMood", v)} />

        <TweakSection label="Jump to" />
        <TweakButton label="Open a sample room" onClick={() => setRoom(getRoom("captains"))} />
      </TweaksPanel>
    </div>);

}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
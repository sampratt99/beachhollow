// guestbook.jsx — The Guest Book section: ledger of past visitors + entry composer.
// New entries persist in localStorage under "bh-guestbook".

const { useState: useStateGB, useEffect: useEffectGB, useMemo: useMemoGB, useRef: useRefGB } = React;

/* ───────── SEEDED HISTORICAL ENTRIES ─────────
   A spread of fictional-but-period-true signatures, oldest first.
   Each entry: { id, dates, names, from, party, weather, note, signed, ink }
   `ink` cycles through three colors so the page feels like a real
   ledger filled by many hands over decades.
   ──────────────────────────────────────────── */
const GB_SEED = [];


/* Read user entries from localStorage. Returns [] if empty/missing. */
function gbLoadUserEntries() {
  try {
    const raw = window.localStorage.getItem("bh-guestbook");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}
function gbSaveUserEntries(entries) {
  try {
    window.localStorage.setItem("bh-guestbook", JSON.stringify(entries));
  } catch (e) {/* ignore */}
}

/* Format an ISO-ish "2025-06-14" → "June 14, 2025" */
function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
function fmtRange(arrival, departure) {
  if (!arrival && !departure) return "";
  if (!departure) return fmtDate(arrival);
  if (!arrival) return fmtDate(departure);
  return `${fmtDate(arrival)} — ${fmtDate(departure)}`;
}


/* ───────── COMPOSER ─────────
   Form for adding a new entry. Styled as a paper inset on the page.
   ──────────────────────────── */
function GuestBookComposer({ onSubmit }) {
  const [open, setOpen] = useStateGB(false);
  const [names, setNames] = useStateGB("");
  const [from, setFrom] = useStateGB("");
  const [arrival, setArrival] = useStateGB("");
  const [departure, setDeparture] = useStateGB("");
  const [party, setParty] = useStateGB("");
  const [weather, setWeather] = useStateGB("");
  const [note, setNote] = useStateGB("");
  const [error, setError] = useStateGB("");

  const reset = () => {
    setNames(""); setFrom(""); setArrival(""); setDeparture("");
    setParty(""); setWeather(""); setNote(""); setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (!names.trim()) { setError("Please sign your name."); return; }
    if (!note.trim()) { setError("Please leave an inscription."); return; }
    const entry = {
      id: "u-" + Date.now(),
      dates: fmtRange(arrival, departure) || "—",
      names: names.trim(),
      from: from.trim(),
      party: party.trim(),
      weather: weather.trim(),
      note: note.trim(),
      signed: "",
      ink: Math.floor(Math.random() * 3),
      createdAt: new Date().toISOString()
    };
    onSubmit(entry);
    reset();
    setOpen(false);
  };

  if (!open) {
    return (
      <div className="gb-cta-wrap">
        <button className="gb-cta" onClick={() => setOpen(true)}>
          <span className="gb-nib" aria-hidden="true">✦</span>
          Sign the Book
        </button>
      </div>);

  }

  return (
    <form className="gb-composer" onSubmit={submit}>
      <div className="gb-composer-corner tl" />
      <div className="gb-composer-corner tr" />
      <div className="gb-composer-corner bl" />
      <div className="gb-composer-corner br" />

      <div className="gb-composer-hd">
        <div className="gb-composer-eyebrow">A new entry</div>
        <h3>Sign the Book</h3>
        <div className="gb-composer-sub">
          Custom holds that every guest leaves a few lines before they go.
          Be brief or be verbose; neither is wrong.
        </div>
      </div>

      <div className="gb-fields">
        <label className="gb-field gb-field-wide">
          <span className="gb-label">Signed by</span>
          <input
            type="text"
            placeholder="How you'd like the entry to appear — e.g. Jane &amp; John Dawley"
            value={names}
            onChange={(e) => setNames(e.target.value)}
            maxLength={120} />

        </label>

        <label className="gb-field">
          <span className="gb-label">From</span>
          <input
            type="text"
            placeholder="Hometown"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            maxLength={80} />

        </label>

        <label className="gb-field">
          <span className="gb-label">Arrived</span>
          <input
            type="date"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)} />

        </label>

        <label className="gb-field">
          <span className="gb-label">Departed</span>
          <input
            type="date"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)} />

        </label>

        <label className="gb-field">
          <span className="gb-label">Party</span>
          <input
            type="text"
            placeholder="e.g. 2 adults, 2 children, 1 dog"
            value={party}
            onChange={(e) => setParty(e.target.value)}
            maxLength={80} />

        </label>

        <label className="gb-field gb-field-wide">
          <span className="gb-label">The Weather</span>
          <input
            type="text"
            placeholder="A line on the conditions"
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
            maxLength={140} />

        </label>

        <label className="gb-field gb-field-full">
          <span className="gb-label">Inscription</span>
          <textarea
            rows="5"
            placeholder="A note on your stay — what was caught, what was cooked, who lost a shoe in the cove…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={1200} />

        </label>
      </div>

      {error && <div className="gb-error">{error}</div>}

      <div className="gb-composer-actions">
        <button type="button" className="gb-btn ghost" onClick={() => { reset();setOpen(false); }}>
          Cancel
        </button>
        <button type="submit" className="gb-btn primary">
          Press into the Book
        </button>
      </div>
    </form>);

}


/* ───────── SINGLE ENTRY PAGE ─────────
   Each entry rendered as a leaf in the bound ledger.
   ──────────────────────────────────── */
function GuestBookEntry({ entry, index, isUser, onRequestRemove }) {
  // Stable, gentle rotation so the page feels hand-pressed
  const rot = useMemoGB(() => {
    const seed = (entry.id || "").split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    return ((seed % 7) - 3) * 0.18; // -0.54° to +0.54°
  }, [entry.id]);

  return (
    <article
      className={`gb-entry ink-${entry.ink ?? 0}${isUser ? " is-user" : ""}`}
      style={{ transform: `rotate(${rot}deg)` }}>

      <header className="gb-entry-hd">
        <div className="gb-entry-num">№ {String(index + 1).padStart(3, "0")}</div>
        <div className="gb-entry-dates">{entry.dates}</div>
        {isUser &&
        <button
          className="gb-entry-remove"
          title="Remove this entry"
          onClick={onRequestRemove}
          aria-label="Remove this entry">
          
            ×
          </button>
        }
      </header>

      <div className="gb-entry-names">{entry.names}</div>

      <div className="gb-entry-meta">
        {entry.from && <span><em>of</em> {entry.from}</span>}
        {entry.party && <span><em>·</em> {entry.party}</span>}
      </div>

      {entry.weather &&
      <div className="gb-entry-weather">
          <span className="gb-weather-label">Weather</span>
          <span className="gb-weather-text">{entry.weather}</span>
        </div>
      }

      <p className="gb-entry-note">{entry.note}</p>

      {entry.signed && <div className="gb-entry-sign">{entry.signed}</div>}
    </article>);

}


/* ───── DELETE CONFIRMATION ─────
   A deliberate, hard-to-trigger removal: the visitor must physically
   type the word "delete" before the entry can be removed.
   ───────────────────────────── */
function GuestBookDeleteConfirm({ entry, onCancel, onConfirm }) {
  const [text, setText] = useStateGB("");
  const ok = text.trim().toLowerCase() === "delete";

  useEffectGB(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onCancel]);

  const confirm = () => { if (ok) onConfirm(entry.id); };

  return (
    <>
      <div className="gb-confirm-back" onClick={onCancel} />
      <div className="gb-confirm" role="dialog" aria-modal="true">
        <div className="gb-confirm-eyebrow">Remove entry</div>
        <h3 className="gb-confirm-title">This cannot be undone</h3>
        <p className="gb-confirm-body">
          You are about to permanently remove the guest-book entry signed{" "}
          <strong>{entry.names || "this guest"}</strong>.
        </p>
        <label className="gb-confirm-field">
          <span className="gb-label">Type <strong>delete</strong> to confirm</span>
          <input
            autoFocus
            type="text"
            value={text}
            placeholder="delete"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") confirm(); }} />
        </label>
        <div className="gb-confirm-actions">
          <button className="gb-btn ghost" onClick={onCancel}>Cancel</button>
          <button className="gb-btn danger" disabled={!ok} onClick={confirm}>
            Remove entry
          </button>
        </div>
      </div>
    </>);

}


/* ───────── THE SECTION ───────── */
function GuestBookSection() {
  const [userEntries, setUserEntries] = useStateGB(() => gbLoadUserEntries());
  const [pending, setPending] = useStateGB(null);

  useEffectGB(() => {
    gbSaveUserEntries(userEntries);
  }, [userEntries]);

  const allEntries = userEntries;

  const addEntry = (entry) => {
    setUserEntries((cur) => [...cur, entry]);
    // Scroll to the new entry after render
    setTimeout(() => {
      const el = document.querySelector(`[data-gb-id="${entry.id}"]`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 100);
  };

  const removeEntry = (id) => {
    setUserEntries((cur) => cur.filter((e) => e.id !== id));
    setPending(null);
  };

  return (
    <section className="section guestbook">
      <header className="gb-hd">
        <h2>The Guest Book</h2>
      </header>

      <GuestBookComposer onSubmit={addEntry} />

      {allEntries.length === 0 ?
      <div className="gb-empty">
        <div className="gb-empty-rule" />
        <p>The book is open and waiting for its first signature.</p>
        <div className="gb-empty-rule" />
      </div> :

      <div className="gb-ledger">
        <div className="gb-ledger-meta">
          <div className="gb-ledger-meta-c">
            <div className="gb-meta-k">Entries on Record</div>
            <div className="gb-meta-v">{allEntries.length}</div>
          </div>
          <div className="gb-ledger-meta-r">
            <div className="gb-meta-k">Last Signed</div>
            <div className="gb-meta-v">
              {allEntries[allEntries.length - 1].names}
            </div>
          </div>
        </div>

        <div className="gb-pages">
          {allEntries.map((entry, i) =>
          <div key={entry.id} data-gb-id={entry.id} className="gb-page-slot">
              <GuestBookEntry
              entry={entry}
              index={i}
              isUser={entry.id.startsWith("u-")}
              onRequestRemove={() => setPending(entry)} />

            </div>
          )}
        </div>

        <div className="gb-ledger-foot">
          <span>—</span> end of leaf {allEntries.length} <span>—</span>
        </div>
      </div>
      }

      {pending &&
      <GuestBookDeleteConfirm
        entry={pending}
        onCancel={() => setPending(null)}
        onConfirm={removeEntry} />
      }
    </section>);

}

Object.assign(window, { GuestBookSection });

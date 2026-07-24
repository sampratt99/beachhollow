// recitation.jsx — Charles W. Pratt reading his poetry aloud.
// A self-contained audio feature: the full player (used in the Verandah popup)
// and a compact "listen" chip (used on his family-tree card). Each mounts its
// own <audio>; only one tends to play at a time.
const { useState: useStateRec, useRef: useRefRec, useEffect: useEffectRec } = React;

const REC_SRC = "audio/charles-pratt-recitation.mp3";

function fmtTime(t) {
  if (!t || !isFinite(t)) return "0:00";
  const m = Math.floor(t / 60), s = Math.floor(t % 60);
  return m + ":" + String(s).padStart(2, "0");
}

// Shared audio hook: wires an <audio> ref to play state + progress.
function useRecAudio() {
  const ref = useRefRec(null);
  const [playing, setPlaying] = useStateRec(false);
  const [cur, setCur] = useStateRec(0);
  const [dur, setDur] = useStateRec(0);

  useEffectRec(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setCur(a.currentTime);
    const onMeta = () => setDur(a.duration);
    const onEnd = () => { setPlaying(false); setCur(0); a.currentTime = 0; };
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play(); else a.pause();
  };
  const seek = (frac) => {
    const a = ref.current;
    if (a && dur) { a.currentTime = frac * dur; setCur(frac * dur); }
  };
  return { ref, playing, cur, dur, toggle, seek };
}

// A quiet, decorative waveform whose bars light up with progress.
const REC_BARS = [8,15,22,13,28,19,11,24,17,30,14,21,9,26,18,12,23,16,29,13,20,10,25,17,27,14,19,11,22,15,8,18];

function RecWave({ frac, playing }) {
  return (
    <div className={`rec-wave${playing ? " playing" : ""}`} aria-hidden="true">
      {REC_BARS.map((h, i) => (
        <span key={i} style={{ height: h + "px", opacity: (i / REC_BARS.length) <= frac ? 1 : .28 }} />
      ))}
    </div>);
}

// FULL player — a framed "recording" card for the Verandah popup.
function Recitation() {
  const { ref, playing, cur, dur, toggle, seek } = useRecAudio();
  const frac = dur ? cur / dur : 0;
  const onScrub = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  return (
    <section className="rec">
      <audio ref={ref} src={resolveAsset(REC_SRC)} preload="metadata" />
      <div className="rec-card">
        <div className="rec-head">
          <h3 className="rec-title">Charlie Pratt Reads <em>&ldquo;Still Here&rdquo;</em></h3>
        </div>
        <div className="rec-player">
          <button className={`rec-play${playing ? " playing" : ""}`} onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <span className="rec-pause" /> : <span className="rec-tri" />}
          </button>
          <div className="rec-body">
            <RecWave frac={frac} playing={playing} />
            <div className="rec-track" onClick={onScrub}>
              <div className="rec-fill" style={{ width: (frac * 100) + "%" }} />
              <div className="rec-knob" style={{ left: (frac * 100) + "%" }} />
            </div>
            <div className="rec-times">
              <span>{fmtTime(cur)}</span>
              <span>{fmtTime(dur)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>);
}

// COMPACT audio icon — a distinct "listen" speaker that sits beneath the name
// in the family tree, in already-reserved space (never changes card size).
function RecitationChip({ label = "Hear Charles read \u201CStill Here\u201D" }) {
  const { ref, playing, toggle } = useRecAudio();
  return (
    <button
      className={`rec-ico${playing ? " playing" : ""}`}
      onClick={(e) => { e.stopPropagation(); toggle(); }}
      title={label}
      aria-label={label}>
      <audio ref={ref} src={resolveAsset(REC_SRC)} preload="none" />
      <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
        <path d="M4,9 H7 L11,5.5 V18.5 L7,15 H4 Z" fill="currentColor" />
        <path className="rec-ico-w1" d="M14,9.2 A4,4 0 0 1 14,14.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path className="rec-ico-w2" d="M16.4,6.6 A7.5,7.5 0 0 1 16.4,17.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="rec-ico-txt">{playing ? "Playing\u2026" : "Listen"}</span>
    </button>);
}

Object.assign(window, { Recitation, RecitationChip });

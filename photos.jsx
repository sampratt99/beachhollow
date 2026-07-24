// photos.jsx — THE PHOTO MANIFEST for Ghosts of Beach Hollow
// ============================================================================
// This is the ONE file to edit when adding or removing room photographs.
//
// HOW IT WORKS
//   • Every room has its own folder under  img/<roomId>/
//   • To ADD a photo:    drop the image file into that room's folder, then add
//                        one line to that room's array below.
//   • To REMOVE a photo: delete its line below (and the file, if you like).
//   • To REORDER photos: drag the lines up/down within the array.
//
// EACH LINE LOOKS LIKE:
//   { src: "img/captains/01.jpg", caption: "Grandpa at the window, 1962" },
//
//   - src      = path to the image file (relative to the site root)
//   - caption  = the text shown under the photo (optional — omit for none)
//   - year     = optional short date stamp shown on the photo corner, e.g. "1962"
//
// Rooms with an empty [] array simply show the old placeholder art until you
// add their first photo. The room IDs below match the floor-plan exactly —
// don't rename them.
// ============================================================================

const ROOM_PHOTOS = {

  /* ── GROUNDS ───────────────────────────────────────────────── */
  verandah: [
    { src: "img/verandah/07.jpeg" },
    { src: "img/verandah/01.jpeg" },
    { src: "img/verandah/02.jpeg" },
    { src: "img/verandah/03.jpeg" },
    { src: "img/verandah/04.jpeg" },
    { src: "img/verandah/05.jpeg" },
    { src: "img/verandah/06.jpeg" },
  ],
  dock: [
    { src: "img/dock/01.jpeg" },
    { src: "img/dock/02.jpeg" },
    { src: "img/dock/03.jpeg" },
    { src: "img/dock/04.jpeg" },
    { src: "img/dock/05.jpeg" },
    { src: "img/dock/06.jpeg" },
    { src: "img/dock/07.jpeg" },
    { src: "img/dock/08.jpeg" },
    { src: "img/dock/09.jpeg" },
  ],
  lawn: [
    { src: "img/lawn/01.jpeg" },
    { src: "img/lawn/02.jpeg" },
    { src: "img/lawn/03.jpeg" },
    { src: "img/lawn/04.jpeg" },
    { src: "img/lawn/05.jpg" },
    { src: "img/lawn/06.jpeg" },
    { src: "img/lawn/07.jpeg" },
    { src: "img/lawn/08.jpeg" },
  ],

  /* ── FIRST FLOOR ───────────────────────────────────────────── */
  kitchen: [],
  dining: [
    { src: "img/dining/01.jpeg" },
  ],
  living: [
    { src: "img/living/01.jpeg" },
  ],
  study: [],
  hall: [],
  porch: [],
  mudroom: [],
  pantry: [],
  powder: [],
  "fbed-stair": [],
  "fbed-east": [],
  "fbed-side": [],
  backhall: [
    { src: "img/backhall/01.jpeg" },
    { src: "img/backhall/02.jpeg" },
    { src: "img/backhall/03.jpeg" },
  ],

  /* ── SECOND FLOOR ──────────────────────────────────────────── */
  captains: [],
  masterBath: [],
  frontE: [],
  frontW: [],
  hallBed: [],
  bunk: [],
  maids: [],
  sleeping: [],
  bath: [],
  nursery: [],
  back: [],
  yellow: [
    { src: "img/yellow/01.png" },
  ],
  bedNW: [],

};

// Resolves an asset path to its bundled blob URL when this file has been
// compiled into a standalone offline build (window.__resources is injected by
// the bundler); otherwise returns the path unchanged for the live site.
function resolveAsset(p) {
  return (typeof window !== "undefined" && window.__resources && window.__resources[p]) || p;
}

// Returns the photo list for a room id (always an array), with each src
// resolved for offline builds.
function photosFor(id) {
  return (ROOM_PHOTOS[id] || []).map(function (ph) {
    return Object.assign({}, ph, { src: resolveAsset(ph.src) });
  });
}

Object.assign(window, { ROOM_PHOTOS, photosFor, resolveAsset });

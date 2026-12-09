const canvas = document.getElementById("game"),
  ctx = canvas.getContext("2d");
let W = 800;
const H = 450,
  T = 32,
  ROWS = 14,
  GRAVITY = 0.6,
  SPEED = 4,
  JUMP = -13,
  NLEV = 150,
  HANG = 240;
const THEMES = [
  {
    sky: ["#6ec3ea", "#e0f6ff"],
    far: "#9bd0a8",
    near: "#5fa36a",
    grass: "#4a9b3a",
    dirt: "#6b4a2b",
  },
  {
    sky: ["#f08a4b", "#ffe0a3"],
    far: "#d98a6a",
    near: "#a65a4a",
    grass: "#9aa13a",
    dirt: "#6a3f2b",
  },
  {
    sky: ["#14122e", "#4a3f7a"],
    far: "#352f66",
    near: "#241f4d",
    grass: "#3f8a7a",
    dirt: "#2f2a4a",
  },
];
// region = 10 stages each. [name, theme, story]
const REG = [
  [
    "Meadow Road",
    0,
    "The Shadow Knight killed your grandfather and sensei, Master Orin. His soul lives on in his iron sword. Take it and walk the road.",
  ],
  [
    "Oakfield Village",
    0,
    "Villagers say the knight wears a face like yours. Grandfather's voice whispers: trust the shards.",
  ],
  [
    "Mossy Caves",
    2,
    "In the dark you feel his spirit guiding your hands. Strange shards fall from the monsters.",
  ],
  [
    "Pine Forest",
    0,
    "Fire wolves prowl between the trees. Grandfather's soul warms your sword.",
  ],
  [
    "Frostpeak Pass",
    2,
    "Snow bites at your armor. Repair it with coins when you can.",
  ],
  [
    "Sandstone Ruins",
    1,
    "Ancient ruins hide the secret of the curse. Grandfather once walked here.",
  ],
  [
    "Lantern Harbor",
    1,
    "A port town begs you to clear the road. 'Be brave,' says the voice in the wind.",
  ],
  [
    "Crystal Caverns",
    2,
    "The crystals hum, calling the Shadow Knight's name. Grandfather's spirit grows faint.",
  ],
  [
    "Stormy Highlands",
    0,
    "Lightning splits the sky. The monsters grow bold, but so do you.",
  ],
  ["Ember Village", 1, "The homes still smoke. The Shadow Knight is close."],
  [
    "Swamp of Echoes",
    2,
    "The swamp repeats your own voice back, twisted. Grandfather's whisper keeps you steady.",
  ],
  ["Skyreach Cliffs", 0, "Wind howls. You can see the dark citadel from here."],
  ["Lava Tunnels", 1, "The heat wears down your armor. Keep it repaired."],
  [
    "Dread Hollow",
    2,
    "Whispers of your own name fill the air. Grandfather gathers the last of his strength.",
  ],
  [
    "Shadow Citadel",
    2,
    "At last. The Shadow Knight waits, wearing your face. Grandfather's soul is with you.",
  ],
];
const BOSSN = [
  ["Slime King", "slime", "#7a3fc8"],
  ["Ember Alpha", "wolf", "#e0552a"],
  ["Frost Bat", "bat", "#5ac8ff"],
  ["Stone Golem", "golem", "#9b7b45"],
  ["Storm Spider", "spider", "#b04aff"],
  ["Dire Pack Lord", "wolf", "#555a66"],
  ["Magma Golem", "golem", "#ff7a2a"],
  ["Glacier Wraith", "ghost", "#aee8ff"],
  ["Toxic Slime", "slime", "#7bd33a"],
  ["Thunder Bat", "bat", "#ffd23f"],
  ["Abyss Spider", "spider", "#2a2a8a"],
  ["Inferno Wolf King", "wolf", "#ff3a1a"],
  ["Crystal Golem", "golem", "#ff7ad9"],
  ["Void Wraith", "ghost", "#6a1a9a"],
  ["The Shadow Knight", "knight", "#22222c"],
];
const STAGES = [
  [
    "The Iron Sword",
    "Dewy Fields",
    "Crooked Fence",
    "Scarecrow Hill",
    "The Old Bridge",
    "Whispering Wheat",
    "Traveler's Rest",
    "Bramble Edge",
    "Crow Watch",
  ],
  [
    "Village Gates",
    "Market Square",
    "The Baker's Plea",
    "Mill Pond",
    "The Blacksmith's Debt",
    "Hollow Oak",
    "Night Watch",
    "Torchlit Lane",
    "The Elder's Secret",
  ],
  [
    "Cave Mouth",
    "Glowworm Tunnel",
    "Dripping Hall",
    "The Mushroom Maze",
    "Echo Chamber",
    "Bat Roost",
    "Underground River",
    "Shard Vein",
    "Collapsed Mine",
  ],
  [
    "Edge of the Pines",
    "Wolf Tracks",
    "Hunter's Cabin",
    "The Ashen Grove",
    "Sap and Embers",
    "Moonlit Clearing",
    "Fallen Giants",
    "Smoke on the Wind",
    "The Burning Trail",
  ],
  [
    "Snowline",
    "Icicle Gorge",
    "Frozen Waterfall",
    "Hermit's Hut",
    "Whiteout",
    "Avalanche Road",
    "Frostbitten Bridge",
    "The Silent Summit",
    "Glacier Steps",
  ],
  [
    "Dune Gate",
    "Buried Statues",
    "Scorpion Steps",
    "Sunken Library",
    "Dry Wells",
    "The Mirage",
    "Pillar Maze",
    "Sandstorm",
    "Tomb of Kings",
  ],
  [
    "Harbor Road",
    "Fish Market",
    "Rope and Rust",
    "The Lantern Pier",
    "Smugglers' Cove",
    "Shipwreck Beach",
    "Tide Pools",
    "Lighthouse Stairs",
    "Storm at Sea",
  ],
  [
    "Glittering Gate",
    "Prism Hall",
    "Humming Walls",
    "Mirror Lake",
    "The Quiet Geode",
    "Shattered Stairs",
    "Amethyst Deep",
    "Lightless Vault",
    "The Singing Crystal",
  ],
  [
    "Windswept Moor",
    "Thunder Ridge",
    "Lightning Rods",
    "The Standing Stones",
    "Rain on Stone",
    "Crag Path",
    "Eagle's Perch",
    "Sheep and Sparks",
    "Storm's Eye",
  ],
  [
    "Ash Road",
    "Smoldering Homes",
    "The Last Well",
    "Charred Chapel",
    "Cinder Fields",
    "Embers of Hope",
    "The Burned Mill",
    "Survivors' Camp",
    "Trail of Soot",
  ],
  [
    "Murk Gate",
    "Frog Choir",
    "Rotting Boardwalk",
    "Will-o-Wisp Lane",
    "Mirror Mud",
    "Hollow Voices",
    "Sunken Cottage",
    "Mangrove Maze",
    "The Whispering Bog",
  ],
  [
    "Cliffside Stairs",
    "Rope Bridges",
    "Cloud Terrace",
    "Falcon Ledge",
    "Hanging Gardens",
    "The Thin Air",
    "Wind Chime Spires",
    "Broken Skybridge",
    "Sight of the Citadel",
  ],
  [
    "Heat Haze",
    "Obsidian Steps",
    "River of Fire",
    "Cooling Vents",
    "The Forge Hall",
    "Molten Falls",
    "Basalt Maze",
    "Smoldering Gate",
    "Furnace Heart",
  ],
  [
    "Whisper Gate",
    "Withered Orchard",
    "Black Lantern Road",
    "The Hollow Tree",
    "Crows Without Names",
    "Fog of Faces",
    "Grave Lane",
    "Mirror of Doubt",
    "The Last Shadow",
  ],
  [
    "Citadel Outskirts",
    "Gate of Thorns",
    "Hall of Banners",
    "The Cracked Throne",
    "Stairs of Night",
    "Dark Armory",
    "Knight's Memory",
    "The Final Stair",
    "Door of Shadows",
  ],
];
const stageName = (i) =>
  i % 10 === 9
    ? i === 149
      ? "Final Duel: The Shadow Knight"
      : "Duel with " + BOSSN[(i + 1) / 10 - 1][0]
    : STAGES[Math.floor(i / 10)][i % 10];
const ELEM = [
  ["Fire", "#e8552a"],
  ["Water", "#4aa8ff"],
  ["Earth", "#9b7b45"],
  ["Wind", "#7fe0b0"],
  ["Ice", "#bfeaff"],
  ["Lightning", "#ffe94a"],
];
const MAT = [
  "Iron",
  "Steel",
  "Silver",
  "Bronze",
  "Gold",
  "Emerald",
  "Sapphire",
  "Ruby",
  "Obsidian",
  "Mythril",
  "Adamantite",
  "Dragonbone",
  "Starforged",
  "Voidsteel",
  "Celestial",
];
const MC = [
  "#9aa5b1",
  "#c5ced6",
  "#e6edf2",
  "#c98a4a",
  "#ffd23f",
  "#3fd07a",
  "#4a7dff",
  "#ff4a5a",
  "#4a3f66",
  "#9ff5ff",
  "#5ce1e6",
  "#f1e0c5",
  "#ffe9a8",
  "#8a5cff",
  "#ffffff",
];
const PETN = [
  "",
  "Hatchling",
  "Crimson Drake",
  "Azure Wyvern",
  "Ivory Dragon",
  "Golden Wyrm",
  "Celestial Dragon",
];
const PCFG = [
  null,
  { cd: 600, n: 1 },
  { cd: 420, n: 1 },
  { cd: 360, n: 2 },
  { cd: 240, n: 3 },
  { cd: 240, n: 4 },
  { cd: 240, n: 5 },
]; // frames between volleys and shots per volley // frames: 10s, 7s, 6s, 4s
const SC = [4, 8, 13, 20, 30, 44, 62, 86, 120],
  SCX = [4, 8, 13, 20, 30, 44, 62, 86, 120, 160, 210, 270, 340, 420],
  PC = [15, 45, 110, 200, 320];
const COSTS = { sword: SCX, armor: SCX, pet: PC, magic: SC },
  MAXL = { sword: 14, armor: 14, pet: 5, magic: 9 };
const MENU = ["New Game", "Load Game", "Settings", "Credits", "Log In"];
const menuLabel = (i) =>
  i === 4
    ? window.Cloud && Cloud.user
      ? "Log Out"
      : "Log In"
    : MENU[i] +
      (i === 1 && hasSave() ? " (Stage " + (save.level + 1) + ")" : "");
const dmgAt = (l) =>
    l <= 9
      ? Math.round(2 * 1.45 ** l)
      : Math.round(2 * 1.45 ** 9 * (1 + 0.3 * (l - 9))),
  swordDmg = () => dmgAt(save.sword);

// ---------- SAVE (browser storage + cloud save when logged in) ----------
const DEF = {
  gold: 0,
  shards: 0,
  sword: 0,
  armor: 0,
  pet: 1,
  dur: 10,
  level: 0,
  best: 0,
  pw: 0,
  max: 0,
  mg: 0,
  hp: 1,
  mp: 1,
  cur: 0,
  sp: 0,
  fu: 0,
};
let save = { ...DEF };
try {
  Object.assign(save, JSON.parse(localStorage.getItem("tinyKnight3") || "{}"));
} catch (e) {}
const persist = () => {
  try {
    localStorage.setItem("tinyKnight3", JSON.stringify(save));
  } catch (e) {}
  if (window.Cloud && Cloud.user) Cloud.push(save);
};
addEventListener("beforeunload", persist);
const hasSave = () =>
  save.level > 0 ||
  save.gold > 0 ||
  save.shards > 0 ||
  save.sword > 0 ||
  save.armor > 0 ||
  save.pet > 1;
window.applyCloudSave = function (o) {
  const n = { ...DEF };
  for (const k in DEF)
    if (Number.isFinite(o[k])) n[k] = Math.max(0, Math.floor(o[k]));
  n.pet = Math.max(1, Math.min(6, n.pet));
  n.sword = Math.min(14, n.sword);
  n.armor = Math.min(14, n.armor);
  n.level = Math.min(NLEV - 1, n.level);
  n.dur = Math.min(10, n.dur);
  n.mg = Math.min(9, n.mg);
  n.hp = Math.min(9, n.hp);
  n.mp = Math.min(9, n.mp);
  n.cur = Math.min(30, n.cur);
  n.sp = n.sp ? 1 : 0;
  n.fu = n.fu ? 1 : 0;
  save = n;
  try {
    localStorage.setItem("tinyKnight3", JSON.stringify(save));
  } catch (e) {}
  toast = "Progress loaded";
  toastT = 180;
};
window.getLocalSave = () => save;
const eff = () => (save.dur > 0 ? save.armor : 0);

// ---------- STATE ----------
let state = "title",
  menu = 0,
  toast = "",
  toastT = 0,
  levelIndex = 0,
  lvl,
  tiles,
  coins = [],
  enemies = [],
  spikes = [],
  goal,
  boss = null,
  shots = [];
let score = 0,
  hearts = 3,
  maxH = 3,
  tick = 0,
  lt = 0,
  camX = 0,
  coyote = 0,
  buffer = 0,
  prevJ = false,
  prevA = false,
  shopNext = 0,
  lastSafe = { x: 40, y: 300 };
const particles = [],
  pet = {
    x: 40,
    y: 300,
    w: 20,
    h: 16,
    vx: 0,
    vy: 0,
    cd: 300,
    ground: false,
    hitX: false,
  };
const player = {
  x: 40,
  y: 300,
  w: 22,
  h: 30,
  vx: 0,
  vy: 0,
  face: 1,
  ground: false,
  anim: 0,
  inv: 0,
  atk: 0,
  atkCd: 0,
  hang: null,
  hcool: 0,
};

// ---------- LEVELS ----------
function rng(s) {
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function loadLevel(i) {
  levelIndex = i;
  lvl = makeLevel(i);
  tiles = Array.from({ length: ROWS }, () => new Array(lvl.w).fill(false));
  for (const [a, b] of lvl.ground)
    for (let c = a; c < b; c++) {
      tiles[12][c] = tiles[13][c] = true;
    }
  for (const [c, r, n] of lvl.plats)
    for (let k = 0; k < n; k++) if (c + k < lvl.w) tiles[r][c + k] = true;
  for (const [c, w, h] of lvl.hills || [])
    for (let k = 0; k < w; k++) {
      const hh = Math.min(h, 1 + Math.min(k, w - 1 - k));
      for (let rr = 12 - hh; rr < 12; rr++) tiles[rr][c + k] = true;
    }
  coins = [];
  for (const [c, r, n] of lvl.coins)
    for (let k = 0; k < n; k++) {
      if (tiles[r] && tiles[r][c + k]) continue;
      if (r === 11 && lvl.spikes.some((sp) => Math.abs(c + k - sp) <= 1))
        continue;
      coins.push({ x: (c + k) * T + 16, y: r * T + 16, got: false });
    }
  const sp = Math.min(2.6, 0.8 + i * 0.012),
    D = dmgAt(Math.min(9, Math.floor(i / 16)));
  enemies = lvl.enemies.map((o) => {
    const kd = o.kind || "slime",
      K = KIND[kd],
      h = Math.max(2, Math.round(HITS[o.lv - 1] * D * K.hp)),
      dm = 1 + Math.floor(i / 60) + (o.lv >= 3 ? 1 : 0) + (K.dm || 0),
      v = (o.el === 5 ? sp * 1.4 : sp) * K.sp,
      y0 = K.fly ? 8 * T + (o.col % 4) * 12 : 11 * T;
    return {
      x: o.col * T + 3,
      y: y0,
      by: y0,
      w: K.w,
      h: K.h,
      vx: -v,
      vy: 0,
      sp: v,
      hp: h,
      max: h,
      kind: kd,
      wolf: kd === "wolf",
      fly: !!K.fly,
      el: o.el,
      lv: o.lv,
      sh: o.el === 1 ? 1 : o.el === 4 ? h * 0.3 : 0,
      shT: 0,
      bt: 0,
      bd: 0,
      dm,
      alive: true,
      squash: 0,
      flash: 0,
      ground: false,
      cool: 0,
      anim: 0,
      fcd: 90 + Math.floor(Math.random() * 150),
      guard: 0,
      gcd: 0,
    };
  });
  spikes = lvl.spikes.map((c) => ({
    x: c * T + 4,
    y: 11 * T + 14,
    w: T - 8,
    h: 18,
    col: c,
  }));
  goal = { x: lvl.goal * T, y: 8 * T, w: T, h: 4 * T, active: !lvl.boss };
  const k = (i + 1) / 10,
    bs = BOSSN[k - 1] || BOSSN[0];
  boss = lvl.boss
    ? (() => {
        const t = bs[1],
          [w, h] = BSZ[t],
          hp = Math.round(25 * k + 3 * k * k);
        return {
          x: 16 * T,
          y: 12 * T - h,
          w,
          h,
          vx: 0,
          vy: 0,
          hp,
          max: hp,
          t: 90,
          k,
          sp: (1 + Math.min(k, 10) * 0.1) * (t === "golem" ? 0.6 : 1),
          dm: 1 + Math.floor(k / 4),
          type: t,
          name: bs[0],
          col: bs[2],
          dead: false,
          flash: 0,
          ground: false,
          fly: t === "bat" || t === "ghost",
        };
      })()
    : null;
  maxH = 3 + Math.min(9, eff());
  hearts = save.cur > 0 ? Math.min(maxH, save.cur) : maxH;
  shots = [];
  particles.length = 0;
  lt = 0;
  camX = 0;
  pws = [];
  bolts = [];
  pcd = 0;
  if (save.max >= 100 && !((save.pw >> 5) & 1)) {
    save.pw |= 32;
    persist();
  }
  if (save.pw && !((save.pw >> pi) & 1)) cycle();
  mana = maxMana();
  combo = 1;
  comboT = 0;
  rings = [];
  ghosts = [];
  pops = [];
  skyQ = [];
  mshots = [];
  slashes = [];
  swC = 1;
  swT = 0;
  for (const [c, r] of lvl.gems || [])
    coins.push({ x: c * T + 16, y: r * T + 16, got: false, gem: true });
  clouds = (lvl.clouds || []).map(([c, r, w]) => ({
    x: c * T,
    y: r * T,
    w: (w || 3) * T,
    h: 14,
    s: 0,
    t: 0,
    stood: false,
  }));
  caveT = 0;
  dlg = null;
  cave = lvl.cave
    ? { x: lvl.cave.a * T, y: 12 * T - 96, w: 64, h: 96, used: false }
    : null;
  npc = lvl.village
    ? { x: 6 * T, y: 12 * T - 32, w: 20, h: 32, talked: false }
    : null;
  if (i >= 64 && !save.sp) {
    save.sp = 1;
    persist();
    dlg = {
      t: 360,
      who: "Orin's spirit",
      text:
        "The Wind Step awakens in you. Hold [" +
        keyName(SET.bind.sprint) +
        "] to sprint.",
    };
  }
  if (i >= 79 && !save.fu) {
    save.fu = 1;
    persist();
    dlg = {
      t: 420,
      who: "Orin's spirit",
      text:
        "Fusion awakens. Press [" +
        keyName(SET.bind.fuse) +
        "] to infuse your slashes with your current element.",
    };
  }
  Object.assign(player, {
    x: 40,
    y: 12 * T - 30,
    vx: 0,
    vy: 0,
    inv: 90,
    atk: 0,
    atkCd: 0,
    hang: null,
    hcool: 0,
  });
  lastSafe = { x: 40, y: 12 * T - 30 };
  Object.assign(pet, {
    x: 40,
    y: 300,
    vx: 0,
    vy: 0,
    cd: Math.floor(PCFG[save.pet].cd / 2),
  });
}
function begin(i) {
  loadLevel(i);
  typeT = 0;
  state = i % 10 === 0 ? "story" : "play";
}
function advance() {
  const st = storyText();
  if (st && typeT < st.length) {
    typeT = 1e9;
    return;
  }
  if (state === "story") state = "play";
  else if (state === "camp") {
    if (campT > 20) leaveCamp();
  } else if (state === "pages") {
    pageI++;
    typeT = 0;
    if (pageI >= pagesArr.length) pageThen();
  } else if (state === "clear") {
    if (levelIndex >= NLEV - 1) {
      pagesTitle = "Epilogue";
      showPages(OUTRO, () => {
        state = "win";
      });
    } else {
      shopNext = levelIndex + 1;
      state = "shop";
    }
  } else if (state === "over") {
    shopNext = levelIndex;
    state = "shop";
  } else if (state === "shop") begin(shopNext);
  else if (state === "win" || state === "credits") state = "title";
}
function menuAct(i) {
  if (i === 0) {
    if (
      hasSave() &&
      !confirm("Start a new game? Your saved progress will be erased.")
    )
      return;
    save = { ...DEF };
    persist();
    score = 0;
    pagesTitle = "Prologue";
    showPages(INTRO, () => begin(0));
  } else if (i === 1) {
    score = 0;
    begin(save.level);
  } else if (i === 2) openSettings();
  else if (i === 3) state = "credits";
  else if (window.Cloud) {
    if (Cloud.user) Cloud.logout();
    else Cloud.show();
  } else {
    toast = "Login is not set up yet";
    toastT = 180;
  }
}
const LV = (k) =>
    k === "pet" ? save.pet - 1 : k === "magic" ? save.mg : save[k],
  repairCost = () => (10 - save.dur) * (5 + save.armor * 5);
function buy(k) {
  if (k === "repair") {
    const c = repairCost();
    if (save.dur >= 10 || save.gold < c) {
      beep(150, 0.15);
      return;
    }
    save.gold -= c;
    save.dur = 10;
    persist();
    sfx.coin();
    return;
  }
  if (k === "fullheal") {
    const mh = 3 + Math.min(9, eff());
    if (save.shards < 6 || !(save.cur > 0 && save.cur < mh)) {
      beep(150, 0.15);
      return;
    }
    save.shards -= 6;
    save.cur = 0;
    persist();
    sfx.coin();
    return;
  }
  if (k === "bundle") {
    if (save.shards < 10 || (save.hp >= 9 && save.mp >= 9)) {
      beep(150, 0.15);
      return;
    }
    save.shards -= 10;
    save.hp = Math.min(9, save.hp + 3);
    save.mp = Math.min(9, save.mp + 3);
    persist();
    sfx.coin();
    return;
  }
  if (k === "sh10" || k === "sh40") {
    const c = k === "sh10" ? 250 : 900,
      n = k === "sh10" ? 10 : 40;
    if (save.gold < c) {
      beep(150, 0.15);
      return;
    }
    save.gold -= c;
    save.shards += n;
    persist();
    sfx.coin();
    return;
  }
  if (k === "hpot" || k === "mpot") {
    const f = k === "hpot" ? "hp" : "mp",
      c = k === "hpot" ? 15 : 12;
    if (save[f] >= 9 || save.gold < c) {
      beep(150, 0.15);
      return;
    }
    save.gold -= c;
    save[f]++;
    persist();
    sfx.coin();
    return;
  }
  const l = LV(k);
  if (l >= MAXL[k]) return;
  if (save.shards < COSTS[k][l]) {
    beep(150, 0.15);
    return;
  }
  save.shards -= COSTS[k][l];
  if (k === "pet") save.pet++;
  else if (k === "magic") save.mg++;
  else save[k]++;
  persist();
  sfx.coin();
}

// ---------- SOUND ----------
let audioCtx = null;
function initAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {}
  }
}
function beep(f, d, type = "square", v = 0.05, slide = null) {
  if (!audioCtx) return;
  const o = audioCtx.createOscillator(),
    g = audioCtx.createGain(),
    t = audioCtx.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(Math.max(0.0002, v * SET.m * SET.s * 1.5), t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g);
  g.connect(audioCtx.destination);
  o.start();
  o.stop(t + d);
}
const sfx = {
  jump: () => beep(300, 0.15, "square", 0.05, 600),
  coin: () => {
    beep(988, 0.07);
    setTimeout(() => beep(1319, 0.12), 60);
  },
  swing: () => beep(500, 0.1, "sawtooth", 0.04, 200),
  stomp: () => beep(200, 0.12, "triangle", 0.1, 80),
  hit: () => beep(180, 0.35, "sawtooth", 0.1, 40),
  fire: () => beep(260, 0.3, "sawtooth", 0.07, 90),
  win: () =>
    [523, 659, 784, 1047].forEach((f, i) =>
      setTimeout(() => beep(f, 0.15, "triangle", 0.08), i * 110),
    ),
  over: () => beep(300, 0.8, "sawtooth", 0.1, 40),
};

// ---------- INPUT ----------
const keys = {},
  touch = {
    left: false,
    right: false,
    jump: false,
    attack: false,
    power: false,
    cycle: false,
    interact: false,
    heal: false,
    manap: false,
    sprint: false,
    fuse: false,
  };
let touchMode =
  typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;
document.addEventListener("keydown", (e) => {
  if (e.target && e.target.tagName === "INPUT") return;
  if (hotkeys(e)) return;
  keys[e.code] = true;
  if (
    ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
      e.code,
    )
  )
    e.preventDefault();
  initAudio();
  if (e.repeat) return;
  if (state === "shop") {
    const m =
      SROWS[shopTab][{ Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 }[e.code]];
    if (m) buy(m);
    if (e.code === "Tab") {
      shopTab = (shopTab + 1) % 3;
      e.preventDefault();
    }
    if (e.code === "Enter") advance();
  } else if (state === "title") {
    if (e.code === "ArrowUp" || e.code === "KeyW")
      menu = (menu + MENU.length - 1) % MENU.length;
    if (e.code === "ArrowDown" || e.code === "KeyS")
      menu = (menu + 1) % MENU.length;
    if (e.code === "Enter" || e.code === "Space") menuAct(menu);
  } else if (
    state !== "play" &&
    (e.code === "Enter" ||
      e.code === "Space" ||
      e.code === "Escape" ||
      storyText() !== "")
  )
    advance();
});
document.addEventListener("keyup", (e) => (keys[e.code] = false));
const POW = [
  { n: "Fire", c: "#ff7a2a", st: 1, cd: 180, mp: 10 },
  { n: "Water", c: "#4aa8ff", st: 0, cd: 200, mp: 14 },
  { n: "Earth", c: "#a98a55", st: 3, cd: 240, mp: 14 },
  { n: "Wind", c: "#9ff5c8", st: 2, cd: 150, mp: 8 },
  { n: "Ice", c: "#bfeaff", st: 3, cd: 210, mp: 14 },
  { n: "Lightning", c: "#ffe94a", st: -1, cd: 300, mp: 35 },
];
const POWSTORY = [
  "Grandfather's soul stirs in his sword. FIRE awakens in your hands. Press E to use it and Q to switch.",
  "A cool wind answers his whisper. WATER flows through you and heals your wounds.",
  "The ground trembles. EARTH hardens your skin like stone.",
  "The air bends around you. WIND cuts like a thousand blades.",
  "Frost spreads from your sword. ICE freezes whatever it touches.",
  "At stage 100 the sky answers Orin's call. LIGHTNING crackles through your blade. 'The storm is yours, child.'",
];
let pi = 0,
  pcd = 0,
  pws = [],
  bolts = [],
  flash = 0,
  clearMsg = null;
let stab = 0,
  prevState = "title",
  rebind = null,
  mapSel = 0,
  drag = null,
  hoverStage = -1,
  prevP = false,
  prevC = false;
const ACTS = [
  ["left", "Move left"],
  ["right", "Move right"],
  ["jump", "Jump / climb"],
  ["attack", "Attack"],
  ["power", "Use power"],
  ["cycle", "Switch power"],
  ["interact", "Enter cave / talk"],
  ["heal", "Healing potion"],
  ["manap", "Magic potion"],
  ["sprint", "Sprint (from stage 65)"],
  ["fuse", "Fusion (from stage 80)"],
];
const ALT = {
    left: "ArrowLeft",
    right: "ArrowRight",
    jump: "ArrowUp",
    attack: "KeyJ",
    interact: "ArrowDown",
  },
  DEFB = {
    left: "KeyA",
    right: "KeyD",
    jump: "Space",
    attack: "KeyX",
    power: "KeyE",
    cycle: "KeyQ",
    interact: "KeyF",
    heal: "KeyH",
    manap: "KeyM",
    sprint: "ShiftLeft",
    fuse: "KeyV",
  };
const MROWS = [
    ["left", "Left click"],
    ["right", "Right click"],
    ["wheel", "Mouse wheel"],
  ],
  MOPT = {
    left: ["attack", "jump", "power", "none"],
    right: ["attack", "jump", "power", "none"],
    wheel: ["cycle", "none"],
  },
  MNAME = {
    attack: "Attack",
    jump: "Jump",
    power: "Use power",
    cycle: "Switch power",
    none: "Nothing",
  },
  DEFM = { left: "attack", right: "power", wheel: "cycle" };
const mouseAct = {},
  mouseBtn = new Map();
let SET = {
  m: 0.8,
  v: 0.8,
  s: 0.8,
  btn: 1,
  flip: false,
  op: 0.6,
  pos: {},
  scl: {},
  bind: { ...DEFB },
  mouse: { ...DEFM },
};
try {
  const o = JSON.parse(localStorage.getItem("tinyKnightSet") || "{}");
  if (o.bind) Object.assign(SET.bind, o.bind);
  if (o.mouse) Object.assign(SET.mouse, o.mouse);
  for (const k of ["m", "v", "s", "btn"])
    if (Number.isFinite(o[k])) SET[k] = o[k];
  SET.flip = !!o.flip;
  if (Number.isFinite(o.op)) SET.op = o.op;
  if (o.pos && typeof o.pos === "object") SET.pos = o.pos;
  if (o.scl && typeof o.scl === "object") SET.scl = o.scl;
} catch (e) {}
const saveSet = () => {
  try {
    localStorage.setItem("tinyKnightSet", JSON.stringify(SET));
  } catch (e) {}
};
const held = (a) =>
  keys[SET.bind[a]] || keys[ALT[a]] || touch[a] || mouseAct[a];
const keyName = (c) =>
  c === "ShiftLeft" || c === "ShiftRight"
    ? "Shift"
    : c.replace("Key", "").replace("Arrow", "").replace("Digit", "");
let PH = 0; // height of the control panel under the game (0 = controls drawn over the game)
function layout() {
  const o = {},
    B = {
      left: [78, 372, 46],
      right: [192, 372, 46],
      jump: [728, 370, 54],
      attack: [622, 396, 44],
      power: [652, 298, 36],
      fuse: [742, 274, 28],
      cycle: [574, 340, 22],
      sprint: [120, 288, 30],
      interact: [400, 330, 34],
      heal: [40, 236, 22],
      manap: [40, 184, 22],
    };
  for (const k in B) {
    const [x, y, r] = B[k],
      xr = x > 400 ? x + (W - 800) : x === 400 ? W / 2 : x;
    o[k] = { x: SET.flip ? W - xr : xr, y, r: r * SET.btn };
  }
  for (const k in o) {
    const p = SET.pos[k];
    if (p) {
      o[k].x = p[0] * W;
      o[k].y = p[1] * H;
    }
    if (SET.scl[k]) o[k].r *= SET.scl[k];
  }
  return o;
}
function applyLayout() {
  const portrait = innerHeight > innerWidth;
  PH = 0;
  // the game view stretches to the screen's shape, so it fills the whole screen with no black bars
  const bx = document.getElementById("box"),
    bw = bx && bx.clientWidth ? bx.clientWidth : innerWidth,
    bh = bx && bx.clientHeight ? bx.clientHeight : innerHeight;
  const nw = Math.max(800, Math.min(1040, Math.round((H * bw) / bh)));
  if (nw !== W || canvas.width !== nw) {
    W = nw;
    canvas.width = W;
  }
  if (canvas.height !== H) canvas.height = H;
  btns = layout();
  const r = document.getElementById("rotate");
  if (r && r.classList) r.classList.toggle("show", touchMode && portrait);
  if (window.fitCanvas) window.fitCanvas();
}
addEventListener("resize", applyLayout);
addEventListener("orientationchange", () => setTimeout(applyLayout, 250));
let btns = layout();
applyLayout();
const visible = (k) =>
  state === "editctl"
    ? true
    : k === "power" || k === "cycle"
      ? !!save.pw
      : k === "heal"
        ? save.hp > 0
        : k === "manap"
          ? save.mp > 0
          : k === "interact"
            ? !!nearI()
            : k === "sprint"
              ? !!save.sp
              : k === "fuse"
                ? !!save.fu
                : true;
function voice(kind) {
  // synthesized character voice (a shout)
  if (!audioCtx) return;
  const vol = SET.m * SET.v;
  if (vol < 0.02) return;
  const t = audioCtx.currentTime,
    d = kind === "hurt" ? 0.3 : kind === "power" ? 0.4 : 0.2,
    f0 =
      (kind === "hurt" ? 150 : kind === "power" ? 210 : 240) *
      (0.92 + Math.random() * 0.16);
  const o = audioCtx.createOscillator(),
    g = audioCtx.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f0 * 0.62, t + d);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.25 * vol), t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g);
  for (const fr of [kind === "hurt" ? 500 : 850, 1400]) {
    const b = audioCtx.createBiquadFilter();
    b.type = "bandpass";
    b.frequency.value = fr;
    b.Q.value = 4;
    g.connect(b);
    b.connect(audioCtx.destination);
  }
  o.start(t);
  o.stop(t + d + 0.05);
}
let fuseM = 1,
  slashes = [],
  swC = 1,
  swT = 0,
  fused = false,
  prevF = false,
  skyQ = [],
  mshots = [],
  sprinting = false,
  pops = [],
  combo = 1,
  comboT = 0,
  rings = [],
  clouds = [],
  ghosts = [],
  campT = 0,
  typeT = 0,
  mana = 40,
  caveT = 0,
  cave = null,
  npc = null,
  dlg = null,
  prevI = false,
  prevH = false,
  prevM = false,
  pagesArr = [],
  pageI = 0,
  pageThen = null,
  pagesTitle = "Prologue",
  clearTitle = "A new power!",
  shopTab = 0;
const maxMana = () => 40 + save.mg * 10,
  charLevel = () => 1 + save.sword + save.armor + save.pet - 1 + save.mg;
const INTRO = [
  "Long ago, the old knight Master Orin guarded the Shadow Crown, a relic that feeds on fear. He was also your grandfather and your teacher.",
  "One night the Shadow Knight came to your village, wearing a face just like your own. Orin stood in his way so that you could live.",
  "As he died, his soul flowed into the iron sword in your hands. 'Find the Shadow Citadel,' it whispered. 'End the evil, and my spirit can rest.'",
  "Your mission: cross fifteen lands, grow stronger, and defeat the evil that killed your grandfather.",
];
const OUTRO = [
  "The Shadow Knight kneels and the dark helmet falls away. Beneath it is only shadow: the Crown's curse, wearing your face.",
  "With one last cut, the Shadow Crown breaks. The curse unravels, and the land breathes again.",
  "Grandfather's soul rises from the sword like a warm light. 'You did it, my child. Now I can rest.'",
  "You carry the iron sword home to the village. The road behind you is quiet at last.",
];
const BOSSQ = [
  "Orin whispers: 'A guardian of the Crown falls. Keep going, child.'",
  "'You are stronger than you know,' says the voice in your sword.",
  "'The citadel draws closer. I am proud of you,' Orin murmurs.",
  "'Rest when you can. The road is long,' says Grandfather.",
  "'Not far now,' whispers the spirit in the blade.",
];
const NPCL = [
  "Orin's grandson! He trained half this village. Take the road north and be careful.",
  "A knight with your face burned the mill last night. Orin would be proud of you.",
  "Caves are safe places to rest, and they cut the road short. Look for the arched stone doors.",
  "Fire wolves have taken these woods. Use your magic, but watch your magic reserve.",
  "Bring potions. The pass is long and cold.",
  "The ruins hold records of the Shadow Crown. The curse began here.",
  "Sailors say the citadel appears on stormy nights. They are afraid to speak of it.",
  "The crystals sing the Shadow Knight's name. Do not listen for long.",
  "Lightning follows travelers here. Some call it Orin's blessing.",
  "The knight passed through here. The fires still burn, and so does my anger.",
  "Your own voice answers from the mud. Ignore it and keep walking.",
  "You can see the citadel from here. This is your last chance to turn back.",
  "Keep your armor repaired. The heat here wears it down fast.",
  "The Shadow Knight fears no one but you. You are the face he borrowed.",
  "The gate is ahead. Orin's soul is with you. End this, for all of us.",
];
function showPages(p, then) {
  pagesArr = p;
  pageI = 0;
  typeT = 0;
  pageThen = then;
  state = "pages";
}
function nearI() {
  if (state !== "play") return null;
  if (cave && overlap(player, cave)) return "cave";
  if (npc && Math.abs(player.x - npc.x) < 48 && Math.abs(player.y - npc.y) < 40)
    return "npc";
  return null;
}
function interact() {
  const n = nearI();
  if (n === "cave") {
    caveT = 70;
    beep(200, 0.5, "triangle", 0.06, 90);
  } else if (n === "npc") {
    dlg = { t: 320, who: "Villager", text: NPCL[Math.floor(levelIndex / 10)] };
    if (!npc.talked) {
      npc.talked = true;
      hearts = Math.min(maxH, hearts + 1);
    }
  }
}
function useHeal() {
  if (save.hp <= 0 || hearts >= maxH) return;
  save.hp--;
  hearts = Math.min(maxH, hearts + 3);
  sfx.coin();
  burst(player.x + 11, player.y + 10, "#ff6b8a", 10);
  persist();
}
function useMana() {
  if (save.mp <= 0 || mana >= maxMana()) return;
  save.mp--;
  mana = Math.min(maxMana(), mana + 40);
  sfx.coin();
  burst(player.x + 11, player.y + 10, "#6ab4ff", 10);
  persist();
}
const mUp = (e) => {
  const a = mouseBtn.get(e.pointerId);
  if (a) {
    mouseAct[a] = false;
    mouseBtn.delete(e.pointerId);
  }
};
canvas.addEventListener("pointerup", mUp);
canvas.addEventListener("pointercancel", mUp);
canvas.addEventListener(
  "wheel",
  (e) => {
    if (state === "play" && SET.mouse.wheel === "cycle") {
      e.preventDefault();
      cycle();
    }
  },
  { passive: false },
);
function drawScenery() {
  for (const c of clouds) {
    const a =
      c.s === 0 ? 1 : c.s === 1 ? 1 - c.t / 20 : c.s === 3 ? c.t / 20 : 0.12;
    if (a <= 0) continue;
    ctx.globalAlpha = a;
    const x = c.x - camX;
    ctx.fillStyle = "#fff";
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.ellipse(
        x + 14 + k * 22 * (c.w / 96),
        c.y + 10 - (k % 2) * 4,
        22,
        12,
        0,
        0,
        6.28,
      );
      ctx.fill();
    }
    ctx.fillStyle = "#dbe9f7";
    ctx.fillRect(x + 4, c.y + 10, c.w - 8, 6);
    ctx.globalAlpha = 1;
  }
  if (lvl.village)
    for (const c of [2, 8]) {
      const x = c * T - camX,
        y = 12 * T;
      ctx.fillStyle = "#b8845a";
      ctx.fillRect(x, y - 62, 96, 62);
      ctx.fillStyle = "#7a3b2e";
      ctx.beginPath();
      ctx.moveTo(x - 8, y - 62);
      ctx.lineTo(x + 48, y - 100);
      ctx.lineTo(x + 104, y - 62);
      ctx.fill();
      ctx.fillStyle = "#4a2e1c";
      ctx.fillRect(x + 38, y - 34, 20, 34);
      ctx.fillStyle = "#ffe08a";
      ctx.fillRect(x + 10, y - 48, 16, 14);
      ctx.fillRect(x + 70, y - 48, 16, 14);
    }
  if (cave)
    for (const [cx, lab] of [[cave.x, "Cave"]]) {
      const x = cx - camX,
        y = 12 * T;
      ctx.fillStyle = "#5a5560";
      ctx.fillRect(x - 8, y - 100, 80, 100);
      ctx.beginPath();
      ctx.arc(x + 32, y - 100, 40, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#0e0b14";
      ctx.fillRect(x + 6, y - 70, 52, 70);
      ctx.beginPath();
      ctx.arc(x + 32, y - 70, 26, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle =
        "rgba(255,170,60," + (0.3 + 0.12 * Math.sin(tick * 0.2)) + ")";
      ctx.beginPath();
      ctx.arc(x + 32, y - 30, 30, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#7fe0ff";
      ctx.fillRect(x - 6, y - 92, 5, 10);
      ctx.fillStyle = "#ff7ad9";
      ctx.fillRect(x + 66, y - 84, 5, 10);
      ctx.fillStyle = "#fff";
      ctx.font = "12px Georgia";
      ctx.textAlign = "center";
      ctx.fillText(lab, x + 32, y - 108);
    }
  if (npc) {
    const x = npc.x - camX,
      y = npc.y;
    ctx.fillStyle = "#6a8f4a";
    ctx.fillRect(x, y + 12, 20, 20);
    ctx.fillStyle = "#e8c9a0";
    ctx.beginPath();
    ctx.arc(x + 10, y + 8, 8, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#7a5a2a";
    ctx.fillRect(x + 2, y - 1, 16, 5);
    if (!npc.talked) {
      ctx.fillStyle = "#ffd23f";
      ctx.font = "bold 18px Georgia";
      ctx.textAlign = "center";
      ctx.fillText("!", x + 10, y - 8);
    }
  }
}
function drawBgVillage() {
  for (let i = 0; i < 9; i++) {
    const x =
      ((((i * 150 - camX * 0.5) % (W + 150)) + (W + 150)) % (W + 150)) - 75;
    ctx.fillStyle = "rgba(50,36,46,.55)";
    ctx.fillRect(x, 330, 56, 34);
    ctx.beginPath();
    ctx.moveTo(x - 6, 330);
    ctx.lineTo(x + 28, 308);
    ctx.lineTo(x + 62, 330);
    ctx.fill();
    ctx.fillStyle = "rgba(255,210,100,.7)";
    ctx.fillRect(x + 22, 342, 10, 12);
  }
}
function lvBar(x, y, w, l, max, col) {
  const g = 3,
    sw = (w - (max - 1) * g) / max;
  for (let i = 0; i < max; i++) {
    ctx.fillStyle = i < l ? col : "#3a3580";
    ctx.fillRect(x + i * (sw + g), y, sw, 8);
  }
}
const SHOPTABS = ["Upgrades (shards)", "Supplies (coins)", "Shard Shop"],
  SROWS = [
    ["sword", "armor", "pet", "magic"],
    ["repair", "hpot", "mpot"],
    ["fullheal", "bundle", "sh10", "sh40"],
  ],
  shopRect = (i) => ({ x: 100, y: 106 + i * 64, w: 600, h: 58 });
function drawShop() {
  ctx.fillStyle = "#1b1740";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffd23f";
  ctx.font = "bold 28px Georgia";
  ctx.fillText("Blacksmith, Apothecary and Dragon Keeper", W / 2, 32);
  ctx.font = "16px Georgia";
  ctx.fillStyle = "#fff";
  ctx.fillText(
    "Level " +
      charLevel() +
      "     Shards: " +
      save.shards +
      "     Coins: " +
      save.gold +
      "     Next: Stage " +
      (shopNext + 1) +
      ": " +
      stageName(shopNext),
    W / 2,
    56,
  );
  SHOPTABS.forEach((t, i) => {
    const sel = i === shopTab;
    ctx.fillStyle = sel ? "#ffd23f" : "#2a2563";
    ctx.fillRect(130 + i * 200, 66, 190, 28);
    ctx.fillStyle = sel ? "#1a1405" : "#fff";
    ctx.font = "bold 15px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(t, 225 + i * 200, 85);
  });
  const info = {
    sword: [
      MAT[save.sword] + " Sword",
      "Slash damage " +
        (dmgAt(save.sword) * 1.5).toFixed(1) +
        (save.sword < 14
          ? " → " +
            MAT[save.sword + 1] +
            " " +
            (dmgAt(save.sword + 1) * 1.5).toFixed(1)
          : ""),
    ],
    armor: [
      MAT[save.armor] + " Armor",
      "Hearts " +
        (3 + Math.min(9, save.armor)) +
        (save.armor > 9
          ? "  Damage -" + Math.floor((save.armor - 8) / 2)
          : "") +
        (save.armor < 14 ? " → " + MAT[save.armor + 1] : "") +
        "   Durability " +
        save.dur +
        "/10",
    ],
    pet: [
      "Dragon: " + PETN[save.pet],
      save.pet < 6
        ? "Evolve into " +
          PETN[save.pet + 1] +
          " (" +
          [
            "",
            "",
            "1 shot / 7s",
            "2 shots / 6s",
            "3 shots / 4s",
            "4 shots / 4s",
            "5 shots / 4s",
          ][save.pet + 1] +
          ")"
        : "Fully evolved: 5 counter-element shots every 4 seconds",
    ],
    magic: [
      "Magic Core",
      "Max magic " +
        maxMana() +
        (save.mg < 9 ? " → " + (maxMana() + 10) : "") +
        "  (powers use magic)",
    ],
    repair: [
      "Repair armor",
      "Broken armor gives no bonus hearts. Restores durability to 10.",
    ],
    hpot: [
      "Healing potion",
      "Heals 3 hearts. You have " +
        save.hp +
        " / 9.  Key: " +
        keyName(SET.bind.heal),
    ],
    mpot: [
      "Magic potion",
      "Restores 40 magic. You have " +
        save.mp +
        " / 9.  Key: " +
        keyName(SET.bind.manap),
    ],
    fullheal: [
      "Heart restore",
      "Refills your hearts to full for the next stage." +
        (save.cur > 0
          ? " Now: " + save.cur + " hearts."
          : " Your hearts are full."),
    ],
    bundle: [
      "Potion bundle",
      "+3 healing and +3 magic potions (9 of each at most).",
    ],
    sh10: ["Buy 10 shards", "Trade 250 coins for 10 shards."],
    sh40: ["Buy 40 shards", "Trade 900 coins for 40 shards (best rate)."],
  };
  SROWS[shopTab].forEach((k, i) => {
    const r = shopRect(i),
      coin =
        k === "repair" ||
        k === "hpot" ||
        k === "mpot" ||
        k === "sh10" ||
        k === "sh40";
    const max =
      k === "repair"
        ? save.dur >= 10
        : k === "hpot"
          ? save.hp >= 9
          : k === "mpot"
            ? save.mp >= 9
            : k === "fullheal"
              ? !(save.cur > 0 && save.cur < 3 + Math.min(9, eff()))
              : k === "bundle"
                ? save.hp >= 9 && save.mp >= 9
                : k === "sh10" || k === "sh40"
                  ? false
                  : LV(k) >= MAXL[k];
    const cost = max
        ? 0
        : k === "repair"
          ? repairCost()
          : k === "hpot"
            ? 15
            : k === "mpot"
              ? 12
              : k === "fullheal"
                ? 6
                : k === "bundle"
                  ? 10
                  : k === "sh10"
                    ? 250
                    : k === "sh40"
                      ? 900
                      : COSTS[k][LV(k)],
      can = !max && (coin ? save.gold : save.shards) >= cost;
    ctx.fillStyle = "#2a2563";
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = can ? "#5be37d" : "#444a8a";
    ctx.lineWidth = 3;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = "bold 19px Georgia";
    ctx.fillText(i + 1 + "  " + info[k][0], r.x + 14, r.y + 22);
    ctx.font = "14px Georgia";
    ctx.fillStyle = "#c9c5ff";
    ctx.fillText(info[k][1], r.x + 14, r.y + 40);
    const b = {
      sword: [save.sword, 14, "#ffd23f"],
      armor: [save.armor, 14, "#7fe0ff"],
      magic: [save.mg, 9, "#4aa8ff"],
      pet: [save.pet - 1, 5, "#ff7a2a"],
      repair: [save.dur, 10, "#5be37d"],
      hpot: [save.hp, 9, "#ff6b8a"],
      mpot: [save.mp, 9, "#6ab4ff"],
    }[k];
    if (b) lvBar(r.x + 14, r.y + 46, 220, b[0], b[1], b[2]);
    ctx.textAlign = "right";
    ctx.font = "bold 19px Georgia";
    ctx.fillStyle = max ? "#ffd23f" : can ? "#5be37d" : "#ff8a8a";
    ctx.fillText(
      max
        ? k === "repair"
          ? "Perfect"
          : k === "fullheal"
            ? "Hearts full"
            : "MAX"
        : cost + (coin ? " coins" : " shards"),
      r.x + r.w - 14,
      r.y + 36,
    );
  });
  ctx.fillStyle = "#c9c5ff";
  ctx.font = "13px Georgia";
  ctx.textAlign = "center";
  ctx.fillText(
    "Tab: switch pages (3). 1-4 or click: buy. Hearts carry over; the Shard Shop can restore them.",
    W / 2,
    364,
  );
  ctx.fillStyle = "#ffd23f";
  ctx.fillRect(300, 372, 200, 42);
  ctx.fillStyle = "#1a1405";
  ctx.font = "bold 20px Georgia";
  ctx.fillText("Continue (Enter)", 400, 399);
}
function makeLevel(i) {
  const L = {
      village: i % 10 === 0,
      boss: (i + 1) % 10 === 0,
      ground: [],
      plats: [],
      coins: [],
      enemies: [],
      spikes: [],
      clouds: [],
      gems: [],
      hills: [],
    },
    r = rng(i * 977 + 31);
  if (L.boss) {
    L.w = 26;
    L.ground = [[0, 26]];
    L.plats = [
      [4, 9, 3],
      [19, 9, 3],
    ];
    L.coins = [
      [5, 8, 2],
      [20, 8, 2],
      [10, 11, 3],
    ];
    L.goal = 24;
    return L;
  }
  L.w = 190 + Math.floor(i / 10) * 7;
  let c = 0;
  while (c < L.w - 12) {
    const end = Math.min(
      L.w - 10,
      c + (c === 0 && i % 10 === 0 ? 11 : 7) + Math.floor(r() * 7),
    );
    L.ground.push([c, end]);
    if (c > 6 && r() < 0.35) L.spikes.push(end - 3);
    L.coins.push([c + 1, 11, Math.min(5, end - c - 2)]);
    const gap = 2 + Math.floor(r() * (1 + Math.min(2, i / 20)));
    if (r() < 0.5) {
      const px = end + Math.max(0, Math.floor(gap / 2) - 1);
      L.plats.push([px, 10, 2]);
      L.coins.push([px, 9, 2]);
    }
    c = end + gap;
  }
  L.ground.push([c, L.w]);
  L.goal = L.w - 2;
  const segs = L.ground.filter(([a, b]) => a > 6 && b - a >= 7),
    used = {};
  if (segs.length >= 4) {
    const a = segs[Math.floor(segs.length * 0.5)];
    L.cave = { a: a[0] + Math.floor((a[1] - a[0]) / 2) - 1 };
  }
  for (let k = 0; k < 6 && segs.length; k++) {
    const g = segs[Math.floor((k * segs.length) / 6)],
      n = used[g[0]] || 0;
    used[g[0]] = n + 1;
    const col = g[0] + 2 + n * 3;
    if (col < g[1] - 1)
      L.enemies.push({
        col,
        kind: pickKind(i, r),
        el: (Math.floor(i / 10) * 2 + Math.floor(r() * 3)) % (i >= 100 ? 6 : 5),
        lv: Math.max(
          1,
          Math.min(
            4,
            1 + Math.floor(i / 40) + (r() < 0.3 ? 1 : r() < 0.3 ? -1 : 0),
          ),
        ),
      });
  }
  const taken = [...L.enemies.map((o) => o.col), ...L.spikes];
  if (L.cave) taken.push(L.cave.a);
  const cm = [
    22,
    Math.floor(L.w * 0.3),
    Math.floor(L.w * 0.5),
    Math.floor(L.w * 0.7),
    L.w - 24,
  ];
  for (const m of cm) {
    L.clouds.push([m - 6, 9, 3], [m - 2, 6, 3]);
    L.plats.push([m + 2, 3, 4]);
    L.coins.push([m - 5, 8, 1], [m - 1, 5, 1], [m + 2, 2, 3]);
    L.gems.push([m + 5, 2]);
  }
  for (const [ga, gb] of L.ground) {
    if (ga <= 6 || gb - ga < 9) continue;
    const mid = Math.floor((ga + gb) / 2);
    if (
      r() < 0.55 &&
      !taken.some((u) => Math.abs(u - mid) < 5) &&
      !cm.some((m) => mid + 3 >= m - 8 && mid - 3 <= m + 8)
    ) {
      const h = 2 + Math.floor(r() * 2);
      L.hills.push([mid - 2, 5, h]);
      L.coins.push([mid - 1, 11 - h, 3]);
    }
  }
  return L;
}
const wl = (c, r) => r >= ROWS || solid(c, r);
function move(L, R, J) {
  const SPD = (player.slow > 0 ? SPEED * 0.6 : SPEED) * (sprinting ? 1.6 : 1);
  if (player.slow > 0) player.slow--;
  if (L) {
    player.vx = -SPD;
    player.face = -1;
  } else if (R) {
    player.vx = SPD;
    player.face = 1;
  } else player.vx = 0;
  if (player.kick > 0) {
    player.kick--;
    player.vx = player.kickV;
    player.face = Math.sign(player.kickV) || player.face;
  }
  if (J && !prevJ) buffer = 8;
  if (buffer > 0) buffer--;
  if (player.ground) coyote = 10;
  else if (coyote > 0) coyote--;
  if (buffer > 0 && coyote > 0) {
    player.vy = JUMP;
    buffer = 0;
    coyote = 0;
    sfx.jump();
    player.stretch = 10;
    rings.push({ x: player.x + 11, y: player.y + 30, r: 6, l: 14 });
    burst(player.x + 11, player.y + 30, "#ffffff", 8);
    burst(player.x + 11, player.y + 30, "#9fd8ff", 6);
  }
  if (!J && player.vy < -4) player.vy = -4;
  player.vy = Math.min(player.vy + GRAVITY, 14);
  const was = player.ground,
    pbot = player.y + player.h,
    fallV = player.vy;
  moveEnt(player);
  player.onCloud = null;
  if (player.vy >= 0)
    for (const c of clouds)
      if (
        c.s === 0 &&
        player.x + player.w > c.x + 6 &&
        player.x < c.x + c.w - 6
      ) {
        const bot = player.y + player.h;
        if (pbot <= c.y + 3 && bot >= c.y) {
          player.y = c.y - player.h;
          player.vy = 0;
          player.ground = true;
          player.onCloud = c;
          c.stood = true;
          break;
        }
      }
  if (player.ground && !was) {
    player.squash = 8;
    if (fallV > 5)
      rings.push({ x: player.x + 11, y: player.y + 30, r: 6, l: 14 });
    burst(player.x + 11, player.y + 30, "#ddd", 4);
  }
  if (player.stretch > 0) player.stretch--;
  if (player.squash > 0) player.squash--;
  if (!player.ground && Math.abs(player.vy) > 3 && tick % 2 === 0)
    ghosts.push({ x: player.x, y: player.y, l: 10 });
  if (player.vy < -2 && tick % 2 === 0)
    particles.push({
      x: player.x + 11,
      y: player.y + 28,
      vx: 0,
      vy: 0.6,
      life: 14,
      color: "#9fd8ff",
    });
  if (player.ground && player.vx) {
    player.anim += 0.35 * (sprinting ? 1.5 : 1);
    if (tick % 9 === 0) burst(player.x + 11, player.y + 30, "#ccc", 1);
    if (sprinting && tick % 2 === 0)
      ghosts.push({ x: player.x, y: player.y, l: 8 });
  }
  if (
    player.ground &&
    solid(
      Math.floor((player.x + 11) / T),
      Math.floor((player.y + player.h + 2) / T),
    )
  )
    lastSafe = { x: player.x, y: player.y };
  // cling to a ledge or any wall (hold toward it while falling), like Hornet
  if (
    !player.ground &&
    player.vy > 0 &&
    player.hitX &&
    player.hcool <= 0 &&
    player.vx
  ) {
    const dir = player.vx > 0 ? 1 : -1,
      c =
        dir > 0
          ? Math.floor((player.x + player.w + 2) / T)
          : Math.floor((player.x - 2) / T),
      r = Math.round(player.y / T);
    if (
      Math.abs(r * T - player.y) <= 12 &&
      solid(c, r) &&
      !solid(c, r - 1) &&
      !solid(c, r - 2)
    ) {
      player.hang = { dir, c, r, t: HANG };
      player.face = dir;
      player.vx = player.vy = 0;
      player.x = dir > 0 ? c * T - player.w : (c + 1) * T;
      player.y = r * T + 2;
      burst(player.x + 11, player.y, "#fff", 4);
    } else if (
      wl(c, Math.floor((player.y + 8) / T)) &&
      wl(c, Math.floor((player.y + player.h - 4) / T))
    ) {
      player.hang = {
        dir,
        c,
        r: Math.floor(player.y / T),
        t: HANG,
        wall: true,
      };
      player.face = dir;
      player.vx = player.vy = 0;
      player.x = dir > 0 ? c * T - player.w : (c + 1) * T;
      burst(player.x + (dir > 0 ? player.w : 0), player.y + 16, "#fff", 4);
    }
  }
  if (player.inv > 0) player.inv--;
  if (player.y > ROWS * T + 60) {
    hearts--;
    sfx.hit();
    if (hearts <= 0) {
      state = "over";
      save.cur = 0;
      if (score > save.best) save.best = score;
      persist();
      sfx.over();
      return;
    }
    Object.assign(player, {
      x: lastSafe.x,
      y: lastSafe.y,
      vx: 0,
      vy: 0,
      inv: 90,
    });
  }
}
function doHang(J) {
  const h = player.hang;
  h.t--;
  player.vx = player.vy = 0;
  player.onCloud = null;
  if (h.wall) {
    player.y += 0.5;
    const c = h.c,
      fy = Math.floor((player.y + player.h - 2) / T),
      hy = Math.floor((player.y + 6) / T);
    if (
      !wl(c, fy) ||
      !wl(c, hy) ||
      solid(
        Math.floor((player.x + 11) / T),
        Math.floor((player.y + player.h + 1) / T),
      )
    ) {
      player.hang = null;
      player.hcool = 10;
      return;
    }
    if (tick % 7 === 0)
      burst(player.x + (h.dir > 0 ? player.w : 0), player.y + 20, "#ddd", 1);
  }
  if (J && !prevJ) {
    if (h.wall) {
      player.vy = JUMP * 0.95;
      player.kick = 10;
      player.kickV = -h.dir * 5.5;
      player.face = -h.dir;
      player.hang = null;
      player.hcool = 14;
      sfx.jump();
      rings.push({ x: player.x + 11, y: player.y + 16, r: 6, l: 14 });
      burst(player.x + 11, player.y + 16, "#fff", 8);
    } else {
      player.x = h.c * T + (h.dir > 0 ? 2 : T - player.w - 2);
      player.y = h.r * T - player.h;
      player.hang = null;
      player.hcool = 15;
      sfx.jump();
    }
  } else if (keys["ArrowDown"] || keys["KeyS"] || h.t <= 0) {
    player.hang = null;
    player.hcool = 25;
  }
}
function drawPlayer() {
  for (const g of ghosts) {
    ctx.globalAlpha = g.l / 22;
    ctx.fillStyle = "#9fd8ff";
    ctx.fillRect(g.x - camX, g.y + 10, 22, 20);
    ctx.beginPath();
    ctx.arc(g.x - camX + 11, g.y + 8, 10, 0, 6.28);
    ctx.fill();
    g.l--;
  }
  ctx.globalAlpha = 1;
  ghosts = ghosts.filter((g) => g.l > 0);
  if (player.inv > 0 && Math.floor(player.inv / 5) % 2 === 0) return;
  const hang = player.hang,
    wall = hang && hang.wall,
    run = player.ground && player.vx !== 0,
    bob = run ? Math.abs(Math.sin(player.anim)) * 2 : 0,
    sw = run ? Math.sin(player.anim) * 7 : 0;
  const sy = player.stretch > 0 ? 1.18 : player.squash > 0 ? 0.82 : 1,
    sx = 1 / sy;
  ctx.save();
  ctx.translate(player.x - camX + 11, player.y + 30 - bob);
  ctx.scale(player.face * sx, sy);
  ctx.translate(0, -30);
  if (wall) ctx.rotate(0.12);
  ctx.fillStyle = "#d33a3a";
  const fl =
    Math.sin(tick * 0.3) * 2 +
    Math.abs(player.vx) * 1.5 +
    (player.vy > 2 ? 5 : 0) +
    (wall ? 4 : 0);
  ctx.beginPath();
  ctx.moveTo(-6, 12);
  ctx.lineTo(-14 - fl, wall ? 34 : 26);
  ctx.lineTo(-6, wall ? 30 : 26);
  ctx.fill();
  ctx.fillStyle = "#2b2f6b";
  if (wall) {
    ctx.fillRect(3, 24, 7, 6);
    ctx.fillRect(-3, 26, 6, 5);
  } else if (player.ground || hang) {
    ctx.fillRect(-7 + sw, 24 - Math.max(0, sw * 0.4), 6, 6);
    ctx.fillRect(1 - sw, 24 - Math.max(0, -sw * 0.4), 6, 6);
  } else {
    ctx.fillRect(-9, 23, 6, 6);
    ctx.fillRect(3, 25, 6, 5);
  }
  const ac = MC[save.armor];
  ctx.fillStyle = ac;
  ctx.fillRect(-9, 12, 18, 13);
  if (save.armor > 0) {
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ctx.fillRect(-9, 12, 18, 4);
    ctx.fillRect(-11, 12, 3, 5);
    ctx.fillRect(8, 12, 3, 5);
  }
  ctx.fillStyle = "#ffd23f";
  ctx.fillRect(-9, 21, 18, 3);
  ctx.fillStyle = ac;
  if (wall) {
    ctx.fillRect(6, 9, 5, 10);
    ctx.fillRect(6, 20, 5, 8);
    ctx.fillStyle = "#fff";
    ctx.fillRect(11, 9, 2, 3);
    ctx.fillRect(11, 20, 2, 3);
  } else if (hang) ctx.fillRect(5, -4, 4, 18);
  else ctx.fillRect(-2 - sw * 0.6, 14, 4, 9);
  ctx.fillStyle = "#b8c2cc";
  ctx.beginPath();
  ctx.arc(0, 8, 10, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = "#222";
  ctx.fillRect(1, 5, 9, 4);
  ctx.fillStyle = "#d33a3a";
  ctx.fillRect(-2, -4, 4, 6);
  const len = 14 + save.sword * 2,
    fcol = fused && save.fu && (save.pw >> pi) & 1 ? ELEM[pi][1] : null,
    bc =
      player.atk > 0 && player.sfe >= 0
        ? ELEM[player.sfe][1]
        : fcol || MC[save.sword];
  if (player.atk > 0) {
    const p = 1 - player.atk / 12,
      reach = 36 + save.sword * 3,
      a0 = -Math.PI / 2 - 1.5;
    for (let k = 4; k >= 1; k--) {
      const pp = Math.max(0, p - k * 0.07);
      ctx.save();
      ctx.translate(8, 16);
      ctx.rotate(-1.5 + pp * 2.4);
      ctx.globalAlpha = 0.14 * (5 - k);
      ctx.fillStyle = bc;
      ctx.fillRect(-2, -len - 6, 5, len + 6);
      ctx.restore();
    }
    ctx.globalAlpha = 0.85 * (1 - p);
    ctx.strokeStyle = bc;
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(8, 16, len + 4, a0, a0 + p * 2.4);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.translate(8, 16);
    ctx.rotate(-1.5 + p * 2.4);
    ctx.fillStyle = bc;
    ctx.fillRect(-1, -len - 6, 3, len + 6);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, -len - 6, 1, len + 6);
    ctx.fillStyle = "#8a6a2b";
    ctx.fillRect(-4, -2, 9, 3);
    ctx.restore();
    const cx = 14 + reach * 0.45,
      cy = 2,
      hl = reach * 0.6 * Math.min(1, p * 3);
    ctx.globalAlpha = 1 - p;
    ctx.strokeStyle = player.sfe >= 0 ? ELEM[player.sfe][1] : "#fff";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - hl, cy - hl);
    ctx.lineTo(cx + hl, cy + hl);
    ctx.moveTo(cx - hl, cy + hl);
    ctx.lineTo(cx + hl, cy - hl);
    ctx.stroke();
    ctx.lineCap = "butt";
    ctx.globalAlpha = 1;
  } else if (!hang) {
    ctx.fillStyle = bc;
    ctx.fillRect(9, 24 - len - 4, 3, len + 4);
    ctx.fillStyle = "#8a6a2b";
    ctx.fillRect(7, 22, 7, 3);
  }
  ctx.restore();
  if (hang) {
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(
      player.x - camX + 11,
      player.y - 14,
      8,
      -Math.PI / 2,
      -Math.PI / 2 + 6.28 * (hang.t / HANG),
    );
    ctx.stroke();
  }
}
function usePower() {
  if (pcd > 0 || !((save.pw >> pi) & 1) || player.hang) return;
  const p = POW[pi],
    st = comboT > 0 ? combo : 1,
    i = st - 1,
    cost = Math.round(p.mp * [0.6, 0.8, 1.4][i]);
  const f = player.face,
    cx = player.x + 11,
    cy = player.y + 14,
    d = Math.max(1, Math.round(swordDmg() * [0.5, 0.75, 1][i]));
  let wt = null;
  if (st === 3 && (pi === 2 || pi === 4)) {
    // the wedge locks onto the nearest target you are facing
    const c = enemies
      .filter(
        (e) =>
          e.alive &&
          (e.x + e.w / 2 - cx) * f > 0 &&
          Math.abs(e.x - player.x) < 460,
      )
      .sort((a, b) => Math.abs(a.x - player.x) - Math.abs(b.x - player.x));
    wt = c[0] || null;
    if (!wt && boss && !boss.dead && (boss.x + boss.w / 2 - cx) * f > 0)
      wt = boss;
    if (!wt) {
      pop(player, "Face a target", "#fff");
      return;
    }
  }
  if (mana < cost) {
    beep(150, 0.15);
    return;
  }
  mana -= cost;
  if (st === 3) {
    combo = 1;
    comboT = 0;
    pcd = p.cd;
  } else {
    combo = st + 1;
    comboT = 80;
    pcd = 16;
  }
  voice(st === 3 ? "power" : "atk");
  beep(160 + pi * 50 + st * 90, 0.15 + st * 0.1, "sawtooth", 0.06, 600);
  const add = (o) =>
    pws.push({
      x: cx,
      y: cy,
      vx: 0,
      vy: 0,
      g: 0,
      life: 60,
      d,
      p,
      st,
      hit: new Set(),
      tk: new Map(),
      el: pi,
      kind: "fire",
      w: 20,
      h: 20,
      pierce: st > 1,
      kb: 0,
      ...o,
    });
  const torn = () =>
    add({
      kind: "tornado",
      x: cx + f * 30,
      y: player.y + player.h - 55,
      vx: f * 2.4,
      w: 70,
      h: 110,
      life: 160,
      pierce: true,
    });
  if (pi === 0) {
    if (st < 3)
      add({
        vx: f * [9, 7][i],
        w: [14, 26][i],
        h: [14, 26][i],
        life: 80,
        kind: "fire",
      });
    else torn();
  } else if (pi === 1) {
    if (st === 1) add({ vx: f * 9, w: 24, h: 14, life: 50, kind: "water" });
    else if (st === 2)
      add({ vx: f * 6, w: 44, h: 40, life: 60, kind: "water", pierce: true });
    else {
      add({
        vx: f * 4.5,
        y: player.y + player.h - 50,
        w: 130,
        h: 110,
        life: 80,
        kind: "water",
        pierce: true,
        kb: 8,
        lift: true,
      });
      hearts = Math.min(maxH, hearts + 1);
    }
  } else if (pi === 2 || pi === 4) {
    const kind = pi === 2 ? "rock" : "ice";
    if (st < 3)
      add({
        vx: f * [8, 6.5][i],
        w: [14, 28][i],
        h: [14, 28][i],
        life: 80,
        kind,
      });
    else {
      pws.push({
        kind: "pillar",
        x: wt.x + wt.w / 2,
        y: cy,
        gy: wt.y + wt.h,
        w: 90,
        h: 0,
        vx: 0,
        vy: 0,
        g: 0,
        life: 60,
        d,
        p,
        st,
        hit: new Set(),
        tk: new Map(),
        pierce: true,
        kb: 10,
        push: f,
        el: pi,
      });
      if (pi === 2) player.inv = Math.max(player.inv, 60);
    }
  } else if (pi === 3) {
    if (st < 3)
      add({
        vx: f * [10, 8][i],
        w: [22, 46][i],
        h: [12, 26][i],
        life: [40, 50][i],
        kind: "wind",
        kb: [0, 5][i],
      });
    else torn();
  } else {
    if (st === 1)
      add({ vx: f * 16, w: 36, h: 12, life: 30, kind: "bolt", pierce: false });
    else if (st === 2)
      add({ vx: f * 14, w: 60, h: 18, life: 36, kind: "bolt", pierce: true });
    else {
      // lightning from the sky, twice
      const tg = enemies.filter(
        (e) => e.alive && Math.abs(e.x - player.x) < 520,
      );
      for (const e of tg) {
        blast(e, Math.round(d * 1.2), 5, 3);
        bolts.push({ x: e.x + e.w / 2, y: e.y, l: 14 });
      }
      if (boss && !boss.dead && Math.abs(boss.x - player.x) < 520) {
        hitBoss(Math.round(d * 1.2));
        bolts.push({ x: boss.x + boss.w / 2, y: boss.y, l: 14 });
      }
      skyQ.push({ t: 18, tg, d: Math.round(d * 1.2) });
      flash = 10;
    }
  }
}
const TRAIL = {
  fire: "#ff9a2a",
  ice: "#bfeaff",
  water: "#9fd8ff",
  wind: "#eafff4",
  rock: "#8a7455",
  pillar: "#8a7455",
};
function drawPW(q) {
  const x = q.x - camX,
    y = q.y,
    f = Math.sign(q.vx) || 1,
    r = q.w / 2,
    t = tick,
    col = ELEM[q.el || 0][1];
  ctx.save();
  if (q.kind === "pillar") {
    const w = q.w,
      h = q.h,
      gy = q.gy,
      ice = q.el === 4;
    ctx.fillStyle = ice ? "#7fc8f0" : "#7a6a55";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, gy);
    ctx.lineTo(x - w * 0.3, gy - h * 0.65);
    ctx.lineTo(x - w * 0.05, gy - h);
    ctx.lineTo(x + w * 0.25, gy - h * 0.7);
    ctx.lineTo(x + w / 2, gy);
    ctx.fill();
    ctx.fillStyle = ice ? "#d8f4ff" : "#a8977c";
    ctx.beginPath();
    ctx.moveTo(x - w * 0.1, gy);
    ctx.lineTo(x - w * 0.05, gy - h);
    ctx.lineTo(x + w * 0.25, gy - h * 0.7);
    ctx.lineTo(x + w * 0.2, gy);
    ctx.fill();
    if (ice) {
      ctx.fillStyle = "rgba(255,255,255,.7)";
      ctx.fillRect(x - w * 0.2, gy - h * 0.8, 3, h * 0.5);
    }
  } else if (q.kind === "tornado") {
    ctx.translate(x, y);
    for (let k = 0; k < 7; k++) {
      const yy = -q.h / 2 + (k * q.h) / 7,
        ww = q.w * (0.25 + k * 0.11),
        sh = Math.sin(t * 0.4 + k) * 6;
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.35 + 0.08 * k;
      ctx.beginPath();
      ctx.ellipse(sh, yy, ww / 2, 6, 0, 0, 6.28);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(sh, yy, ww / 2, 6, 0, t * 0.5 + k, t * 0.5 + k + 2.4);
      ctx.stroke();
    }
  } else {
    ctx.translate(x, y);
    if (q.kind === "fire") {
      ctx.fillStyle = "rgba(255,90,20,.45)";
      ctx.beginPath();
      ctx.moveTo(-f * r * 2.6, 0);
      ctx.lineTo(0, -r * 1.1);
      ctx.lineTo(0, r * 1.1);
      ctx.fill();
      for (const [k, c] of [
        [1.2, "#ff5a14"],
        [0.9, "#ffb030"],
        [0.5, "#fff3b0"],
      ]) {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(0, 0, r * k + Math.sin(t * 0.8) * 1.5, 0, 6.28);
        ctx.fill();
      }
    } else if (q.kind === "ice") {
      ctx.rotate(t * 0.25);
      ctx.fillStyle = "#bfeaff";
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.3);
      ctx.lineTo(r * 0.8, 0);
      ctx.lineTo(0, r * 1.3);
      ctx.lineTo(-r * 0.8, 0);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillRect(-1, -r * 0.8, 2, r * 1.6);
    } else if (q.kind === "water") {
      ctx.fillStyle = "rgba(60,150,255,.8)";
      ctx.beginPath();
      ctx.ellipse(0, 0, r, q.h / 2, 0, 0, 6.28);
      ctx.fill();
      ctx.strokeStyle = "#e8f6ff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, q.h * 0.1, q.h * 0.45, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.fillStyle = "#e8f6ff";
      for (let k = 0; k < 4; k++)
        ctx.fillRect(
          Math.sin(t + k * 2) * r,
          -q.h / 2 - 4 - ((t * 2 + k * 9) % 10),
          3,
          3,
        );
    } else if (q.kind === "wind") {
      ctx.strokeStyle = "rgba(210,255,235,.9)";
      ctx.lineWidth = 2 + q.st;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.arc(
          0,
          0,
          r * (0.35 + k * 0.3),
          t * 0.35 + k * 2.1,
          t * 0.35 + k * 2.1 + 3.2,
        );
        ctx.stroke();
      }
    } else if (q.kind === "bolt") {
      ctx.strokeStyle = "rgba(255,247,160,.35)";
      ctx.lineWidth = q.h;
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.stroke();
      ctx.strokeStyle = "#fff7a0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      for (let k = 1; k <= 6; k++)
        ctx.lineTo(-r + (k * q.w) / 6, (Math.random() - 0.5) * q.h);
      ctx.stroke();
    } else {
      ctx.rotate(t * 0.3 * f);
      ctx.fillStyle = "#8a7455";
      ctx.beginPath();
      for (let k = 0; k < 7; k++) {
        const a = k * 0.9,
          rr = r * (0.8 + 0.3 * Math.sin(k * 2.3));
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.fill();
      ctx.fillStyle = "#a8977c";
      ctx.fillRect(-r * 0.3, -r * 0.5, r * 0.4, r * 0.3);
    }
  }
  ctx.restore();
}
const CAMPL = [
  "Welcome, traveler. Warm yourself by the fire.",
  "Orin once rested here. He told us stories of the Crown.",
  "Take your time. The monsters never enter the glow.",
  "We hide here when the wolves roam the road. You are safe.",
  "Your sword hums softly. Orin's spirit likes the fire.",
  "Rest well. The road ahead is long.",
];
function leaveCamp() {
  state = "play";
  caveT = 34;
  player.inv = Math.max(player.inv, 30);
}
function drawCamp() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#120e1f");
  g.addColorStop(1, "#2a1d33");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1d1629";
  for (let k = 0; k < 14; k++) {
    const x = k * 60 + 10,
      h = 30 + ((k * 37) % 50);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 26, 0);
    ctx.lineTo(x + 13, h);
    ctx.fill();
  }
  for (let k = 0; k < 7; k++) {
    const x = 40 + k * 115,
      y = k % 2 ? 90 : 130,
      c = ["#7fe0ff", "#ff7ad9", "#9b7bff"][k % 3],
      gl = 0.5 + 0.5 * Math.sin(tick * 0.05 + k);
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.25 + 0.2 * gl;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, 6.28);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.moveTo(x, y - 22);
    ctx.lineTo(x + 8, y);
    ctx.lineTo(x, y + 14);
    ctx.lineTo(x - 8, y);
    ctx.fill();
  }
  ctx.fillStyle = "#2e2236";
  ctx.fillRect(0, 360, W, 90);
  ctx.fillStyle = "#3a2c44";
  ctx.fillRect(0, 360, W, 8);
  const fl = Math.sin(tick * 0.3),
    rg = ctx.createRadialGradient(400, 350, 10, 400, 350, 260);
  rg.addColorStop(0, "rgba(255,170,60,.5)");
  rg.addColorStop(1, "rgba(255,170,60,0)");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  for (const [x, c] of [
    [110, "#b8503a"],
    [620, "#3a6ab8"],
  ]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x, 360);
    ctx.lineTo(x + 60, 270);
    ctx.lineTo(x + 120, 360);
    ctx.fill();
    ctx.fillStyle = "#1a1020";
    ctx.beginPath();
    ctx.moveTo(x + 40, 360);
    ctx.lineTo(x + 60, 308);
    ctx.lineTo(x + 80, 360);
    ctx.fill();
  }
  ctx.fillStyle = "#5a3a22";
  ctx.fillRect(370, 348, 60, 12);
  for (let k = 0; k < 3; k++) {
    const s = 1 - k * 0.25;
    ctx.fillStyle = ["#ff4a12", "#ffb030", "#fff3b0"][k];
    ctx.beginPath();
    ctx.moveTo(385 + k * 8, 350);
    ctx.quadraticCurveTo(
      392 + k * 6 + fl * 3 * s,
      320 - k * 8,
      400 + fl * 4 * s,
      300 + k * 14,
    );
    ctx.quadraticCurveTo(
      408 - k * 6 - fl * 3 * s,
      322 - k * 8,
      415 - k * 8,
      350,
    );
    ctx.fill();
  }
  for (let k = 0; k < 8; k++) {
    ctx.fillStyle = "rgba(255,200,80,.8)";
    ctx.fillRect(
      395 + Math.sin(tick * 0.07 + k * 2) * 18,
      330 - ((tick * 0.8 + k * 37) % 110),
      2,
      2,
    );
  }
  [
    [300, "#6a8f4a"],
    [470, "#8f5a6a"],
    [540, "#5a6a8f"],
  ].forEach(([x, c], i) => {
    const b = Math.sin(tick * 0.05 + i) * 1.5;
    ctx.fillStyle = c;
    ctx.fillRect(x, 334 + b, 24, 26);
    ctx.fillStyle = "#e8c9a0";
    ctx.beginPath();
    ctx.arc(x + 12, 328 + b, 9, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#7a5a2a";
    ctx.fillRect(x + 3, 318 + b, 18, 5);
  });
  ctx.fillStyle = MC[save.armor];
  ctx.fillRect(335, 338, 22, 22);
  ctx.fillStyle = "#b8c2cc";
  ctx.beginPath();
  ctx.arc(346, 331, 10, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = "#d33a3a";
  ctx.fillRect(344, 320, 4, 6);
  ctx.fillStyle = MC[save.sword];
  ctx.fillRect(360, 318, 3, 42);
  const line = CAMPL[Math.floor(tick / 240) % CAMPL.length];
  ctx.fillStyle = "rgba(10,10,40,.88)";
  ctx.fillRect(160, 60, 480, 60);
  ctx.strokeStyle = "#ffd23f";
  ctx.lineWidth = 2;
  ctx.strokeRect(160, 60, 480, 60);
  ctx.fillStyle = "#ffd23f";
  ctx.textAlign = "left";
  ctx.font = "bold 14px Georgia";
  ctx.fillText("Camp villager", 172, 80);
  ctx.fillStyle = "#fff";
  ctx.font = "15px Georgia";
  wrap(line, 56).forEach((l, i) => ctx.fillText(l, 172, 100 + i * 18));
  ctx.textAlign = "center";
  ctx.fillStyle = "#9fe8a8";
  ctx.font = "bold 18px Georgia";
  ctx.fillText(
    "Rested: hearts " +
      hearts +
      "/" +
      maxH +
      "   magic " +
      Math.floor(mana) +
      "/" +
      maxMana(),
    W / 2,
    160,
  );
  ctx.fillStyle = "#fff";
  ctx.font = "16px Georgia";
  ctx.fillText(
    "[" + keyName(SET.bind.interact) + "] or tap to leave the cave",
    W / 2,
    420,
  );
}
function pushX(e, dx) {
  e.x += dx;
  tilesAt(e, (c) => {
    if (dx > 0) e.x = c * T - e.w;
    else e.x = (c + 1) * T;
  });
}
const storyText = () =>
  state === "pages"
    ? pagesArr[pageI]
    : state === "story"
      ? REG[Math.floor(levelIndex / 10)][2]
      : state === "clear" && clearMsg
        ? clearMsg
        : "";
const reveal = (lines, n) =>
  lines.map((l) => {
    const o = l.slice(0, Math.max(0, n));
    n -= l.length;
    return o;
  });
const BEATS = [4, 0, 5, 2, 3, 1],
  HITS = [3, 4, 5, 7],
  dexp = () => dmgAt(Math.min(9, Math.floor(levelIndex / 16)));
function pop(e, t, c) {
  pops.push({ x: e.x + e.w / 2, y: e.y - 22, t, c: c || "#fff", l: 50 });
}
function emult(e, el, st) {
  if (st < e.lv) return -1;
  if (el === e.el) return 0;
  return BEATS[el] === e.el ? 2 : BEATS[e.el] === el ? 0.5 : 1;
}
function blast(e, d, el, st) {
  const m = emult(e, el, st);
  if (m < 0) {
    pop(e, "Needs stage " + e.lv + "+", "#ff9a9a");
    return false;
  }
  if (m === 0) {
    e.hp = Math.min(e.max, e.hp + e.max * 0.05);
    pop(e, "Absorbed", "#9fe8a8");
    return false;
  }
  if (m === 2) pop(e, "Strong!", "#ffd23f");
  else if (m === 0.5) pop(e, "Resisted", "#bbb");
  hitEnemy(e, d * m, "blast", m === 2);
  return true;
}
function drain(e, total, el, st) {
  const m = emult(e, el, st);
  if (m < 0) {
    pop(e, "Needs stage " + e.lv + "+", "#ff9a9a");
    return;
  }
  if (m === 0) {
    pop(e, "Absorbed", "#9fe8a8");
    return;
  }
  hitEnemy(e, total * m, "blast", m === 2);
}
function petBoom(x, y, s, el) {
  el = el || 0;
  burst(x, y, ELEM[el][1], 12);
  for (const e of enemies)
    if (e.alive && Math.hypot(e.x + e.w / 2 - x, e.y + e.h / 2 - y) < 55)
      drain(
        e,
        Math.max(
          1,
          e.max * (s <= 4 ? 0.03 + 0.022 * s : s === 5 ? 0.105 : 0.1),
        ),
        el,
        s,
      );
  if (
    boss &&
    !boss.dead &&
    Math.hypot(boss.x + boss.w / 2 - x, boss.y + boss.h / 2 - y) <
      55 + boss.w / 2
  )
    hitBoss(boss.max * (0.008 + 0.003 * s));
}
function hitEnemy(e, d, src, pierce) {
  if (!e.alive) return;
  if (src !== "dot" && !(src === "slash3" && e.lv <= 2)) {
    if (e.el === 3 && Math.random() < 0.35) {
      pop(e, "Dodged", "#cfe");
      pushX(e, Math.random() < 0.5 ? -30 : 30);
      return;
    }
    if (e.sh > 0) {
      if (e.el === 1) {
        e.sh = 0;
        e.shT = 300;
        pop(e, "Bubble!", "#9fd8ff");
        burst(e.x + e.w / 2, e.y + 10, "#9fd8ff", 8);
        return;
      }
      if (e.el === 4) {
        e.sh -= d;
        pop(e, "Frost", "#e8fbff");
        if (e.sh <= 0) {
          e.sh = 0;
          e.shT = 360;
          burst(e.x + e.w / 2, e.y + 10, "#e8fbff", 10);
        }
        return;
      }
    }
    if (e.guard > 0 && !pierce) {
      pop(e, "Guarded", "#cfd8dc");
      d *= 0.2;
    }
    if (e.el === 2) d *= 0.8;
    if (src === "sword" && e.el === 0 && !(player.ret > 0)) {
      player.ret = 90;
      pop(e, "Burns you!", "#ff9a5a");
      hurt(1);
    }
    if (src === "sword" && e.el === 5 && !(player.ret > 0)) {
      player.ret = 90;
      pop(e, "Shock!", "#ffe94a");
      hurt(1);
      player.kick = 8;
      player.kickV = -player.face * 6;
    }
  }
  if (src !== "dot")
    d =
      src === "slash3" && e.lv <= 2
        ? e.max * 2
        : Math.min(
            d,
            src === "blast"
              ? e.max * 0.5
              : src === "slash3" || src === "slash2"
                ? e.max * 0.6 * fuseM
                : (e.max / (e.lv + 1)) * fuseM,
          );
  e.hp -= d;
  e.flash = 6;
  burst(e.x + e.w / 2, e.y + 12, "#fff", 4);
  if (e.hp <= 0.05) {
    e.alive = false;
    e.squash = 0;
    score += 50 * e.lv;
    save.shards += e.lv;
    save.gold += e.lv;
    mana = Math.min(maxMana(), mana + 1);
    sfx.stomp();
    burst(e.x + e.w / 2, e.y + 12, ELEM[e.el][1], 12);
  }
}
function boom(x, y, d, el, st) {
  burst(x, y, "#ff9a2a", 14);
  for (const e of enemies)
    if (e.alive && Math.hypot(e.x + e.w / 2 - x, e.y + e.h / 2 - y) < 60)
      blast(e, d, el, st);
  if (
    boss &&
    !boss.dead &&
    Math.hypot(boss.x + boss.w / 2 - x, boss.y + boss.h / 2 - y) <
      60 + boss.w / 2
  )
    hitBoss(d);
}
function powerUpdate() {
  if (pcd > 0) pcd--;
  if (flash > 0) flash--;
  if (comboT > 0 && --comboT === 0) combo = 1;
  mana = Math.min(maxMana(), mana + 0.004);
  for (const s of skyQ) {
    if (--s.t <= 0) {
      for (const e of s.tg)
        if (e.alive) {
          blast(e, s.d, 5, 3);
          bolts.push({ x: e.x + e.w / 2, y: e.y, l: 12 });
        }
      flash = 6;
    }
  }
  skyQ = skyQ.filter((s) => s.t > 0);
  for (const q of pws) {
    q.life--;
    let hb;
    const col = ELEM[q.el][1];
    if (q.kind === "pillar") {
      q.h = Math.min(150, q.h + 18);
      hb = { x: q.x - q.w / 2, y: q.gy - q.h, w: q.w, h: q.h };
      if (q.life % 3 === 0)
        particles.push({
          x: q.x + (Math.random() - 0.5) * q.w,
          y: q.gy,
          vx: (Math.random() - 0.5) * 3,
          vy: -2.5,
          life: 18,
          color: col,
        });
    } else if (q.kind === "tornado") {
      if (solid(Math.floor((q.x + q.vx * 10) / T), Math.floor(q.y / T)))
        q.vx = 0;
      q.x += q.vx;
      hb = { x: q.x - q.w / 2, y: q.y - q.h / 2, w: q.w, h: q.h };
      for (let k = 0; k < 2; k++) {
        const a = Math.random() * 6.28;
        particles.push({
          x: q.x + Math.cos(a) * q.w * 0.5,
          y: q.y + (Math.random() - 0.5) * q.h,
          vx: -Math.sin(a) * 2,
          vy: -1,
          life: 16,
          color: col,
        });
      }
    } else {
      q.vy += q.g;
      q.x += q.vx;
      q.y += q.vy;
      hb = { x: q.x - q.w / 2, y: q.y - q.h / 2, w: q.w, h: q.h };
      if (solid(Math.floor(q.x / T), Math.floor(q.y / T))) q.life = 0;
      particles.push({
        x: q.x + (Math.random() - 0.5) * q.w * 0.6,
        y: q.y + (Math.random() - 0.5) * q.h * 0.6,
        vx: -Math.sign(q.vx) * 0.6,
        vy: q.kind === "fire" ? -1 : 0,
        life: 14,
        color: col,
      });
    }
    for (const e of enemies) {
      if (!e.alive || !overlap(hb, e)) continue;
      if (q.kind === "tornado") {
        if (e.el !== 2) pushX(e, Math.sign(q.x - (e.x + e.w / 2)) * 2);
        if (tick - (q.tk.get(e) || -99) < 12) continue;
        q.tk.set(e, tick);
        if (
          blast(e, Math.max(1, Math.round(q.d * 0.4)), q.el, q.st) &&
          q.el === 3
        )
          e.vy = -6;
        continue;
      }
      if (q.hit.has(e)) continue;
      q.hit.add(e);
      if (blast(e, q.d, q.el, q.st)) {
        if (q.el === 4) e.freeze = 180;
        if (q.lift) e.vy = -6;
        if (q.kb && e.el !== 2) e.kv = (q.push || Math.sign(q.vx) || 1) * q.kb;
      }
      if (!q.pierce) q.life = 0;
    }
    if (boss && !boss.dead && overlap(hb, boss)) {
      if (q.kind === "tornado") {
        if (tick - (q.tk.get(boss) || -99) >= 12) {
          q.tk.set(boss, tick);
          hitBoss(Math.max(1, Math.round(q.d * 0.4)));
        }
      } else if (!q.hit.has(boss)) {
        q.hit.add(boss);
        hitBoss(q.d);
        if (!q.pierce) q.life = 0;
      }
    }
  }
  pws = pws.filter((q) => q.life > 0);
}
function mFire(e) {
  const dir = Math.sign(player.x - e.x) || 1,
    x = e.x + e.w / 2,
    y = e.y + e.h / 2,
    sp = 3 + e.lv * 0.4;
  const o = {
    x,
    y,
    vx: dir * sp * (e.el === 3 ? 1.7 : e.el === 5 ? 2.4 : 1),
    vy: 0,
    g: 0,
    kind: ["fire", "water", "rock", "wind", "ice", "bolt"][e.el],
    el: e.el,
    st: 1,
    w: e.el === 5 ? 30 : 16,
    h: e.el === 5 ? 10 : 16,
    life: 150,
    dm: e.dm,
  };
  if (e.el === 2) {
    o.vy = -4;
    o.g = 0.22;
  }
  mshots.push(o);
  burst(x, y, ELEM[e.el][1], 4);
}
function updateMShots() {
  for (const m of mshots) {
    m.vy += m.g;
    m.x += m.vx;
    m.y += m.vy;
    m.life--;
    if (solid(Math.floor(m.x / T), Math.floor(m.y / T))) m.life = 0;
    if (
      m.life > 0 &&
      overlap({ x: m.x - m.w / 2, y: m.y - m.h / 2, w: m.w, h: m.h }, player)
    ) {
      m.life = 0;
      if (m.el === 4) player.slow = 120;
      hurt(m.dm);
      burst(m.x, m.y, ELEM[m.el][1], 6);
    }
    if (Math.random() < 0.5)
      particles.push({
        x: m.x,
        y: m.y,
        vx: 0,
        vy: 0,
        life: 10,
        color: ELEM[m.el][1],
      });
  }
  mshots = mshots.filter((m) => m.life > 0);
}
function petUpdate() {
  const s = save.pet,
    P = pet,
    dx = player.x - player.face * 30 - P.x;
  P.w = [0, 20, 26, 28, 34, 42, 50][s];
  P.h = [0, 16, 22, 22, 28, 36, 44][s];
  if (s >= 3) {
    P.x += dx * 0.08;
    P.y += (player.y - 24 + Math.sin(tick * 0.08) * 6 - P.y) * 0.08;
  } else {
    P.vx = Math.abs(dx) < 6 ? 0 : Math.max(-4.2, Math.min(4.2, dx * 0.12));
    P.vy = Math.min(P.vy + GRAVITY, 14);
    if (P.ground && (player.vy < -6 || P.hitX)) P.vy = JUMP;
    moveEnt(P);
    if (Math.hypot(dx, player.y - P.y) > 320) {
      P.x = player.x;
      P.y = player.y - 20;
      P.vy = 0;
    }
  }
  const cfg = PCFG[s];
  if (P.cd > 0) P.cd--;
  if (P.cd <= 0) {
    const cx = P.x + P.w / 2,
      cy = P.y + P.h / 2;
    let t = null,
      bd = 420 * 420;
    for (const e of enemies)
      if (e.alive) {
        const d = (e.x - cx) ** 2 + (e.y - cy) ** 2;
        if (d < bd) {
          bd = d;
          t = e;
        }
      }
    if (boss && !boss.dead) {
      const d =
        (boss.x + boss.w / 2 - cx) ** 2 + (boss.y + boss.h / 2 - cy) ** 2;
      if (d < bd) {
        bd = d;
        t = boss;
      }
    }
    if (t) {
      const a = Math.atan2(t.y + t.h / 2 - cy, t.x + t.w / 2 - cx),
        c = t.el !== undefined ? BEATS.indexOf(t.el) : 0;
      P.gc = ELEM[c][1];
      for (let n = 0; n < cfg.n; n++) {
        const aa = a + (n - (cfg.n - 1) / 2) * 0.2;
        shots.push({
          x: cx,
          y: cy,
          vx: Math.cos(aa) * 7,
          vy: Math.sin(aa) * 7,
          life: 90,
          d: s,
          el: c,
        });
      }
      P.cd = cfg.cd;
      sfx.fire();
    }
  }
  for (const sh of shots) {
    sh.x += sh.vx;
    sh.y += sh.vy;
    sh.life--;
    if (Math.random() < 0.5)
      particles.push({
        x: sh.x,
        y: sh.y,
        vx: 0,
        vy: 0,
        life: 12,
        color: ELEM[sh.el || 0][1],
      });
    const hb = { x: sh.x - 6, y: sh.y - 6, w: 12, h: 12 };
    let hit = solid(Math.floor(sh.x / T), Math.floor(sh.y / T));
    for (const e of enemies) if (e.alive && overlap(hb, e)) hit = true;
    if (boss && !boss.dead && overlap(hb, boss)) hit = true;
    if (hit) {
      petBoom(sh.x, sh.y, sh.d, sh.el);
      sh.life = 0;
    }
  }
  shots = shots.filter((q) => q.life > 0);
}
function drawEnemy(e) {
  const x = e.x - camX,
    sq = e.alive ? 1 : 0.25,
    hh = e.h * sq,
    bottom = e.y + e.h,
    col = ELEM[e.el][1],
    cx = x + e.w / 2,
    cy = e.y + e.h / 2;
  if (e.alive) {
    ctx.globalAlpha = 0.16 + 0.05 * Math.sin(tick * 0.1 + e.x);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx, cy, e.w * 0.85, 0, 6.28);
    ctx.fill();
    ctx.globalAlpha = 1;
    if (e.guard > 0) {
      ctx.strokeStyle = col;
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.6 + 0.3 * Math.sin(tick * 0.5);
      ctx.beginPath();
      ctx.arc(cx, cy, e.w * 0.95, 0, 6.28);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    if (e.el === 1 && e.sh > 0) {
      ctx.strokeStyle = "rgba(190,230,255,.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, e.w * 0.8, 0, 6.28);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.5)";
      ctx.beginPath();
      ctx.arc(cx - e.w * 0.3, cy - e.h * 0.4, 3, 0, 6.28);
      ctx.fill();
    }
    if (e.el === 4 && e.sh > 0) {
      ctx.strokeStyle = "#e8fbff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = k * 1.047 + 0.3;
        ctx.lineTo(
          cx + Math.cos(a) * e.w * 0.85,
          cy + Math.sin(a) * e.w * 0.85,
        );
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.fillStyle = e.flash > 0 ? "#fff" : e.freeze > 0 ? "#bfeaff" : col;
  if (
    e.kind === "bat" ||
    e.kind === "spider" ||
    e.kind === "golem" ||
    e.kind === "ghost"
  ) {
    drawSpecies(e, x, bottom, col, cx, cy);
  } else if (!e.wolf) {
    ctx.beginPath();
    ctx.ellipse(x + 13, bottom - hh / 2, 14 + (1 - sq) * 6, hh / 2, 0, 0, 6.28);
    ctx.fill();
    if (e.alive) {
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x + 8, bottom - 14, 4, 0, 6.28);
      ctx.arc(x + 18, bottom - 14, 4, 0, 6.28);
      ctx.fill();
      ctx.fillStyle = "#111";
      const d = e.vx > 0 ? 1 : -1;
      ctx.beginPath();
      ctx.arc(x + 8 + d, bottom - 14, 2, 0, 6.28);
      ctx.arc(x + 18 + d, bottom - 14, 2, 0, 6.28);
      ctx.fill();
    }
  } else {
    const d = e.vx > 0 ? 1 : -1,
      l = Math.sin(e.anim) * 4;
    ctx.save();
    ctx.translate(x + 17, bottom - hh / 2);
    ctx.scale(d, 1);
    if (!e.alive) {
      ctx.beginPath();
      ctx.ellipse(0, 4, 18, 4, 0, 0, 6.28);
      ctx.fill();
    } else {
      ctx.fillRect(-10 + l, 3, 5, 8);
      ctx.fillRect(-2 - l, 3, 5, 8);
      ctx.fillRect(6 + l, 3, 5, 8);
      ctx.beginPath();
      ctx.moveTo(-14, -2);
      ctx.lineTo(-24, -10 + l);
      ctx.lineTo(-14, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, -1, 16, 9, 0, 0, 6.28);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(13, -7, 8, 0, 6.28);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(9, -13);
      ctx.lineTo(10, -21);
      ctx.lineTo(14, -14);
      ctx.moveTo(14, -14);
      ctx.lineTo(17, -20);
      ctx.lineTo(19, -12);
      ctx.fill();
      ctx.fillStyle = "#ffe34a";
      ctx.fillRect(14, -10, 4, 3);
    }
    ctx.restore();
  }
  if (!e.alive) return;
  for (let k = 0; k < e.lv; k++) {
    const a = tick * 0.07 + (k * 6.283) / e.lv,
      r = e.w * 0.75 + 6,
      ox = cx + Math.cos(a) * r,
      oy = cy + Math.sin(a) * r * 0.7;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(ox, oy, 4.5, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(ox, oy, 1.7, 0, 6.28);
    ctx.fill();
  }
  ctx.fillStyle = "#400";
  ctx.fillRect(x, e.y - 12, e.w, 4);
  ctx.fillStyle = col;
  ctx.fillRect(x, e.y - 12, (e.w * Math.max(0, e.hp)) / e.max, 4);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 11px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("Lv" + e.lv + " " + ELEM[e.el][0], cx, e.y - 16);
}
const KINDS = ["slime", "wolf", "bat", "spider", "golem", "ghost"];
const KIND = {
  slime: { w: 26, h: 24, hp: 1, sp: 1 },
  wolf: { w: 34, h: 22, hp: 0.85, sp: 1 },
  bat: { w: 30, h: 20, hp: 0.7, sp: 1.3, fly: 1 },
  spider: { w: 30, h: 20, hp: 0.8, sp: 1 },
  golem: { w: 40, h: 44, hp: 1.4, sp: 0.55, dm: 1 },
  ghost: { w: 26, h: 30, hp: 0.9, sp: 0.8, fly: 1 },
};
const BSZ = {
  slime: [64, 64],
  wolf: [76, 46],
  knight: [40, 56],
  bat: [84, 50],
  spider: [72, 46],
  golem: [72, 80],
  ghost: [62, 72],
};
function pickKind(i, r) {
  const n = Math.min(6, 2 + Math.floor(Math.floor(i / 10) / 2));
  return KINDS[Math.floor(r() * n)];
}
function drawSpecies(e, x, bottom, col, cx, cy) {
  const k = e.kind,
    d = e.vx > 0 ? 1 : -1,
    t = e.anim,
    body = e.flash > 0 ? "#fff" : e.freeze > 0 ? "#bfeaff" : col;
  if (!e.alive) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(cx, bottom - 3, e.w * 0.55, 4, 0, 0, 6.28);
    ctx.fill();
    return;
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(d, 1);
  if (k === "bat") {
    const w = Math.sin(t * 2) * 9;
    ctx.fillStyle = "#3a2a55";
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * 3, -2);
      ctx.lineTo(s * 20, -12 - w);
      ctx.lineTo(s * 13, 2);
      ctx.lineTo(s * 20, 8 + w * 0.4);
      ctx.lineTo(s * 3, 6);
      ctx.fill();
    }
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 2, 8, 9, 0, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-6, -6);
    ctx.lineTo(-4, -14);
    ctx.lineTo(-1, -6);
    ctx.moveTo(1, -6);
    ctx.lineTo(4, -14);
    ctx.lineTo(6, -6);
    ctx.fill();
    ctx.fillStyle = "#ff4a4a";
    ctx.fillRect(-4, -1, 3, 3);
    ctx.fillRect(2, -1, 3, 3);
  } else if (k === "spider") {
    ctx.strokeStyle = body;
    ctx.lineWidth = 2.5;
    for (let s = 0; s < 4; s++) {
      const a = Math.sin(t * 1.5 + s) * 3;
      for (const sd of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sd * 4, 2);
        ctx.lineTo(sd * (12 + s * 2), -6 + s * 4 + a);
        ctx.lineTo(sd * (16 + s * 3), 8 + a * 0.5);
        ctx.stroke();
      }
    }
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 2, 10, 8, 0, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(7, -2, 5, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#fff";
    for (let s = 0; s < 3; s++) ctx.fillRect(5 + s * 2, -5, 2, 2);
    ctx.fillStyle = "#ff3030";
    ctx.fillRect(6, -3, 2, 2);
  } else if (k === "golem") {
    ctx.fillStyle = body;
    ctx.fillRect(-16, -14, 32, 30);
    ctx.fillRect(-22, -8 + Math.sin(t) * 2, 8, 22);
    ctx.fillRect(14, -8 - Math.sin(t) * 2, 8, 22);
    ctx.fillRect(-12, -24, 24, 12);
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.fillRect(-16, 2, 32, 4);
    ctx.fillRect(-4, -14, 3, 14);
    ctx.fillStyle = "#ffe27a";
    ctx.fillRect(-7, -21, 5, 4);
    ctx.fillRect(3, -21, 5, 4);
    ctx.fillStyle = "#fff";
    ctx.globalAlpha = 0.6;
    ctx.fillRect(-4, -4, 8, 8);
    ctx.globalAlpha = 1;
  } else {
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(0, -4, 12, Math.PI, 0);
    for (let s = 0; s < 4; s++) {
      const bx = 12 - s * 6;
      ctx.lineTo(bx, 14 + Math.sin(t * 1.2 + s) * 3);
      ctx.lineTo(bx - 3, 8);
    }
    ctx.lineTo(-12, -4);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#1a1230";
    ctx.beginPath();
    ctx.ellipse(-4, -4, 2.5, 4, 0, 0, 6.28);
    ctx.ellipse(4, -4, 2.5, 4, 0, 0, 6.28);
    ctx.fill();
    ctx.fillRect(-3, 4, 6, 3);
  }
  ctx.restore();
}
function drawBossBig(b, x, d, c) {
  const cx = x + b.w / 2,
    cy = b.y + b.h / 2,
    t = tick;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(d, 1);
  if (b.type === "bat") {
    const w = Math.sin(t * 0.25) * 18;
    ctx.fillStyle = "#2a1a44";
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * 8, -6);
      ctx.lineTo(s * 50, -26 - w);
      ctx.lineTo(s * 38, 0);
      ctx.lineTo(s * 52, 14 + w * 0.4);
      ctx.lineTo(s * 8, 10);
      ctx.fill();
    }
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(0, 2, 22, 24, 0, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-16, -18);
    ctx.lineTo(-12, -34);
    ctx.lineTo(-4, -18);
    ctx.moveTo(4, -18);
    ctx.lineTo(12, -34);
    ctx.lineTo(16, -18);
    ctx.fill();
    ctx.fillStyle = "#ff3a3a";
    ctx.fillRect(-12, -4, 8, 6);
    ctx.fillRect(4, -4, 8, 6);
    ctx.fillStyle = "#fff";
    ctx.fillRect(-6, 10, 3, 7);
    ctx.fillRect(3, 10, 3, 7);
  } else if (b.type === "spider") {
    ctx.strokeStyle = c;
    ctx.lineWidth = 6;
    for (let s = 0; s < 4; s++) {
      const a = Math.sin(t * 0.2 + s) * 6;
      for (const sd of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sd * 12, 2);
        ctx.lineTo(sd * (34 + s * 4), -16 + s * 9 + a);
        ctx.lineTo(sd * (44 + s * 6), 20 + a * 0.5);
        ctx.stroke();
      }
    }
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.ellipse(0, 4, 26, 20, 0, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(20, -8, 13, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#ff3030";
    for (let s = 0; s < 4; s++) {
      ctx.beginPath();
      ctx.arc(14 + s * 4, -12 + (s % 2) * 5, 2.6, 0, 6.28);
      ctx.fill();
    }
    ctx.fillStyle = "#fff";
    ctx.fillRect(22, -1, 3, 7);
    ctx.fillRect(28, -1, 3, 7);
  } else if (b.type === "golem") {
    ctx.fillStyle = c;
    ctx.fillRect(-30, -24, 60, 56);
    ctx.fillRect(-42, -14, 14, 40);
    ctx.fillRect(28, -14, 14, 40);
    ctx.fillRect(-22, -40, 44, 18);
    ctx.fillStyle = "rgba(0,0,0,.25)";
    ctx.fillRect(-30, 8, 60, 6);
    ctx.fillRect(-4, -24, 4, 30);
    ctx.fillStyle = "#ffe27a";
    ctx.fillRect(-14, -34, 9, 7);
    ctx.fillRect(5, -34, 9, 7);
    ctx.fillStyle = "#fff";
    ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 0.1);
    ctx.fillRect(-9, -6, 18, 18);
    ctx.globalAlpha = 1;
  } else {
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(0, -8, 28, Math.PI, 0);
    for (let s = 0; s < 5; s++) {
      const bx = 28 - s * 14;
      ctx.lineTo(bx, 34 + Math.sin(t * 0.12 + s) * 5);
      ctx.lineTo(bx - 7, 22);
    }
    ctx.lineTo(-28, -8);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#12081f";
    ctx.beginPath();
    ctx.ellipse(-10, -10, 6, 10, 0, 0, 6.28);
    ctx.ellipse(10, -10, 6, 10, 0, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath();
    ctx.moveTo(-18, -34);
    ctx.lineTo(-12, -48);
    ctx.lineTo(-4, -34);
    ctx.lineTo(0, -50);
    ctx.lineTo(4, -34);
    ctx.lineTo(12, -48);
    ctx.lineTo(18, -34);
    ctx.fill();
  }
  ctx.restore();
}
function bossFly(b, dir, rage) {
  b.ground = false;
  b.vx = 0;
  b.vy = 0;
  const sp = b.sp * (rage ? 2.2 : 1.5);
  if (Math.abs(player.x - b.x) > 50) b.x += dir * sp;
  if (b.t <= 0) {
    b.diveT = 40;
    b.t = rage ? 110 : 170;
  }
  b.diveT = (b.diveT || 0) - 1;
  const ty =
    b.diveT > 0 ? player.y - 10 : player.y - 80 + Math.sin(tick * 0.05) * 20;
  b.y += (ty - b.y) * 0.06;
  b.x = Math.max(0, Math.min(lvl.w * T - b.w, b.x));
  b.y = Math.max(60, Math.min(12 * T - b.h, b.y));
}
let edSel = null,
  edDrag = false;
const EDN = {
  left: "Left",
  right: "Right",
  jump: "Jump",
  attack: "Sword",
  power: "Power",
  cycle: "Switch",
  fuse: "Fusion",
  sprint: "Sprint",
  interact: "Interact",
  heal: "Heal",
  manap: "Magic",
};
const edUI = () => ({
  minus: { x: W / 2 - 200, y: 12, w: 46, h: 34 },
  plus: { x: W / 2 - 148, y: 12, w: 46, h: 34 },
  reset: { x: W / 2 - 92, y: 12, w: 110, h: 34 },
  done: { x: W / 2 + 28, y: 12, w: 130, h: 34 },
});
function openEdit() {
  state = "editctl";
  edSel = null;
  edDrag = false;
  active.clear();
  refreshTouch();
}
function editSize(dir) {
  if (!edSel) return;
  SET.scl[edSel] = Math.max(
    0.5,
    Math.min(1.8, (SET.scl[edSel] || 1) * (dir > 0 ? 1.12 : 0.89)),
  );
  btns = layout();
  saveSet();
}
function editDown(p) {
  const u = edUI();
  if (inRect(p, u.minus)) {
    editSize(-1);
    return;
  }
  if (inRect(p, u.plus)) {
    editSize(1);
    return;
  }
  if (inRect(p, u.reset)) {
    SET.pos = {};
    SET.scl = {};
    btns = layout();
    saveSet();
    edSel = null;
    return;
  }
  if (inRect(p, u.done)) {
    saveSet();
    state = "settings";
    stab = 1;
    return;
  }
  let best = null,
    bd = 1e9;
  for (const k in btns) {
    const b = btns[k],
      d = Math.hypot(p.x - b.x, p.y - b.y);
    if (d <= b.r + 10 && d < bd) {
      bd = d;
      best = k;
    }
  }
  if (best) {
    edSel = best;
    edDrag = true;
  }
}
function editMove(p) {
  if (!edDrag || !edSel) return;
  SET.pos[edSel] = [
    Math.max(24, Math.min(W - 24, p.x)) / W,
    Math.max(24, Math.min(H - 24, p.y)) / H,
  ];
  btns = layout();
}
function editUp() {
  if (edDrag) saveSet();
  edDrag = false;
}
canvas.addEventListener("pointermove", (e) => {
  if (state === "editctl" && edDrag) editMove(canvasPos(e));
});
canvas.addEventListener("pointerup", editUp);
canvas.addEventListener("pointercancel", editUp);
function drawEdit() {
  ctx.fillStyle = "#12102b";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(255,255,255,.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#2b5a3a";
  ctx.fillRect(0, H - 60, W, 60);
  ctx.fillStyle = "#4a9b3a";
  ctx.fillRect(0, H - 60, W, 8);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = "15px Georgia";
  ctx.fillText(
    "Drag a button to move it. Tap one, then use - and + to resize it.",
    W / 2,
    72,
  );
  drawBtns();
  for (const k in btns) {
    const b = btns[k];
    ctx.globalAlpha = 1;
    ctx.fillStyle = k === edSel ? "#ffd23f" : "#cfc8ff";
    ctx.font = (k === edSel ? "bold " : "") + "12px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(EDN[k] || k, b.x, b.y + b.r + 14);
    if (k === edSel) {
      ctx.strokeStyle = "#ffd23f";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r + 5, 0, 6.28);
      ctx.stroke();
    }
  }
  const u = edUI();
  for (const [k, l] of [
    ["minus", "-"],
    ["plus", "+"],
    ["reset", "Reset all"],
    ["done", "Done"],
  ]) {
    const r = u[k];
    ctx.fillStyle = k === "done" ? "#ffd23f" : "#2a2563";
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = "#6a60c0";
    ctx.lineWidth = 2;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.fillStyle = k === "done" ? "#1a1405" : "#fff";
    ctx.font = "bold 18px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(l, r.x + r.w / 2, r.y + 23);
  }
}
const MENUST = ["title", "credits", "shop", "settings", "camp", "pages"];
function cycle() {
  if (!save.pw) return;
  for (let k = 1; k <= 6; k++) {
    const n = (pi + k) % 6;
    if ((save.pw >> n) & 1) {
      pi = n;
      break;
    }
  }
}
function openSettings() {
  if (state !== "play" && state !== "title") return;
  prevState = state;
  active.clear();
  refreshTouch();
  for (const k in mouseAct) mouseAct[k] = false;
  for (const k in keys) keys[k] = false;
  state = "settings";
  stab = 0;
  rebind = null;
  mapSel = Math.min(14, Math.floor(Math.min(save.max, NLEV - 1) / 10));
}
function closeSettings() {
  state = prevState;
  saveSet();
}
function hotkeys(e) {
  if (state === "settings") {
    if (rebind) {
      if (e.code !== "Escape") {
        SET.bind[rebind] = e.code;
        saveSet();
      }
      rebind = null;
      e.preventDefault();
      return true;
    }
    if (e.code === "Escape") {
      closeSettings();
      return true;
    }
    return false;
  }
  if (state === "editctl") {
    if (e.code === "Escape") {
      editUp();
      state = "settings";
      stab = 1;
    }
    return true;
  }
  if (state === "camp") {
    if (e.repeat || campT < 30) return true;
    if (
      e.code === "Enter" ||
      e.code === "Space" ||
      e.code === "Escape" ||
      e.code === SET.bind.interact ||
      e.code === ALT.interact
    ) {
      leaveCamp();
      return true;
    }
    return false;
  }
  if (state === "pages" && e.code === "Escape") {
    pageThen();
    return true;
  }
  if (state === "play" && (e.code === "Escape" || e.code === "KeyP")) {
    openSettings();
    return true;
  }
  return false;
}
const TABS = ["Audio", "Controls", "Map", "Guide"],
  SLD = [
    ["m", 130, "Game volume"],
    ["v", 190, "Character voice"],
    ["s", 250, "Sound effects"],
  ];
function setSlider(p) {
  const d = drag,
    v = Math.max(0, Math.min(1, (p.x - d.x0) / d.w));
  SET[d.k] = d.k === "btn" ? 0.7 + v * 0.6 : v;
  if (d.k === "btn") btns = layout();
  saveSet();
}
const chipRect = (j) => ({ x: 60 + j * 68, y: 240, w: 62, h: 62 }),
  nodePos = (k) => ({ x: 60 + k * 52, y: 140 + Math.sin(k * 1.1) * 28 });
function chipAt(p) {
  for (let j = 0; j < 10; j++)
    if (inRect(p, chipRect(j))) return mapSel * 10 + j;
  return -1;
}
function settingsDown(p) {
  for (let i = 0; i < 4; i++)
    if (inRect(p, { x: 30 + i * 165, y: 14, w: 155, h: 36 })) {
      stab = i;
      rebind = null;
      return;
    }
  if (inRect(p, { x: 700, y: 14, w: 80, h: 36 })) {
    closeSettings();
    return;
  }
  if (stab === 0) {
    for (const [k, y] of SLD)
      if (Math.abs(p.y - y) < 24 && p.x >= 280 && p.x <= 680) {
        drag = { k, x0: 300, w: 360 };
        setSlider(p);
      }
  } else if (stab === 1) {
    ACTS.forEach(([a], i) => {
      if (inRect(p, { x: 60, y: 76 + i * 27, w: 350, h: 24 })) rebind = a;
    });
    if (Math.abs(p.y - 130) < 24 && p.x >= 460 && p.x <= 720) {
      drag = { k: "btn", x0: 480, w: 220 };
      setSlider(p);
    }
    if (inRect(p, { x: 480, y: 150, w: 220, h: 30 })) {
      SET.flip = !SET.flip;
      btns = layout();
      saveSet();
    }
    if (inRect(p, { x: 480, y: 184, w: 220, h: 30 })) {
      const O = [0.8, 0.6, 0.4, 0.25];
      SET.op = O[(O.indexOf(SET.op) + 1) % 4];
      saveSet();
    }
    if (inRect(p, { x: 480, y: 218, w: 220, h: 30 })) {
      SET.bind = { ...DEFB };
      SET.mouse = { ...DEFM };
      SET.btn = 1;
      SET.flip = false;
      SET.op = 0.6;
      SET.pos = {};
      SET.scl = {};
      applyLayout();
      saveSet();
    }
    if (inRect(p, { x: 480, y: 252, w: 220, h: 30 })) openEdit();
    MROWS.forEach(([k], i) => {
      if (inRect(p, { x: 480, y: 306 + i * 27, w: 250, h: 24 })) {
        const o = MOPT[k];
        SET.mouse[k] = o[(o.indexOf(SET.mouse[k]) + 1) % o.length];
        saveSet();
      }
    });
  } else if (stab === 2) {
    for (let k = 0; k < 15; k++) {
      const n = nodePos(k);
      if (Math.hypot(p.x - n.x, p.y - n.y) < 20) mapSel = k;
    }
    const i = chipAt(p);
    if (i >= 0 && i <= save.max && i < NLEV) begin(i);
  }
}
canvas.addEventListener("pointermove", (e) => {
  if (state !== "settings") return;
  const p = canvasPos(e);
  if (drag) setSlider(p);
  hoverStage = stab === 2 ? chipAt(p) : -1;
});
const dragEnd = () => {
  if (drag) {
    if (drag.k === "v") voice("atk");
    else if (drag.k === "s") sfx.coin();
    saveSet();
    drag = null;
  }
};
canvas.addEventListener("pointerup", dragEnd);
canvas.addEventListener("pointercancel", dragEnd);
function slider(x, y, w, val, label, pct) {
  ctx.textAlign = "left";
  ctx.fillStyle = "#fff";
  ctx.font = "18px Georgia";
  if (label) ctx.fillText(label, x - 200, y + 6);
  ctx.fillStyle = "#3a3580";
  ctx.fillRect(x, y - 4, w, 8);
  ctx.fillStyle = "#ffd23f";
  ctx.fillRect(x, y - 4, w * val, 8);
  ctx.beginPath();
  ctx.arc(x + w * val, y, 11, 0, 6.28);
  ctx.fill();
  if (pct) {
    ctx.fillStyle = "#fff";
    ctx.textAlign = "right";
    ctx.fillText(Math.round(val * 100) + "%", x + w + 60, y + 6);
  }
}
function drawSettings() {
  ctx.fillStyle = "#1b1740";
  ctx.fillRect(0, 0, W, H);
  TABS.forEach((t, i) => {
    const x = 30 + i * 165,
      sel = i === stab;
    ctx.fillStyle = sel ? "#ffd23f" : "#2a2563";
    ctx.fillRect(x, 14, 155, 36);
    ctx.fillStyle = sel ? "#1a1405" : "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 18px Georgia";
    ctx.fillText(t, x + 77, 38);
  });
  ctx.fillStyle = "#7a3a4a";
  ctx.fillRect(700, 14, 80, 36);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = "bold 18px Georgia";
  ctx.fillText("Back", 740, 38);
  if (stab === 0) {
    for (const [k, y, l] of SLD) slider(300, y, 360, SET[k], l, true);
    ctx.fillStyle = "#c9c5ff";
    ctx.textAlign = "center";
    ctx.font = "16px Georgia";
    ctx.fillText("Drag the sliders. Let go to hear a test sound.", W / 2, 330);
  } else if (stab === 1) {
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 17px Georgia";
    ctx.fillText("PC keys: click one, then press a key", 60, 66);
    ctx.fillText("Phone buttons", 480, 66);
    ACTS.forEach(([a, l], i) => {
      const y = 76 + i * 27,
        w = rebind === a;
      ctx.fillStyle = w ? "#ffd23f" : "#2a2563";
      ctx.fillRect(60, y, 350, 24);
      ctx.fillStyle = w ? "#1a1405" : "#fff";
      ctx.font = "16px Georgia";
      ctx.textAlign = "left";
      ctx.fillText(l, 72, y + 17);
      ctx.textAlign = "right";
      ctx.fillText(
        w
          ? "Press a key..."
          : keyName(SET.bind[a]) + (ALT[a] ? " / " + keyName(ALT[a]) : ""),
        400,
        y + 17,
      );
    });
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = "16px Georgia";
    ctx.fillText("Button size", 480, 108);
    slider(480, 130, 220, (SET.btn - 0.7) / 0.6, "", false);
    ctx.fillStyle = SET.flip ? "#2f7d4a" : "#2a2563";
    ctx.fillRect(480, 150, 220, 30);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText("Left-handed layout: " + (SET.flip ? "On" : "Off"), 590, 171);
    ctx.fillStyle = "#2a2563";
    ctx.fillRect(480, 184, 220, 30);
    ctx.fillStyle = "#fff";
    ctx.fillText("Button opacity: " + Math.round(SET.op * 100) + "%", 590, 205);
    ctx.fillStyle = "#2a2563";
    ctx.fillRect(480, 218, 220, 30);
    ctx.fillStyle = "#fff";
    ctx.fillText("Reset controls", 590, 239);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 17px Georgia";
    ctx.fillStyle = "#2a2563";
    ctx.fillRect(480, 252, 220, 30);
    ctx.fillStyle = "#ffd23f";
    ctx.textAlign = "center";
    ctx.font = "bold 15px Georgia";
    ctx.fillText("Move / resize buttons", 590, 272);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 17px Georgia";
    ctx.fillText("Mouse (click a row to change)", 480, 300);
    MROWS.forEach(([k, l], i) => {
      const y = 306 + i * 27;
      ctx.fillStyle = "#2a2563";
      ctx.fillRect(480, y, 250, 24);
      ctx.fillStyle = "#fff";
      ctx.font = "15px Georgia";
      ctx.textAlign = "left";
      ctx.fillText(l, 490, y + 17);
      ctx.textAlign = "right";
      ctx.fillText(MNAME[SET.mouse[k]], 720, y + 17);
    });
    ctx.fillStyle = "#c9c5ff";
    ctx.font = "14px Georgia";
    [
      "PC: arrow keys, J (attack) and Down (interact) always work too. Click a row, then press a key.",
      "Mouse: choose what left click, right click and the wheel do. Phone: resize the buttons or go left-handed.",
      "On phone, the star uses power, the small arrow switches it, and potion buttons show when you own potions.",
    ].forEach((l, i) => ctx.fillText(l, W / 2, 388 + i * 18));
  } else if (stab === 2) {
    ctx.fillStyle = "#cfc8ff";
    ctx.font = "bold 16px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(
      "World Map: tap a region, then a checkpoint to travel there.",
      W / 2,
      80,
    );
    ctx.strokeStyle = "#6a60c0";
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let k = 0; k < 15; k++) {
      const n = nodePos(k);
      if (k) ctx.lineTo(n.x, n.y);
      else ctx.moveTo(n.x, n.y);
    }
    ctx.stroke();
    for (let k = 0; k < 15; k++) {
      const n = nodePos(k),
        cl = save.max >= (k + 1) * 10,
        op = k * 10 <= save.max;
      ctx.fillStyle = cl ? "#5be37d" : op ? "#ffd23f" : "#555a70";
      ctx.beginPath();
      ctx.arc(n.x, n.y, 14, 0, 6.28);
      ctx.fill();
      if (k === mapSel) {
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 18, 0, 6.28);
        ctx.stroke();
      }
      ctx.fillStyle = "#111";
      ctx.font = "bold 13px Georgia";
      ctx.fillText(k + 1, n.x, n.y + 4);
    }
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 20px Georgia";
    ctx.fillText(REG[mapSel][0], W / 2, 205);
    for (let j = 0; j < 10; j++) {
      const i = mapSel * 10 + j,
        r = chipRect(j),
        ok = i <= save.max && i < NLEV,
        cl = i < save.max;
      ctx.fillStyle = cl ? "#2f7d4a" : ok ? "#8a6a1a" : "#2a2d44";
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = hoverStage === i ? "#fff" : "#6a60c0";
      ctx.lineWidth = 2;
      ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = ok ? "#fff" : "#667";
      ctx.font = "bold 20px Georgia";
      ctx.fillText(i + 1, r.x + 31, r.y + 28);
      if (cl) {
        ctx.fillStyle = "#ffd23f";
        ctx.fillRect(r.x + 24, r.y + 36, 2, 18);
        ctx.fillStyle = "#e63946";
        ctx.fillRect(r.x + 26, r.y + 36, 12, 8);
      } else if (ok) {
        ctx.font = "12px Georgia";
        ctx.fillText("NEXT", r.x + 31, r.y + 52);
      }
    }
    ctx.fillStyle = "#c9c5ff";
    ctx.font = "15px Georgia";
    ctx.fillText(
      hoverStage >= 0
        ? "Stage " + (hoverStage + 1) + ": " + stageName(hoverStage)
        : "Flags are checkpoints you have reached.",
      W / 2,
      340,
    );
  } else {
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 18px Georgia";
    ctx.fillText("Elemental monsters", 40, 84);
    ctx.fillStyle = "#fff";
    ctx.font = "15px Georgia";
    [
      "Monsters have a level (Lv1-4), orbiting elements, and they fire back with their element.",
      "They raise a guard when hurt. Only blasts of the opposite element break through it.",
      "Blasts need a stage at least the monster's level. Same element: absorbed. Opposite: x2.",
      "Chain: Fire > Ice > Wind > Earth > Lightning > Water > Fire",
      "Powers: hit 1 shot, hit 2 bigger, hit 3 finisher (tornado, tidal wave, wedge, sky strike).",
      "Earth and Ice wedges lock onto the nearest target you are FACING.",
      "Sword: slash 1 = close range, slash 2 = flying slash, slash 3 = flying X (one-shots Lv1-2).",
      "Slash again quickly to chain 1, 2, 3. Fusion (stage 80+): your slashes carry your element.",
      "",
      "Defenses: Fire burns you. Water: bubble. Earth: stone skin. Wind: dodges. Ice: chills you.",
      "Your dragon counters their element and drains HP. Sprint unlocks at stage 65.",
    ].forEach((l, i) => ctx.fillText(l, 40, 112 + i * 24));
  }
}
const active = new Map();
function canvasPos(e) {
  const _p = canvasPos0(e);
  if (W > 800 && MENUST.includes(state)) _p.x -= (W - 800) / 2;
  return _p;
}
function canvasPos0(e) {
  const b = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - b.left) * W) / b.width,
    y: ((e.clientY - b.top) * canvas.height) / b.height,
  };
}
function hitBtn(p) {
  for (const k in btns)
    if (
      visible(k) &&
      Math.hypot(p.x - btns[k].x, p.y - btns[k].y) <= btns[k].r + 8
    )
      return k;
  return null;
}
function refreshTouch() {
  for (const k in touch) touch[k] = false;
  for (const k of active.values()) if (k) touch[k] = true;
}
const inRect = (p, r) =>
  p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
canvas.addEventListener("pointerdown", (e) => {
  initAudio();
  if (e.pointerType === "touch" && !touchMode) {
    touchMode = true;
    applyLayout();
  }
  const p = canvasPos(e);
  if (state === "editctl") {
    editDown(p);
    return;
  }
  if (state === "settings") {
    settingsDown(p);
    return;
  }
  if (state === "title") {
    MENU.forEach((m, i) => {
      if (inRect(p, { x: 270, y: 182 + i * 44, w: 260, h: 38 })) {
        menu = i;
        menuAct(i);
      }
    });
    return;
  }
  if (state === "shop") {
    SHOPTABS.forEach((t, i) => {
      if (inRect(p, { x: 130 + i * 200, y: 66, w: 190, h: 28 })) shopTab = i;
    });
    SROWS[shopTab].forEach((k, i) => {
      if (inRect(p, shopRect(i))) buy(k);
    });
    if (inRect(p, { x: 300, y: 372, w: 200, h: 42 })) advance();
    return;
  }
  if (state !== "play") {
    advance();
    return;
  }
  if (Math.hypot(p.x - W / 2, p.y - 24) < 26) {
    openSettings();
    return;
  }
  if (e.pointerType === "mouse") {
    const a = SET.mouse[e.button === 2 ? "right" : "left"];
    if (a && a !== "none") {
      mouseAct[a] = true;
      mouseBtn.set(e.pointerId, a);
    }
    return;
  }
  active.set(e.pointerId, hitBtn(p));
  refreshTouch();
});
canvas.addEventListener("pointermove", (e) => {
  if (active.has(e.pointerId)) {
    active.set(e.pointerId, hitBtn(canvasPos(e)));
    refreshTouch();
  }
});
const rel = (e) => {
  active.delete(e.pointerId);
  refreshTouch();
};
canvas.addEventListener("pointerup", rel);
canvas.addEventListener("pointercancel", rel);

// ---------- PHYSICS ----------
function solid(c, r) {
  if (c < 0 || c >= lvl.w) return true;
  if (r < 0 || r >= ROWS) return false;
  return tiles[r][c];
}
function tilesAt(e, fn) {
  const c0 = Math.floor(e.x / T),
    c1 = Math.floor((e.x + e.w - 0.01) / T),
    r0 = Math.floor(e.y / T),
    r1 = Math.floor((e.y + e.h - 0.01) / T);
  for (let r = r0; r <= r1; r++)
    for (let c = c0; c <= c1; c++) if (solid(c, r)) fn(c, r);
}
function moveEnt(e) {
  e.hitX = false;
  e.ground = false;
  e.x += e.vx;
  tilesAt(e, (c) => {
    if (e.vx > 0) e.x = c * T - e.w;
    else if (e.vx < 0) e.x = (c + 1) * T;
    e.hitX = true;
  });
  e.y += e.vy;
  tilesAt(e, (c, r) => {
    if (e.vy > 0) {
      e.y = r * T - e.h;
      e.ground = true;
    } else if (e.vy < 0) e.y = (r + 1) * T;
    e.vy = 0;
  });
}
const overlap = (a, b) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
function burst(x, y, color, n = 8) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28,
      s = 1 + Math.random() * 3;
    particles.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 1,
      life: 30,
      color,
    });
  }
}
function hurt(n = 1) {
  if (player.inv > 0) return;
  n = Math.max(1, n - (eff() > 9 ? Math.floor((eff() - 8) / 2) : 0));
  hearts -= n;
  if (save.dur > 0) save.dur--;
  sfx.hit();
  voice("hurt");
  burst(player.x + 11, player.y + 15, "#ff5a5a", 14);
  player.inv = 70 + Math.min(9, eff()) * 10;
  player.vy = -8;
  player.hang = null;
  if (hearts <= 0) {
    state = "over";
    save.cur = 0;
    if (score > save.best) save.best = score;
    persist();
    sfx.over();
  }
}
function hitBoss(d) {
  boss.hp -= d;
  boss.flash = 6;
  burst(boss.x + boss.w / 2, boss.y + 30, "#fff", 5);
  if (boss.hp <= 0) {
    boss.dead = true;
    goal.active = true;
    score += 500 * boss.k;
    save.shards += 8 + 4 * boss.k;
    save.gold += 30 * boss.k;
    burst(boss.x + boss.w / 2, boss.y + boss.h / 2, "#ffd23f", 40);
    sfx.win();
  }
}
function attack() {
  if (player.atkCd > 0 || player.hang) return;
  const st = swT > 0 ? swC : 1;
  player.sst = st;
  player.sfe = -1;
  if (fused && save.fu && (save.pw >> pi) & 1) {
    const c = [2, 3, 5][st - 1];
    if (mana >= c) {
      mana -= c;
      player.sfe = pi;
    } else pop(player, "No magic", "#9fd8ff");
  }
  player.atk = 12;
  player.atkCd = [18, 20, 34][st - 1];
  if (st === 3) {
    swC = 1;
    swT = 0;
  } else {
    swC = st + 1;
    swT = 44;
  }
  sfx.swing();
  voice(st === 3 ? "power" : "atk");
}
function slashHit(e, d, st, fe, dir) {
  const src = st === 1 ? "sword" : st === 2 ? "slash2" : "slash3";
  let fm = 1;
  if (fe >= 0) {
    let m = 1.25;
    if (BEATS[fe] === e.el) m *= 1.5;
    else if (BEATS[e.el] === fe) m *= 0.8;
    else if (fe === e.el) m = 1;
    fm = m;
    d *= m;
    if (m > 1.8) pop(e, "Fusion!", "#ffd23f");
  }
  fuseM = fm;
  hitEnemy(e, d, src);
  fuseM = 1;
  if (fe >= 0 && e.alive) {
    if (fe === 0) hitEnemy(e, e.max * 0.05, "slash2");
    else if (fe === 1) e.vy = -5;
    else if (fe === 2) {
      if (e.el !== 2) e.kv = dir * 5;
    } else if (fe === 3) {
      if (e.el !== 2) e.kv = dir * 8;
    } else if (fe === 4) e.freeze = 90;
    else e.freeze = 45;
  }
}
function swing() {
  // slash 1 = close range (forward and up). Slashes 2 and 3 fly out.
  const st = player.sst || 1,
    fe = player.sfe >= 0 ? player.sfe : -1,
    f = player.face,
    base = swordDmg() * [1.5, 2.2, 3.5][st - 1];
  if (st > 1) {
    slashes.push({
      x: player.x + 11 + f * 18,
      y: player.y + 14,
      vx: f * (st === 2 ? 9 : 8),
      life: st === 2 ? 24 : 42,
      st,
      d: base,
      fe,
      w: st === 2 ? 46 : 74,
      h: st === 2 ? 54 : 74,
      hit: new Set(),
    });
    beep(300 + st * 120, 0.2, "triangle", 0.06, 700);
    return;
  }
  const reach = 36 + save.sword * 3;
  const fr = {
    x: f > 0 ? player.x + player.w : player.x - reach,
    y: player.y - 6,
    w: reach,
    h: player.h + 10,
  };
  const u = {
    x: player.x - reach * 0.5,
    y: player.y - reach,
    w: player.w + reach,
    h: reach + 6,
  };
  let hit = false;
  {
    const keep = [];
    for (const m of mshots) {
      const r = { x: m.x - m.w / 2, y: m.y - m.h / 2, w: m.w, h: m.h };
      if (overlap(fr, r) || overlap(u, r)) {
        burst(m.x, m.y, "#fff", 6);
        hit = true;
      } else keep.push(m);
    }
    mshots = keep;
  }
  for (const e of enemies)
    if (e.alive && (overlap(fr, e) || overlap(u, e))) {
      slashHit(e, base, 1, fe, f);
      hit = true;
    }
  if (boss && !boss.dead && (overlap(fr, boss) || overlap(u, boss))) {
    hitBoss(base * 0.8 * (fe >= 0 ? 1.25 : 1));
    hit = true;
  }
  if (hit) sfx.stomp();
}
function updateSlashes() {
  for (const s of slashes) {
    s.x += s.vx;
    s.life--;
    if (solid(Math.floor(s.x / T), Math.floor(s.y / T))) s.life = 0;
    const hb = { x: s.x - s.w / 2, y: s.y - s.h / 2, w: s.w, h: s.h };
    for (const e of enemies)
      if (e.alive && !s.hit.has(e) && overlap(hb, e)) {
        s.hit.add(e);
        slashHit(e, s.d, s.st, s.fe, Math.sign(s.vx));
      }
    if (boss && !boss.dead && !s.hit.has(boss) && overlap(hb, boss)) {
      s.hit.add(boss);
      hitBoss(s.d * 0.8 * (s.fe >= 0 ? 1.25 : 1));
    }
    mshots = mshots.filter(
      (m) =>
        !overlap(hb, { x: m.x - m.w / 2, y: m.y - m.h / 2, w: m.w, h: m.h }),
    );
    if (tick % 2 === 0)
      particles.push({
        x: s.x - Math.sign(s.vx) * s.w * 0.3,
        y: s.y + (Math.random() - 0.5) * s.h * 0.7,
        vx: 0,
        vy: 0,
        life: 12,
        color: s.fe >= 0 ? ELEM[s.fe][1] : "#fff",
      });
  }
  slashes = slashes.filter((s) => s.life > 0);
}
function drawSlash(s) {
  const x = s.x - camX,
    f = Math.sign(s.vx) || 1,
    col = s.fe >= 0 ? ELEM[s.fe][1] : MC[save.sword];
  ctx.save();
  ctx.translate(x, s.y);
  ctx.globalAlpha = Math.min(1, s.life / 10);
  ctx.lineCap = "round";
  if (s.st === 2) {
    ctx.scale(f, 1);
    ctx.strokeStyle = col;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(-14, 0, s.h * 0.6, -1, 1);
    ctx.stroke();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-14, 0, s.h * 0.6, -0.9, 0.9);
    ctx.stroke();
  } else {
    ctx.rotate(Math.sin(tick * 0.2) * 0.12);
    const h = s.w / 2;
    ctx.strokeStyle = col;
    ctx.globalAlpha = Math.min(1, s.life / 10) * 0.55;
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(-h, -h);
    ctx.lineTo(h, h);
    ctx.moveTo(-h, h);
    ctx.lineTo(h, -h);
    ctx.stroke();
    ctx.globalAlpha = Math.min(1, s.life / 10);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-h, -h);
    ctx.lineTo(h, h);
    ctx.moveTo(-h, h);
    ctx.lineTo(h, -h);
    ctx.stroke();
  }
  ctx.restore();
}
// ---------- UPDATE ----------
function update() {
  tick++;
  if (toastT > 0) toastT--;
  if (state === "camp") campT++;
  if (state === "pages" || state === "story" || state === "clear") typeT += 1.6;
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.life--;
  }
  for (let i = particles.length - 1; i >= 0; i--)
    if (particles[i].life <= 0) particles.splice(i, 1);
  if (state !== "play") return;
  lt++;
  if (caveT > 0) {
    caveT--;
    if (caveT === 35) {
      state = "camp";
      campT = 0;
      if (!cave.used) {
        cave.used = true;
        hearts = maxH;
        mana = Math.min(maxMana(), mana + Math.round(maxMana() * 0.6));
      }
    }
    return;
  }
  const L = held("left"),
    R = held("right"),
    J = held("jump"),
    A = held("attack"),
    Pw = held("power"),
    Cy = held("cycle");
  if (A && !prevA) attack();
  prevA = A;
  if (Pw && !prevP) usePower();
  prevP = Pw;
  if (Cy && !prevC) cycle();
  prevC = Cy;
  {
    const Hl = held("heal"),
      Mn = held("manap"),
      In = held("interact"),
      Fu = held("fuse");
    if (Fu && !prevF && save.fu) {
      fused = !fused;
      pop(
        player,
        fused ? "Fusion ON" : "Fusion OFF",
        fused ? ELEM[pi][1] : "#bbb",
      );
    }
    prevF = Fu;
    if (Hl && !prevH) useHeal();
    prevH = Hl;
    if (Mn && !prevM) useMana();
    prevM = Mn;
    if (In && !prevI) interact();
    prevI = In;
  }
  if (player.atk > 0) {
    player.atk--;
    if (player.atk === 7) swing();
  }
  if (player.atkCd > 0) player.atkCd--;
  if (player.hcool > 0) player.hcool--;
  if (player.ret > 0) player.ret--;
  if (swT > 0 && --swT === 0) swC = 1;
  sprinting = !!save.sp && !!held("sprint");
  if (player.hang) doHang(J);
  else move(L, R, J);
  prevJ = J;
  if (state !== "play") return;
  for (const c of clouds) {
    if (c.s === 0) {
      if (c.stood && player.onCloud !== c) {
        c.s = 1;
        c.t = 0;
      }
    } else if (c.s === 1) {
      if (++c.t >= 20) {
        c.s = 2;
        c.t = 0;
      }
    } else if (c.s === 2) {
      if (++c.t >= 240) {
        c.s = 3;
        c.t = 0;
      }
    } else if (++c.t >= 20) {
      c.s = 0;
      c.stood = false;
    }
  }

  for (const e of enemies) {
    if (!e.alive) {
      e.squash++;
      continue;
    }
    if (e.flash > 0) e.flash--;
    if (e.cool > 0) e.cool--;
    e.anim += 0.3;
    const fz = e.freeze > 0;
    if (fz) e.freeze--;
    if (e.shT > 0 && --e.shT === 0) e.sh = e.el === 1 ? 1 : e.max * 0.3;
    if (e.guard > 0) e.guard--;
    if (e.gcd > 0) e.gcd--;
    else if (e.hp < e.max * 0.85 && Math.random() < 0.012) {
      e.guard = 130;
      e.gcd = 420;
      pop(e, "Guard up!", "#cfd8dc");
      burst(e.x + e.w / 2, e.y + e.h / 2, ELEM[e.el][1], 8);
    }
    if (e.wolf && e.cool <= 0 && !fz) {
      const dx = player.x - e.x;
      if (Math.abs(dx) < 240 && Math.abs(player.y - e.y) < 80)
        e.vx = Math.sign(dx) * e.sp * 1.8;
      else if (Math.abs(e.vx) > e.sp) e.vx = Math.sign(e.vx) * e.sp;
    }
    if (e.fly && !fz) {
      const dx = player.x - e.x,
        near = Math.abs(dx) < 320,
        bat = e.kind === "bat";
      e.vx = near
        ? Math.sign(dx) * e.sp * (bat ? 1.5 : 0.9)
        : (e.vx >= 0 ? 1 : -1) * e.sp;
      const ty = near
        ? player.y + (bat ? -10 + Math.sin(e.anim) * 50 : -30)
        : e.by + Math.sin(e.anim * 0.5) * 24;
      e.vy = Math.max(-3, Math.min(3, (ty - e.y) * 0.05));
    }
    if (fz && e.fly) e.vy = 0;
    if (e.kind === "spider" && e.ground && !fz) {
      if (Math.abs(e.vx) > e.sp) e.vx = Math.sign(e.vx) * e.sp;
      e.hop = (e.hop || 0) - 1;
      if (e.hop <= 0 && Math.abs(player.x - e.x) < 330) {
        e.vy = -9;
        e.vx = (Math.sign(player.x - e.x) || 1) * e.sp * 2.6;
        e.hop = 70 + Math.floor(Math.random() * 40);
      }
    }
    if (!e.fly) e.vy = Math.min(e.vy + GRAVITY, 14);
    const sx = e.vx;
    if (fz) e.vx = 0;
    if (e.kind === "ghost") {
      e.x += e.vx;
      e.y += e.vy;
      e.hitX = false;
      e.ground = false;
    } else moveEnt(e);
    if (fz) e.vx = sx;
    if (!fz && e.hitX) e.vx = -e.vx;
    if (
      !fz &&
      e.ground &&
      !solid(
        Math.floor((e.x + (e.vx > 0 ? e.w + 2 : -2)) / T),
        Math.floor((e.y + e.h + 2) / T),
      )
    ) {
      e.vx = -e.vx;
      e.cool = 30;
    }
    if (e.kv && e.el !== 2 && e.kind !== "golem") {
      pushX(e, e.kv);
      e.kv *= 0.86;
      if (Math.abs(e.kv) < 0.3) e.kv = 0;
    }
    if (e.alive && !fz && e.guard <= 0 && --e.fcd <= 0) {
      if (Math.abs(player.x - e.x) < 360 && Math.abs(player.y - e.y) < 140) {
        mFire(e);
        e.fcd = 300 - e.lv * 40 + Math.floor(Math.random() * 100);
      } else e.fcd = 30;
    }
    if (e.y > ROWS * T + 100) e.alive = false;
    if (e.alive && overlap(player, e)) {
      if (!fz) {
        if (e.el === 4) player.slow = 150;
        hurt(e.dm);
      }
    }
  }
  enemies = enemies.filter((e) => e.alive || e.squash < 20);
  if (state !== "play") return;

  if (boss && !boss.dead) {
    const b = boss,
      rage = b.hp < b.max / 2,
      dir = player.x > b.x ? 1 : -1;
    if (b.flash > 0) b.flash--;
    b.t--;
    if (b.fly) bossFly(b, dir, rage);
    else b.vy = Math.min(b.vy + GRAVITY, 14);
    if (!b.fly && b.ground) {
      b.vx = dir * b.sp * (rage ? 1.5 : 1);
      if (b.t <= 0) {
        b.vy = b.type === "spider" ? -15 : -13;
        b.vx =
          dir *
          (3 +
            Math.min(b.k, 10) * 0.2 +
            (rage ? 1.5 : 0) +
            (b.type === "spider" ? 2.5 : 0));
        b.t = rage ? 70 : 110;
      }
    }
    if (!b.fly) {
      moveEnt(b);
      if (b.hitX) b.vx = 0;
    }
    if (overlap(player, b)) hurt(b.dm);
  }
  if (state !== "play") return;
  petUpdate();
  powerUpdate();
  updateMShots();
  updateSlashes();
  const pr = 24 + save.pet * 6;
  for (const c of coins)
    if (!c.got && Math.hypot(player.x + 11 - c.x, player.y + 15 - c.y) < pr) {
      c.got = true;
      if (c.gem) {
        score += 30;
        save.shards += 3;
      } else {
        score += 10;
        save.gold += 2;
      }
      sfx.coin();
      burst(c.x, c.y, c.gem ? "#7fe0ff" : "#ffd23f", 5);
    }
  for (const sp of spikes) if (overlap(player, sp)) hurt(1);
  if (state !== "play") return;
  if (goal.active && overlap(player, goal)) {
    state = "clear";
    typeT = 0;
    score += 100;
    sfx.win();
    save.cur = hearts;
    save.max = Math.max(save.max, levelIndex + 1);
    save.level = levelIndex >= NLEV - 1 ? 0 : Math.min(NLEV - 1, save.max);
    if (score > save.best) save.best = score;
    const n = levelIndex + 1;
    let bt = -1;
    if (n % 4 === 0 && n <= 20) bt = n / 4 - 1;
    else if (n === 100) bt = 5;
    clearMsg = null;
    clearTitle = "A new power!";
    if (bt >= 0 && !((save.pw >> bt) & 1)) {
      save.pw |= 1 << bt;
      pi = bt;
      clearMsg = POWSTORY[bt];
    } else if ((levelIndex + 1) % 10 === 0 && levelIndex < NLEV - 1) {
      clearTitle = "Guardian defeated!";
      clearMsg = BOSSQ[((levelIndex + 1) / 10) % 5];
    }
    persist();
  }
  camX +=
    (Math.max(0, Math.min(lvl.w * T - W, player.x + 11 - W * 0.4)) - camX) *
    0.15;
}

// ---------- DRAW ----------
function hills(color, par, base, amp, freq) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 20)
    ctx.lineTo(x, base + Math.sin((x + camX * par) * freq) * amp);
  ctx.lineTo(W, H);
  ctx.fill();
}
function drawBackground(th) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, th.sky[0]);
  g.addColorStop(1, th.sky[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const night = th === THEMES[2];
  if (night) {
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 40; i++)
      ctx.fillRect((i * 97) % W, (i * 53) % 250, 2, 2);
  }
  ctx.fillStyle = night ? "#f5f0d0" : "rgba(255,255,255,.7)";
  ctx.beginPath();
  ctx.arc(650, 80, 32, 0, 6.28);
  ctx.fill();
  hills(th.far, 0.2, 300, 40, 0.008);
  if ([1, 6, 9].includes(Math.floor(levelIndex / 10))) drawBgVillage();
  hills(th.near, 0.45, 345, 28, 0.012);
}
function drawTiles(th) {
  const c0 = Math.max(0, Math.floor(camX / T)),
    c1 = Math.min(lvl.w - 1, c0 + Math.ceil(W / T) + 1);
  for (let r = 0; r < ROWS; r++)
    for (let c = c0; c <= c1; c++) {
      if (!tiles[r][c]) continue;
      const x = c * T - camX,
        y = r * T;
      ctx.fillStyle = th.dirt;
      ctx.fillRect(x, y, T, T);
      if (!(r > 0 && tiles[r - 1][c])) {
        ctx.fillStyle = th.grass;
        ctx.fillRect(x, y, T, 9);
      }
      ctx.fillStyle = "rgba(0,0,0,.12)";
      ctx.fillRect(x + 6, y + 16, 4, 4);
      ctx.fillRect(x + 20, y + 24, 4, 4);
    }
}
function drawPet() {
  const s = save.pet,
    P = pet,
    r = P.w / 2,
    hh = P.h / 2,
    LC =
      s === 6
        ? "hsl(" + ((tick * 4) % 360) + ",90%,65%)"
        : ["", "", "#ff3a3a", "#4aa8ff", "#ffffff", "#ffd23f"][s],
    fl = Math.sin(tick * 0.3),
    base =
      s === 1
        ? "#4a8f5a"
        : s === 5
          ? "#6a4a12"
          : s === 6
            ? "#2a2160"
            : "#3b3556";
  ctx.save();
  ctx.translate(P.x - camX + r, P.y + hh);
  ctx.scale(player.face > 0 ? 1 : -1, 1);
  if (s >= 5) {
    ctx.globalAlpha = 0.22 + 0.08 * Math.sin(tick * 0.15);
    ctx.fillStyle = LC;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.7, 0, 6.28);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (s === 6) {
    ctx.strokeStyle = LC;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(r * 0.6, -hh * 2.1, r * 0.5, 5, 0, 0, 6.28);
    ctx.stroke();
  }
  if (s >= 3) {
    ctx.fillStyle = "#554a80";
    const w = fl * 10;
    ctx.beginPath();
    ctx.moveTo(-2, -4);
    ctx.lineTo(-r - 16, -r - 8 - w);
    ctx.lineTo(-r - 4, -r + 2);
    ctx.lineTo(-r - 14, 2 - w / 2);
    ctx.lineTo(-4, 4);
    ctx.fill();
  }
  if (s >= 5) {
    ctx.fillStyle = s === 6 ? LC : "#d9a82a";
    ctx.globalAlpha = 0.75;
    const w2 = Math.sin(tick * 0.3 + 1) * 10;
    ctx.beginPath();
    ctx.moveTo(-6, -2);
    ctx.lineTo(-r - 26, -r + 6 - w2);
    ctx.lineTo(-r - 10, -r + 14);
    ctx.lineTo(-r - 22, 10 - w2 / 2);
    ctx.lineTo(-8, 6);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.moveTo(-r + 2, 2);
  ctx.quadraticCurveTo(-r - 10, 6 + fl * 3, -r - 14, -4 + fl * 4);
  ctx.lineTo(-r - 8, 2);
  ctx.lineTo(-r + 2, 8);
  ctx.fill();
  if (s < 3 && Math.abs(P.vx) > 0.5 && P.ground) {
    const l = Math.sin(tick * 0.5) * 4;
    ctx.fillRect(-r * 0.5 + l, hh - 3, 5, 5);
    ctx.fillRect(r * 0.3 - l, hh - 3, 5, 5);
  } else if (s < 3) {
    ctx.fillRect(-r * 0.5, hh - 3, 5, 5);
    ctx.fillRect(r * 0.3, hh - 3, 5, 5);
  }
  ctx.beginPath();
  ctx.ellipse(0, 0, r, hh, 0, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = s === 1 ? "#9ad89a" : "#5a5280";
  ctx.beginPath();
  ctx.ellipse(2, hh * 0.35, r * 0.6, hh * 0.4, 0, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.arc(r * 0.8, -hh * 0.7, hh * 0.75, 0, 6.28);
  ctx.fill();
  if (s >= 2) {
    ctx.fillStyle = "#d8d2c0";
    ctx.beginPath();
    ctx.moveTo(r * 0.5, -hh * 1.2);
    ctx.lineTo(r * 0.3, -hh * 1.9);
    ctx.lineTo(r * 0.8, -hh * 1.35);
    ctx.fill();
    ctx.strokeStyle = LC;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k < 3; k++) {
      const o = k * r * 0.45;
      ctx.moveTo(-r * 0.5 + o, -hh * 0.8);
      ctx.lineTo(-r * 0.4 + o, -hh * 0.3);
      ctx.lineTo(-r * 0.55 + o, hh * 0.1);
      ctx.lineTo(-r * 0.4 + o, hh * 0.6);
    }
    ctx.stroke();
  }
  ctx.fillStyle = s >= 2 ? LC : "#fff";
  ctx.beginPath();
  ctx.arc(r * 1.05, -hh * 0.8, 3, 0, 6.28);
  ctx.fill();
  if (pet.cd < 60) {
    ctx.fillStyle = pet.gc || "#ff9a1e";
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(r * 1.45, -hh * 0.5, 3 + fl, 0, 6.28);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
function drawBoss() {
  const b = boss;
  if (!b || b.dead) return;
  const x = b.x - camX,
    d = player.x > b.x ? 1 : -1,
    c = b.flash > 0 ? "#fff" : b.hp < b.max / 2 ? "#d94a4a" : b.col;
  ctx.fillStyle = c;
  if (b.type === "slime") {
    ctx.beginPath();
    ctx.ellipse(x + 32, b.y + 34, 34, b.ground ? 30 : 33, 0, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath();
    ctx.moveTo(x + 14, b.y + 10);
    ctx.lineTo(x + 18, b.y - 4);
    ctx.lineTo(x + 26, b.y + 6);
    ctx.lineTo(x + 32, b.y - 8);
    ctx.lineTo(x + 38, b.y + 6);
    ctx.lineTo(x + 46, b.y - 4);
    ctx.lineTo(x + 50, b.y + 10);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(x + 22, b.y + 32, 7, 0, 6.28);
    ctx.arc(x + 42, b.y + 32, 7, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath();
    ctx.arc(x + 22 + d * 2, b.y + 33, 3.5, 0, 6.28);
    ctx.arc(x + 42 + d * 2, b.y + 33, 3.5, 0, 6.28);
    ctx.fill();
  } else if (
    b.type === "bat" ||
    b.type === "spider" ||
    b.type === "golem" ||
    b.type === "ghost"
  ) {
    drawBossBig(b, x, d, c);
  } else if (b.type === "wolf") {
    ctx.save();
    ctx.translate(x + 38, b.y + 26);
    ctx.scale(d, 1);
    const l = Math.sin(tick * 0.3) * 5;
    ctx.fillRect(-26 + l, 8, 9, 14);
    ctx.fillRect(-8 - l, 8, 9, 14);
    ctx.fillRect(14 + l, 8, 9, 14);
    ctx.beginPath();
    ctx.moveTo(-32, -4);
    ctx.lineTo(-48, -18 + l);
    ctx.lineTo(-32, 8);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 18, 0, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(28, -12, 16, 0, 6.28);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(20, -24);
    ctx.lineTo(22, -38);
    ctx.lineTo(30, -26);
    ctx.moveTo(30, -26);
    ctx.lineTo(36, -36);
    ctx.lineTo(38, -22);
    ctx.fill();
    ctx.fillStyle = "#ffe34a";
    ctx.fillRect(32, -18, 8, 5);
    ctx.restore();
  } else {
    // the Shadow Knight, an evil version of you
    ctx.save();
    ctx.translate(x + 20, b.y);
    ctx.scale(d, 1);
    ctx.fillStyle = "#4a0a14";
    ctx.beginPath();
    ctx.moveTo(-10, 20);
    ctx.lineTo(-30, 50);
    ctx.lineTo(-10, 50);
    ctx.fill();
    ctx.fillStyle = c;
    ctx.fillRect(-14, 22, 28, 22);
    ctx.fillRect(-12, 44, 10, 12);
    ctx.fillRect(2, 44, 10, 12);
    ctx.beginPath();
    ctx.arc(0, 14, 15, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#ff2a2a";
    ctx.fillRect(2, 9, 13, 5);
    ctx.fillStyle = "#5a5a6a";
    ctx.fillRect(-4, -8, 8, 10);
    ctx.save();
    ctx.translate(16, 30);
    ctx.rotate(Math.sin(tick * 0.1) * 0.3);
    ctx.fillStyle = "#b01a2a";
    ctx.fillRect(-2, -40, 6, 44);
    ctx.fillStyle = "#222";
    ctx.fillRect(-8, 2, 18, 5);
    ctx.restore();
    ctx.restore();
  }
}
function heart(x, y, full) {
  ctx.fillStyle = full ? "#ff4d6d" : "rgba(0,0,0,.3)";
  ctx.beginPath();
  ctx.moveTo(x, y + 4);
  ctx.bezierCurveTo(x - 10, y - 6, x - 14, y + 8, x, y + 16);
  ctx.bezierCurveTo(x + 14, y + 8, x + 10, y - 6, x, y + 4);
  ctx.fill();
}
function overlayText(title, lines, size = 54) {
  ctx.fillStyle = "rgba(10,10,30,.78)";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffd23f";
  ctx.textAlign = "center";
  ctx.font = "bold " + size + "px Georgia";
  ctx.fillText(title, W / 2, 130);
  ctx.fillStyle = "#fff";
  ctx.font = "19px Georgia";
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 185 + i * 30));
}
function wrap(t, n) {
  const w = t.split(" "),
    o = [];
  let l = "";
  for (const x of w) {
    if ((l + x).length > n) {
      o.push(l);
      l = "";
    }
    l += x + " ";
  }
  o.push(l);
  return o;
}
function drawTitle() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#0b0a24");
  g.addColorStop(1, "#3b2a6e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(tick * 0.03 + i));
    ctx.fillStyle = "#fff";
    ctx.fillRect((i * 131) % W, (i * 71) % 260, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#f5f0d0";
  ctx.beginPath();
  ctx.arc(660, 90, 38, 0, 6.28);
  ctx.fill();
  camX = tick * 0.6;
  hills("#241f4d", 0.5, 330, 30, 0.01);
  ctx.fillStyle = "#120e2c";
  ctx.fillRect(530, 270, 140, 90);
  ctx.fillRect(520, 235, 32, 125);
  ctx.fillRect(648, 235, 32, 125);
  ctx.beginPath();
  ctx.moveTo(516, 235);
  ctx.lineTo(536, 205);
  ctx.lineTo(556, 235);
  ctx.moveTo(644, 235);
  ctx.lineTo(664, 205);
  ctx.lineTo(684, 235);
  ctx.fill();
  ctx.fillStyle = "#ffcf4a";
  ctx.fillRect(594, 300, 12, 18);
  ctx.fillRect(530, 250, 6, 10);
  ctx.fillRect(656, 250, 6, 10);
  hills("#150f33", 0.9, 385, 22, 0.015);
  const dx = ((tick * 1.3) % 1000) - 120,
    dy = 110 + Math.sin(tick * 0.04) * 18,
    w = Math.sin(tick * 0.25) * 10;
  ctx.fillStyle = "#9a8fd6";
  ctx.beginPath();
  ctx.ellipse(dx, dy, 14, 7, 0, 0, 6.28);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(dx - 2, dy - 2);
  ctx.lineTo(dx - 14, dy - 16 - w);
  ctx.lineTo(dx + 6, dy - 3);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(dx + 13, dy - 3, 5, 0, 6.28);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.shadowColor = "#ffb030";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#ffd23f";
  ctx.font = "bold 68px Georgia";
  ctx.fillText("TINY KNIGHT", W / 2, 100);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#cfc8ff";
  ctx.font = "italic 20px Georgia";
  ctx.fillText("The Road to the Shadow Citadel", W / 2, 134);
  MENU.forEach((m, i) => {
    const y = 182 + i * 44,
      sel = i === menu;
    ctx.fillStyle = sel ? "rgba(255,210,63,.95)" : "rgba(30,26,80,.8)";
    ctx.fillRect(270, y, 260, 38);
    ctx.strokeStyle = sel ? "#fff" : "#6a60c0";
    ctx.lineWidth = 2;
    ctx.strokeRect(270, y, 260, 38);
    ctx.fillStyle = sel ? "#1a1405" : "#e8e4ff";
    ctx.font = "bold 20px Georgia";
    ctx.fillText(menuLabel(i), W / 2, y + 26);
  });
  if (window.Cloud && Cloud.user) {
    ctx.fillStyle = "#cfc8ff";
    ctx.font = "15px Georgia";
    ctx.fillText("Signed in: " + Cloud.user.email, W / 2, 408);
  }
  if (toastT > 0) {
    ctx.fillStyle = "#5be37d";
    ctx.font = "bold 20px Georgia";
    ctx.fillText(toast, W / 2, 425);
  }
}
function drawBtns() {
  for (const k in btns) {
    if (!visible(k)) continue;
    const b = btns[k],
      on = touch[k],
      r = b.r * (on ? 0.92 : 1),
      g = ctx.createRadialGradient(
        b.x - r * 0.3,
        b.y - r * 0.3,
        r * 0.1,
        b.x,
        b.y,
        r,
      );
    g.addColorStop(0, on ? "rgba(255,230,140,.9)" : "rgba(255,255,255,.35)");
    g.addColorStop(1, on ? "rgba(255,170,40,.85)" : "rgba(40,40,90,.55)");
    ctx.globalAlpha = on ? Math.min(1, SET.op + 0.3) : SET.op;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, r, 0, 6.28);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.75)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.save();
    ctx.translate(b.x, b.y);
    if (k === "left" || k === "right") {
      ctx.scale(k === "left" ? -1 : 1, 1);
      ctx.beginPath();
      ctx.moveTo(-10, -16);
      ctx.lineTo(14, 0);
      ctx.lineTo(-10, 16);
      ctx.fill();
    } else if (k === "jump") {
      ctx.beginPath();
      ctx.moveTo(-18, 8);
      ctx.lineTo(0, -14);
      ctx.lineTo(18, 8);
      ctx.lineTo(10, 8);
      ctx.lineTo(0, -5);
      ctx.lineTo(-10, 8);
      ctx.fill();
    } else if (k === "fuse") {
      ctx.fillStyle = fused ? ELEM[pi][1] : "#fff";
      ctx.rotate(0.785);
      ctx.fillRect(-2, -16, 4, 24);
      ctx.fillRect(-8, 6, 16, 4);
      ctx.beginPath();
      ctx.arc(0, -18, 4, 0, 6.28);
      ctx.fill();
    } else if (k === "sprint") {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-14, -11);
      ctx.lineTo(0, 0);
      ctx.lineTo(-14, 11);
      ctx.moveTo(0, -11);
      ctx.lineTo(14, 0);
      ctx.lineTo(0, 11);
      ctx.stroke();
    } else if (k === "heal") {
      ctx.fillStyle = "#ff6b8a";
      ctx.beginPath();
      ctx.arc(0, 3, 11, 0, 6.28);
      ctx.fill();
      ctx.fillRect(-4, -14, 8, 8);
    } else if (k === "manap") {
      ctx.fillStyle = "#6ab4ff";
      ctx.beginPath();
      ctx.arc(0, 3, 11, 0, 6.28);
      ctx.fill();
      ctx.fillRect(-4, -14, 8, 8);
    } else if (k === "interact") {
      ctx.fillStyle = "#fff";
      ctx.font = "bold 28px Georgia";
      ctx.textAlign = "center";
      ctx.fillText("!", 0, 10);
    } else if (k === "power") {
      ctx.fillStyle = (save.pw >> pi) & 1 ? POW[pi].c : "#888";
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2,
          rr = i % 2 ? 7 : 18;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.fill();
    } else if (k === "cycle") {
      ctx.fillRect(-9, -2, 18, 4);
      ctx.beginPath();
      ctx.moveTo(6, -8);
      ctx.lineTo(14, 0);
      ctx.lineTo(6, 8);
      ctx.fill();
    } else {
      ctx.rotate(0.785);
      ctx.fillRect(-3, -20, 6, 26);
      ctx.fillRect(-10, 6, 20, 5);
      ctx.fillRect(-3, 11, 6, 8);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}
function draw() {
  if (W > 800 && MENUST.includes(state)) {
    const Ws = W;
    ctx.fillStyle = "#0d0b22";
    ctx.fillRect(0, 0, Ws, H);
    W = 800;
    ctx.save();
    ctx.translate(Math.round((Ws - 800) / 2), 0);
    drawGame();
    ctx.restore();
    W = Ws;
  } else drawGame();
  if (PH) drawPanel();
}
function drawPanel() {
  const y0 = H,
    g = ctx.createLinearGradient(0, y0, 0, y0 + PH);
  g.addColorStop(0, "#1a1738");
  g.addColorStop(1, "#0c0a1f");
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, W, PH);
  ctx.fillStyle = "#6a60c0";
  ctx.fillRect(0, y0, W, 3);
  if (state === "play") drawBtns();
  else {
    ctx.fillStyle = "#6c6a9a";
    ctx.font = "bold 20px Georgia";
    ctx.textAlign = "center";
    ctx.fillText("Your controls appear here during play", W / 2, y0 + PH / 2);
  }
}
function drawGame() {
  if (state === "editctl") {
    drawEdit();
    return;
  }
  if (state === "settings") {
    drawSettings();
    return;
  }
  if (state === "camp") {
    drawCamp();
    return;
  }
  if (state === "pages") {
    drawTitle();
    overlayText(
      pagesTitle,
      [
        ...reveal(wrap(pagesArr[pageI], 50), typeT),
        "",
        "(" +
          (pageI + 1) +
          "/" +
          pagesArr.length +
          ")  Press any key or tap (Esc skips all)",
      ],
      46,
    );
    return;
  }
  if (state === "title") {
    drawTitle();
    return;
  }
  if (state === "credits") {
    drawTitle();
    overlayText(
      "Credits",
      [
        "Game design and story: you",
        "Built step by step with Claude",
        "Made with HTML5 Canvas and JavaScript",
        "",
        "Press Enter or tap to go back",
      ],
      44,
    );
    return;
  }
  if (state === "shop") {
    drawShop();
    return;
  }
  const rg = Math.floor(levelIndex / 10),
    th = THEMES[REG[rg][1]];
  ctx.clearRect(0, 0, W, H);
  drawBackground(th);
  drawTiles(th);
  drawScenery();
  ctx.fillStyle = "#c8d0d8";
  for (const s of spikes) {
    const x = s.col * T - camX;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 10 + 1, 12 * T);
      ctx.lineTo(x + i * 10 + 6, 12 * T - 16);
      ctx.lineTo(x + i * 10 + 11, 12 * T);
      ctx.fill();
    }
  }
  coins.forEach((c, i) => {
    if (c.got) return;
    if (c.gem) {
      ctx.fillStyle = "#7fe0ff";
      ctx.beginPath();
      ctx.moveTo(c.x - camX, c.y - 12);
      ctx.lineTo(c.x - camX + 9, c.y);
      ctx.lineTo(c.x - camX, c.y + 12);
      ctx.lineTo(c.x - camX - 9, c.y);
      ctx.fill();
      return;
    }
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath();
    ctx.ellipse(
      c.x - camX,
      c.y,
      Math.abs(Math.cos(tick * 0.08 + i)) * 7 + 2,
      9,
      0,
      0,
      6.28,
    );
    ctx.fill();
    ctx.strokeStyle = "#c79a10";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  if (goal.active) {
    const fx = goal.x - camX + 14;
    ctx.fillStyle = "#ddd";
    ctx.fillRect(fx, goal.y, 4, goal.h);
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath();
    ctx.arc(fx + 2, goal.y, 5, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#e63946";
    ctx.beginPath();
    ctx.moveTo(fx + 4, goal.y + 4);
    ctx.lineTo(fx + 42, goal.y + 14 + Math.sin(tick * 0.15) * 3);
    ctx.lineTo(fx + 4, goal.y + 28);
    ctx.fill();
  }
  for (const e of enemies) drawEnemy(e);
  for (const m of mshots) drawPW(m);
  for (const p of pops) {
    ctx.globalAlpha = Math.min(1, p.l / 20);
    ctx.fillStyle = p.c;
    ctx.font = "bold 13px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(p.t, p.x - camX, p.y);
    p.y -= 0.6;
    p.l--;
  }
  ctx.globalAlpha = 1;
  pops = pops.filter((p) => p.l > 0);
  drawBoss();
  drawPet();
  drawPlayer();
  for (const q of shots) {
    ctx.fillStyle = ELEM[q.el || 0][1];
    ctx.beginPath();
    ctx.arc(q.x - camX, q.y, 7, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(q.x - camX, q.y, 3.5, 0, 6.28);
    ctx.fill();
  }
  for (const q of pws) drawPW(q);
  for (const s of slashes) drawSlash(s);
  for (const r of rings) {
    ctx.strokeStyle = "rgba(200,230,255," + r.l / 14 + ")";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(r.x - camX, r.y, r.r, r.r * 0.35, 0, 0, 6.28);
    ctx.stroke();
    r.r += 3;
    r.l--;
  }
  rings = rings.filter((r) => r.l > 0);
  for (const b of bolts) {
    ctx.strokeStyle = "#fff7a0";
    ctx.lineWidth = 4;
    ctx.beginPath();
    let by = 0,
      bx = b.x - camX;
    ctx.moveTo(bx, 0);
    while (by < b.y) {
      by += 26;
      bx += (Math.random() - 0.5) * 26;
      ctx.lineTo(bx, Math.min(by, b.y + 10));
    }
    ctx.stroke();
    b.l--;
  }
  bolts = bolts.filter((b) => b.l > 0);
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / 30);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - camX, p.y, 4, 4);
  }
  ctx.globalAlpha = 1;
  {
    const hs = Math.min(26, 300 / maxH);
    for (let i = 0; i < maxH; i++) heart(24 + i * hs, 12, i < hearts);
  }
  ctx.textAlign = "left";
  ctx.font = "bold 17px Georgia";
  ctx.fillStyle = "#ffd23f";
  ctx.beginPath();
  ctx.arc(20, 48, 8, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText(save.gold, 36, 54);
  ctx.fillStyle = "#7fe0ff";
  ctx.beginPath();
  ctx.moveTo(100, 38);
  ctx.lineTo(108, 48);
  ctx.lineTo(100, 58);
  ctx.lineTo(92, 48);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText(save.shards, 116, 54);
  ctx.fillStyle = save.dur > 0 ? "#fff" : "#ff8a8a";
  ctx.font = "14px Georgia";
  ctx.textAlign = "left";
  ctx.fillText("Armor " + save.dur + "/10", 24, 96);
  ctx.fillStyle = "#12203f";
  ctx.fillRect(20, 62, 150, 12);
  ctx.fillStyle = "#4aa8ff";
  ctx.fillRect(20, 62, (150 * mana) / maxMana(), 12);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1;
  ctx.strokeRect(20, 62, 150, 12);
  ctx.fillStyle = "#fff";
  ctx.font = "11px Georgia";
  ctx.fillText(Math.floor(mana) + "/" + maxMana() + " magic", 24, 72);
  ctx.fillStyle = "#ff6b8a";
  ctx.beginPath();
  ctx.arc(192, 68, 6, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "13px Georgia";
  ctx.fillText("x" + save.hp, 201, 73);
  ctx.fillStyle = "#6ab4ff";
  ctx.beginPath();
  ctx.arc(238, 68, 6, 0, 6.28);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText("x" + save.mp, 247, 73);
  ctx.fillStyle = "#ffd23f";
  ctx.font = "bold 17px Georgia";
  ctx.fillText("Lv " + charLevel(), W / 2 + 40, 30);
  {
    const sg = swT > 0 ? swC : 1;
    ctx.font = "12px Georgia";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "left";
    ctx.fillText("Slash", 24, 146);
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = sg > k ? "#ffd23f" : "#444";
      ctx.fillRect(66 + k * 14, 138, 10, 5);
    }
    if (fused && save.fu) {
      ctx.fillStyle = ELEM[pi][1];
      ctx.font = "bold 13px Georgia";
      ctx.fillText("FUSION: " + ELEM[pi][0], 24, 164);
    }
  }
  if (save.pw) {
    const p = POW[pi],
      y = 120;
    ctx.fillStyle = (save.pw >> pi) & 1 ? p.c : "#555";
    ctx.beginPath();
    ctx.arc(32, y, 11, 0, 6.28);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(32, y, 14, -Math.PI / 2, -Math.PI / 2 + 6.28 * (1 - pcd / p.cd));
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "left";
    ctx.font = "14px Georgia";
    ctx.fillText(
      p.n + " (" + keyName(SET.bind.power) + ") " + p.mp + " MP",
      52,
      y + 5,
    );
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = (comboT > 0 ? combo : 1) > k ? p.c : "#444";
      ctx.fillRect(52 + k * 14, y + 10, 10, 5);
    }
  }
  ctx.strokeStyle = "rgba(255,255,255,.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W / 2, 24, 8, 0, 6.28);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(W / 2 + Math.cos(a) * 10, 24 + Math.sin(a) * 10);
    ctx.lineTo(W / 2 + Math.cos(a) * 14, 24 + Math.sin(a) * 14);
    ctx.stroke();
  }
  ctx.textAlign = "right";
  ctx.fillStyle = "#fff";
  ctx.font = "bold 17px Georgia";
  ctx.fillText("Score " + score, W - 16, 26);
  ctx.font = "14px Georgia";
  ctx.fillText(
    "Stage " + (levelIndex + 1) + "/" + NLEV + "  " + REG[rg][0],
    W - 16,
    48,
  );
  ctx.fillText(stageName(levelIndex), W - 16, 66);
  if (boss && !boss.dead) {
    ctx.fillStyle = "#300";
    ctx.fillRect(W / 2 - 150, 86, 300, 14);
    ctx.fillStyle = "#e33";
    ctx.fillRect(W / 2 - 150, 86, (300 * Math.max(0, boss.hp)) / boss.max, 14);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 - 150, 86, 300, 14);
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 16px Georgia";
    ctx.fillText(boss.name, W / 2, 80);
    if (lt < 150) {
      ctx.font = "bold 40px Georgia";
      ctx.fillText("BOSS FIGHT", W / 2, 170);
    }
  }
  if (state === "play" && lt < 140) {
    ctx.globalAlpha = Math.min(1, (140 - lt) / 40);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.shadowColor = "#000";
    ctx.shadowBlur = 6;
    ctx.font = "bold 26px Georgia";
    ctx.fillText(
      "Stage " + (levelIndex + 1) + ": " + stageName(levelIndex),
      W / 2,
      124,
    );
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
  {
    const n = nearI();
    if (n) {
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.font = "bold 15px Georgia";
      ctx.fillText(
        "[" +
          keyName(SET.bind.interact) +
          "] " +
          (n === "cave" ? "Enter the cave camp" : "Talk"),
        player.x - camX + 11,
        player.y - 22,
      );
    }
  }
  if (dlg && dlg.t > 0 && state === "play") {
    dlg.t--;
    ctx.fillStyle = "rgba(10,10,40,.88)";
    ctx.fillRect(W / 2 - 300, 300, 600, 86);
    ctx.strokeStyle = "#ffd23f";
    ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 - 300, 300, 600, 86);
    ctx.fillStyle = "#ffd23f";
    ctx.textAlign = "left";
    ctx.font = "bold 15px Georgia";
    ctx.fillText(dlg.who, W / 2 - 284, 322);
    ctx.fillStyle = "#fff";
    ctx.font = "16px Georgia";
    wrap(dlg.text, 62).forEach((l, i) =>
      ctx.fillText(l, W / 2 - 284, 346 + i * 20),
    );
  }
  if (caveT > 0) {
    const a = Math.sin((caveT / 70) * Math.PI);
    ctx.fillStyle = "rgba(0,0,0," + a + ")";
    ctx.fillRect(0, 0, W, H);
    if (a > 0.6) {
      ctx.fillStyle = "#cfc8ff";
      ctx.textAlign = "center";
      ctx.font = "italic 22px Georgia";
      ctx.fillText(
        "You rest in the cave and your strength returns...",
        W / 2,
        H / 2,
      );
    }
  }
  if (flash > 0) {
    ctx.fillStyle = "rgba(255,255,200," + flash / 14 + ")";
    ctx.fillRect(0, 0, W, H);
  }
  if (touchMode && !PH && state === "play") drawBtns();
  if (state === "story") {
    const s = REG[rg];
    overlayText(
      s[0],
      [
        ...reveal(wrap(s[2], 52), typeT),
        "",
        "Stage " +
          (levelIndex + 1) +
          " of " +
          NLEV +
          ": " +
          stageName(levelIndex),
        "Press any key or tap to continue",
      ],
      46,
    );
  }
  if (state === "clear")
    overlayText(
      clearMsg ? clearTitle : "Stage cleared!",
      clearMsg
        ? [
            ...reveal(wrap(clearMsg, 52), typeT),
            "",
            "Press any key or tap to continue",
          ]
        : [
            "+100 bonus   Score: " + score,
            levelIndex >= NLEV - 1
              ? "Press Enter to see what happens next"
              : "Press Enter or tap to visit the shop",
          ],
      clearMsg ? 44 : 54,
    );
  if (state === "over")
    overlayText("You fell in battle", [
      "Score: " + score + "   Shards: " + save.shards,
      "Press Enter or tap to shop, then retry",
    ]);
  if (state === "win")
    overlayText(
      "The curse is broken",
      [
        "The Shadow Knight fades, and the land is safe.",
        "Final score: " + score + "   Best: " + save.best,
        "Your gear is kept. Press Enter for the title screen",
      ],
      46,
    );
}
// fixed 60-steps-per-second timing, so the game runs at the same speed on 30, 60, 120 and 144 Hz screens
let lastTs = 0,
  acc = 0;
const STEP = 1000 / 60;
function gameLoop(ts) {
  ts = ts || 0;
  if (!lastTs) lastTs = ts;
  acc += Math.min(100, ts - lastTs);
  lastTs = ts;
  let n = 0;
  while (acc >= STEP - 1 && n < 4) {
    update();
    acc -= STEP;
    n++;
  }
  if (n >= 4) acc = 0;
  if (acc < 0) acc = 0;
  draw();
  requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);

const canvas = document.getElementById("game"),
  ctx = canvas.getContext("2d");
const W = 800,
  H = 450,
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
  ["Frost Slime", "slime", "#5ac8ff"],
  ["Stone Wolf", "wolf", "#9b7b45"],
  ["Storm Slime", "slime", "#b04aff"],
  ["Dire Pack Lord", "wolf", "#555a66"],
  ["Magma Slime", "slime", "#ff7a2a"],
  ["Glacier Wolf", "wolf", "#aee8ff"],
  ["Toxic Slime", "slime", "#7bd33a"],
  ["Thunder Wolf", "wolf", "#ffd23f"],
  ["Abyss Slime", "slime", "#2a2a8a"],
  ["Inferno Wolf King", "wolf", "#ff3a1a"],
  ["Crystal Slime", "slime", "#ff7ad9"],
  ["Void Wolf", "wolf", "#6a1a9a"],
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
  ["Ice", "#5ac8ff"],
  ["Earth", "#9b7b45"],
  ["Storm", "#b04aff"],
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
];
const PETN = ["", "Hatchling", "Crimson Drake", "Azure Wyvern", "Ivory Dragon"];
const PCFG = [
  null,
  { cd: 600, n: 1 },
  { cd: 420, n: 1 },
  { cd: 360, n: 2 },
  { cd: 240, n: 3 },
]; // frames: 10s, 7s, 6s, 4s
const SC = [4, 8, 13, 20, 30, 44, 62, 86, 120],
  PC = [15, 45, 110];
const COSTS = { sword: SC, armor: SC, pet: PC, magic: SC },
  MAXL = { sword: 9, armor: 9, pet: 3, magic: 9 };
const MENU = ["New Game", "Load Game", "Settings", "Credits", "Log In"];
const menuLabel = (i) =>
  i === 4
    ? window.Cloud && Cloud.user
      ? "Log Out"
      : "Log In"
    : MENU[i] +
      (i === 1 && hasSave() ? " (Stage " + (save.level + 1) + ")" : "");
const dmgAt = (l) => Math.round(2 * 1.45 ** l),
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
  n.pet = Math.max(1, Math.min(4, n.pet));
  n.sword = Math.min(9, n.sword);
  n.armor = Math.min(9, n.armor);
  n.level = Math.min(NLEV - 1, n.level);
  n.dur = Math.min(10, n.dur);
  n.mg = Math.min(9, n.mg);
  n.hp = Math.min(9, n.hp);
  n.mp = Math.min(9, n.mp);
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
function makeLevel(i) {
  const L = {
      village: i % 10 === 0,
      boss: (i + 1) % 10 === 0,
      ground: [],
      plats: [],
      coins: [],
      enemies: [],
      spikes: [],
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
  L.w = 70 + Math.floor(i / 10) * 3;
  let c = 0;
  while (c < L.w - 12) {
    const end = Math.min(
      L.w - 10,
      c + (c === 0 && i % 10 === 0 ? 11 : 7) + Math.floor(r() * 7),
    );
    L.ground.push([c, end]);
    if (c > 6 && r() < 0.35) L.spikes.push(end - 3);
    L.coins.push([c + 1, 11, Math.min(5, end - c - 2)]); // coins at ground level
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
  const cs = L.ground.filter(([a, b]) => a > 6 && b - a >= 7);
  if (cs.length >= 4) {
    const a = cs[Math.floor(cs.length * 0.3)],
      b = cs[Math.floor(cs.length * 0.7)];
    L.cave = {
      a: a[0] + Math.floor((a[1] - a[0]) / 2) - 1,
      b: b[0] + Math.floor((b[1] - b[0]) / 2) - 1,
    };
  }
  const segs = L.ground.filter(([a, b]) => a > 6 && b - a >= 7),
    used = {};
  for (let k = 0; k < 6 && segs.length; k++) {
    // exactly 6 monsters, random wolves and slimes
    const g = segs[Math.floor((k * segs.length) / 6)],
      n = used[g[0]] || 0;
    used[g[0]] = n + 1;
    const col = g[0] + 2 + n * 3;
    if (col < g[1] - 1)
      L.enemies.push({
        col,
        wolf: r() < 0.5,
        el: (Math.floor(i / 10) + Math.floor(r() * 2)) % 4,
      });
  }
  return L;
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
  coins = [];
  for (const [c, r, n] of lvl.coins)
    for (let k = 0; k < n; k++) {
      if (r === 11 && lvl.spikes.some((sp) => Math.abs(c + k - sp) <= 1))
        continue;
      coins.push({ x: (c + k) * T + 16, y: r * T + 16, got: false });
    }
  const hp = 2 + Math.floor(i / 4),
    sp = Math.min(2.6, 0.8 + i * 0.012),
    dm = 1 + Math.floor(i / 40);
  enemies = lvl.enemies.map((o) => {
    const w = o.wolf,
      h = w ? Math.ceil(hp * 0.8) : hp;
    return {
      x: o.col * T + 3,
      y: 11 * T,
      w: w ? 34 : 26,
      h: w ? 22 : 24,
      vx: -sp,
      vy: 0,
      sp,
      hp: h,
      max: h,
      wolf: w,
      el: o.el,
      dm,
      alive: true,
      squash: 0,
      flash: 0,
      ground: false,
      cool: 0,
      anim: 0,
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
          w = t === "slime" ? 64 : t === "wolf" ? 76 : 40,
          h = t === "slime" ? 64 : t === "wolf" ? 46 : 56,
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
          sp: 1 + Math.min(k, 10) * 0.1,
          dm: 1 + Math.floor(k / 4),
          type: t,
          name: bs[0],
          col: bs[2],
          dead: false,
          flash: 0,
          ground: false,
        };
      })()
    : null;
  maxH = 3 + eff();
  hearts = maxH;
  shots = [];
  particles.length = 0;
  lt = 0;
  camX = 0;
  pws = [];
  bolts = [];
  pcd = 0;
  if (save.pw && !((save.pw >> pi) & 1)) cycle();
  mana = maxMana();
  caveT = 0;
  dlg = null;
  cave = lvl.cave
    ? {
        x: lvl.cave.a * T,
        y: 12 * T - 96,
        w: 64,
        h: 96,
        tx: lvl.cave.b * T,
        used: false,
      }
    : null;
  npc = lvl.village
    ? { x: 6 * T, y: 12 * T - 32, w: 20, h: 32, talked: false }
    : null;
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
  state = i % 10 === 0 ? "story" : "play";
}
function advance() {
  if (state === "story") state = "play";
  else if (state === "pages") {
    pageI++;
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
  };
let touchMode = false;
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
      shopTab ^= 1;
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
    (e.code === "Enter" || e.code === "Space" || e.code === "Escape")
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
  "Grandfather's last strength breaks free: LIGHTNING. 'Finish it, my child.'",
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
} catch (e) {}
const saveSet = () => {
  try {
    localStorage.setItem("tinyKnightSet", JSON.stringify(SET));
  } catch (e) {}
};
const held = (a) =>
  keys[SET.bind[a]] || keys[ALT[a]] || touch[a] || mouseAct[a];
const keyName = (c) =>
  c.replace("Key", "").replace("Arrow", "").replace("Digit", "");
function layout() {
  const B = {
      left: [80, 380, 50],
      right: [205, 380, 50],
      power: [495, 395, 38],
      cycle: [470, 330, 24],
      attack: [600, 392, 44],
      jump: [715, 372, 56],
      heal: [300, 408, 26],
      manap: [355, 408, 26],
      interact: [400, 335, 34],
    },
    o = {};
  for (const k in B) {
    const [x, y, r] = B[k];
    o[k] = { x: SET.flip ? W - x : x, y, r: r * SET.btn };
  }
  return o;
}
let btns = layout();
const visible = (k) =>
  k === "power" || k === "cycle"
    ? !!save.pw
    : k === "heal"
      ? save.hp > 0
      : k === "manap"
        ? save.mp > 0
        : k === "interact"
          ? !!nearI()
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
let mana = 40,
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
  pageThen = then;
  state = "pages";
}
function nearI() {
  if (state !== "play") return null;
  if (cave && !cave.used && overlap(player, cave)) return "cave";
  if (npc && Math.abs(player.x - npc.x) < 48 && Math.abs(player.y - npc.y) < 40)
    return "npc";
  return null;
}
function interact() {
  const n = nearI();
  if (n === "cave") {
    caveT = 70;
    cave.used = true;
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
    for (const [cx, lab] of [
      [cave.x, "Cave"],
      [cave.tx, "Exit"],
    ]) {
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
const SHOPTABS = ["Upgrades (shards)", "Supplies (coins)"],
  SROWS = [
    ["sword", "armor", "pet", "magic"],
    ["repair", "hpot", "mpot"],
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
    ctx.fillRect(230 + i * 180, 66, 170, 28);
    ctx.fillStyle = sel ? "#1a1405" : "#fff";
    ctx.font = "bold 15px Georgia";
    ctx.textAlign = "center";
    ctx.fillText(t, 315 + i * 180, 85);
  });
  const info = {
    sword: [
      MAT[save.sword] + " Sword",
      "Damage " +
        dmgAt(save.sword) +
        (save.sword < 9
          ? " → " + MAT[save.sword + 1] + " " + dmgAt(save.sword + 1)
          : ""),
    ],
    armor: [
      MAT[save.armor] + " Armor",
      "Hearts " +
        (3 + save.armor) +
        (save.armor < 9
          ? " → " + (4 + save.armor) + " (" + MAT[save.armor + 1] + ")"
          : "") +
        "   Durability " +
        save.dur +
        "/10",
    ],
    pet: [
      "Dragon: " + PETN[save.pet],
      save.pet < 4
        ? "Evolve into " +
          PETN[save.pet + 1] +
          " (" +
          ["", "", "1 fireball / 7s", "2 fireballs / 6s", "3 fireballs / 4s"][
            save.pet + 1
          ] +
          ")"
        : "Fully evolved: 3 fireballs every 4 seconds",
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
  };
  SROWS[shopTab].forEach((k, i) => {
    const r = shopRect(i),
      coin = k === "repair" || k === "hpot" || k === "mpot";
    const max =
      k === "repair"
        ? save.dur >= 10
        : k === "hpot"
          ? save.hp >= 9
          : k === "mpot"
            ? save.mp >= 9
            : LV(k) >= MAXL[k];
    const cost = max
        ? 0
        : k === "repair"
          ? repairCost()
          : k === "hpot"
            ? 15
            : k === "mpot"
              ? 12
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
      sword: [save.sword, 9, "#ffd23f"],
      armor: [save.armor, 9, "#7fe0ff"],
      magic: [save.mg, 9, "#4aa8ff"],
      pet: [save.pet - 1, 3, "#ff7a2a"],
      repair: [save.dur, 10, "#5be37d"],
      hpot: [save.hp, 9, "#ff6b8a"],
      mpot: [save.mp, 9, "#6ab4ff"],
    }[k];
    lvBar(r.x + 14, r.y + 46, 220, b[0], b[1], b[2]);
    ctx.textAlign = "right";
    ctx.font = "bold 19px Georgia";
    ctx.fillStyle = max ? "#ffd23f" : can ? "#5be37d" : "#ff8a8a";
    ctx.fillText(
      max
        ? k === "repair"
          ? "Perfect"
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
    "Tab switches pages. Press 1-4 or click a row to buy.",
    W / 2,
    364,
  );
  ctx.fillStyle = "#ffd23f";
  ctx.fillRect(300, 372, 200, 42);
  ctx.fillStyle = "#1a1405";
  ctx.font = "bold 20px Georgia";
  ctx.fillText("Continue (Enter)", 400, 399);
}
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
function usePower() {
  if (pcd > 0 || !((save.pw >> pi) & 1) || player.hang) return;
  if (mana < POW[pi].mp) {
    beep(150, 0.15);
    return;
  }
  const p = POW[pi],
    cx = player.x + 11,
    cy = player.y + 14,
    f = player.face,
    d = Math.round(swordDmg() * 2.2);
  pcd = p.cd;
  mana -= p.mp;
  voice("power");
  beep(180 + pi * 60, 0.35, "sawtooth", 0.07, 700);
  const add = (vx, vy, w, h, life) =>
    pws.push({ x: cx, y: cy, vx, vy, w, h, life, d, p, hit: new Set() });
  if (pi === 0) add(f * 8, 0, 22, 22, 80);
  else if (pi === 1) {
    add(f * 5, 0, 34, 44, 50);
    hearts = Math.min(maxH, hearts + 1);
  } else if (pi === 2) {
    add(f * 5, 0, 30, 30, 60);
    player.inv = Math.max(player.inv, 120);
  } else if (pi === 3) {
    for (let k = -1; k <= 1; k++) add(f * 10, k * 2, 18, 10, 45);
  } else if (pi === 4) add(f * 7, 0, 26, 26, 70);
  else {
    for (const e of enemies)
      if (e.alive && Math.abs(e.x - player.x) < 420) {
        hitEnemy(e, Math.round(d * 1.5));
        bolts.push({ x: e.x + e.w / 2, y: e.y, l: 12 });
      }
    if (boss && !boss.dead && Math.abs(boss.x - player.x) < 420) {
      hitBoss(Math.round(d * 1.5));
      bolts.push({ x: boss.x + boss.w / 2, y: boss.y, l: 12 });
    }
    flash = 8;
  }
}
function powerUpdate() {
  if (pcd > 0) pcd--;
  if (flash > 0) flash--;
  mana = Math.min(maxMana(), mana + 0.004);
  for (const q of pws) {
    q.x += q.vx;
    q.y += q.vy;
    q.life--;
    const hb = { x: q.x - q.w / 2, y: q.y - q.h / 2, w: q.w, h: q.h };
    for (const e of enemies)
      if (e.alive && !q.hit.has(e) && overlap(hb, e)) {
        q.hit.add(e);
        hitEnemy(e, Math.round(q.d * (q.p.st === e.el ? 2 : 1)));
        if (q.p === POW[4]) e.freeze = 180;
      }
    if (boss && !boss.dead && !q.hit.has(boss) && overlap(hb, boss)) {
      q.hit.add(boss);
      hitBoss(q.d);
    }
    if (solid(Math.floor(q.x / T), Math.floor(q.y / T))) q.life = 0;
    if (Math.random() < 0.6)
      particles.push({ x: q.x, y: q.y, vx: 0, vy: 0, life: 14, color: q.p.c });
  }
  pws = pws.filter((q) => q.life > 0);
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
  if (state === "play" && (e.code === "Escape" || e.code === "KeyP")) {
    openSettings();
    return true;
  }
  return false;
}
const TABS = ["Audio", "Controls", "Map"],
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
  for (let i = 0; i < 3; i++)
    if (inRect(p, { x: 100 + i * 200, y: 14, w: 180, h: 36 })) {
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
      if (inRect(p, { x: 60, y: 76 + i * 32, w: 350, h: 28 })) rebind = a;
    });
    if (Math.abs(p.y - 130) < 24 && p.x >= 460 && p.x <= 720) {
      drag = { k: "btn", x0: 480, w: 220 };
      setSlider(p);
    }
    if (inRect(p, { x: 480, y: 162, w: 220, h: 36 })) {
      SET.flip = !SET.flip;
      btns = layout();
      saveSet();
    }
    if (inRect(p, { x: 480, y: 210, w: 220, h: 36 })) {
      SET.bind = { ...DEFB };
      SET.mouse = { ...DEFM };
      SET.btn = 1;
      SET.flip = false;
      btns = layout();
      saveSet();
    }
    MROWS.forEach(([k], i) => {
      if (inRect(p, { x: 480, y: 272 + i * 30, w: 250, h: 26 })) {
        const o = MOPT[k];
        SET.mouse[k] = o[(o.indexOf(SET.mouse[k]) + 1) % o.length];
        saveSet();
      }
    });
  } else {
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
    const x = 100 + i * 200,
      sel = i === stab;
    ctx.fillStyle = sel ? "#ffd23f" : "#2a2563";
    ctx.fillRect(x, 14, 180, 36);
    ctx.fillStyle = sel ? "#1a1405" : "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 18px Georgia";
    ctx.fillText(t, x + 90, 38);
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
      const y = 76 + i * 32,
        w = rebind === a;
      ctx.fillStyle = w ? "#ffd23f" : "#2a2563";
      ctx.fillRect(60, y, 350, 28);
      ctx.fillStyle = w ? "#1a1405" : "#fff";
      ctx.font = "16px Georgia";
      ctx.textAlign = "left";
      ctx.fillText(l, 72, y + 20);
      ctx.textAlign = "right";
      ctx.fillText(
        w
          ? "Press a key..."
          : keyName(SET.bind[a]) + (ALT[a] ? " / " + keyName(ALT[a]) : ""),
        400,
        y + 20,
      );
    });
    ctx.textAlign = "left";
    ctx.fillStyle = "#fff";
    ctx.font = "16px Georgia";
    ctx.fillText("Button size", 480, 108);
    slider(480, 130, 220, (SET.btn - 0.7) / 0.6, "", false);
    ctx.fillStyle = SET.flip ? "#2f7d4a" : "#2a2563";
    ctx.fillRect(480, 162, 220, 36);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText("Left-handed layout: " + (SET.flip ? "On" : "Off"), 590, 185);
    ctx.fillStyle = "#2a2563";
    ctx.fillRect(480, 210, 220, 36);
    ctx.fillStyle = "#fff";
    ctx.fillText("Reset controls", 590, 233);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffd23f";
    ctx.font = "bold 17px Georgia";
    ctx.fillText("Mouse (click a row to change)", 480, 266);
    MROWS.forEach(([k, l], i) => {
      const y = 272 + i * 30;
      ctx.fillStyle = "#2a2563";
      ctx.fillRect(480, y, 250, 26);
      ctx.fillStyle = "#fff";
      ctx.font = "15px Georgia";
      ctx.textAlign = "left";
      ctx.fillText(l, 490, y + 18);
      ctx.textAlign = "right";
      ctx.fillText(MNAME[SET.mouse[k]], 720, y + 18);
    });
    ctx.fillStyle = "#c9c5ff";
    ctx.font = "14px Georgia";
    [
      "PC: arrow keys, J (attack) and Down (interact) always work too. Click a row, then press a key.",
      "Mouse: choose what left click, right click and the wheel do. Phone: resize the buttons or go left-handed.",
      "On phone, the star uses power, the small arrow switches it, and potion buttons show when you own potions.",
    ].forEach((l, i) => ctx.fillText(l, W / 2, 388 + i * 18));
  } else {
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
  }
}
const active = new Map();
function canvasPos(e) {
  const b = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - b.left) * W) / b.width,
    y: ((e.clientY - b.top) * H) / b.height,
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
  if (e.pointerType === "touch") touchMode = true;
  const p = canvasPos(e);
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
      if (inRect(p, { x: 230 + i * 180, y: 66, w: 170, h: 28 })) shopTab = i;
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
  if (Math.hypot(p.x - 400, p.y - 24) < 26) {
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
  hearts -= n;
  if (save.dur > 0) save.dur--;
  sfx.hit();
  voice("hurt");
  burst(player.x + 11, player.y + 15, "#ff5a5a", 14);
  player.inv = 70 + eff() * 10;
  player.vy = -8;
  player.hang = null;
  if (hearts <= 0) {
    state = "over";
    if (score > save.best) save.best = score;
    persist();
    sfx.over();
  }
}
function hitEnemy(e, d) {
  e.hp -= d;
  e.flash = 6;
  burst(e.x + e.w / 2, e.y + 12, "#fff", 4);
  if (e.hp <= 0) {
    e.alive = false;
    e.squash = 0;
    score += 50;
    save.shards += 1;
    save.gold += 1;
    mana = Math.min(maxMana(), mana + 1);
    sfx.stomp();
    burst(e.x + e.w / 2, e.y + 12, ELEM[e.el][1], 12);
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
  player.atk = 12;
  player.atkCd = 22;
  sfx.swing();
  voice("atk");
}
function swing() {
  // cross slash: hits forward AND up
  const reach = 36 + save.sword * 3,
    d = swordDmg();
  const f = {
    x: player.face > 0 ? player.x + player.w : player.x - reach,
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
  for (const e of enemies)
    if (e.alive && (overlap(f, e) || overlap(u, e))) {
      hitEnemy(e, d);
      hit = true;
    }
  if (boss && !boss.dead && (overlap(f, boss) || overlap(u, boss))) {
    hitBoss(d);
    hit = true;
  }
  if (hit) sfx.stomp();
}
function boom(x, y, d) {
  burst(x, y, "#ff9a2a", 14);
  for (const e of enemies)
    if (e.alive && Math.hypot(e.x + e.w / 2 - x, e.y + e.h / 2 - y) < 60)
      hitEnemy(e, d);
  if (
    boss &&
    !boss.dead &&
    Math.hypot(boss.x + boss.w / 2 - x, boss.y + boss.h / 2 - y) <
      60 + boss.w / 2
  )
    hitBoss(d);
}

// ---------- UPDATE ----------
function move(L, R, J) {
  if (L) {
    player.vx = -SPEED;
    player.face = -1;
  } else if (R) {
    player.vx = SPEED;
    player.face = 1;
  } else player.vx = 0;
  if (J && !prevJ) buffer = 8;
  if (buffer > 0) buffer--;
  if (player.ground) coyote = 10;
  else if (coyote > 0) coyote--;
  if (buffer > 0 && coyote > 0) {
    player.vy = JUMP;
    buffer = 0;
    coyote = 0;
    sfx.jump();
  }
  if (!J && player.vy < -4) player.vy = -4;
  player.vy = Math.min(player.vy + GRAVITY, 14);
  const was = player.ground;
  moveEnt(player);
  if (player.ground && !was) burst(player.x + 11, player.y + 30, "#ddd", 4);
  if (player.ground && player.vx) {
    player.anim += 0.35;
    if (tick % 9 === 0) burst(player.x + 11, player.y + 30, "#ccc", 1);
  }
  if (
    player.ground &&
    solid(
      Math.floor((player.x + 11) / T),
      Math.floor((player.y + player.h + 2) / T),
    )
  )
    lastSafe = { x: player.x, y: player.y };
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
    }
  }
  if (player.inv > 0) player.inv--;
  if (player.y > ROWS * T + 60) {
    hearts--;
    sfx.hit();
    if (hearts <= 0) {
      state = "over";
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
  if (J && !prevJ) {
    player.x = h.c * T + (h.dir > 0 ? 2 : T - player.w - 2);
    player.y = h.r * T - player.h;
    player.hang = null;
    player.hcool = 15;
    sfx.jump();
  } else if (keys["ArrowDown"] || keys["KeyS"] || h.t <= 0) {
    player.hang = null;
    player.hcool = 25;
  }
}
function petUpdate() {
  const s = save.pet,
    P = pet,
    dx = player.x - player.face * 30 - P.x;
  P.w = [0, 20, 26, 28, 34][s];
  P.h = [0, 16, 22, 22, 28][s];
  if (s >= 3) {
    P.x += dx * 0.08;
    P.y += (player.y - 24 + Math.sin(tick * 0.08) * 6 - P.y) * 0.08;
  } // stages 3 and 4 fly
  else {
    // stages 1 and 2 walk and jump when you jump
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
        fd = Math.round((4 + s * 3) * (1 + levelIndex / 12));
      for (let n = 0; n < cfg.n; n++) {
        const aa = a + (n - (cfg.n - 1) / 2) * 0.2;
        shots.push({
          x: cx,
          y: cy,
          vx: Math.cos(aa) * 7,
          vy: Math.sin(aa) * 7,
          life: 90,
          d: fd,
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
        color: "#ffb030",
      });
    const hb = { x: sh.x - 6, y: sh.y - 6, w: 12, h: 12 };
    let hit = solid(Math.floor(sh.x / T), Math.floor(sh.y / T));
    for (const e of enemies) if (e.alive && overlap(hb, e)) hit = true;
    if (boss && !boss.dead && overlap(hb, boss)) hit = true;
    if (hit) {
      boom(sh.x, sh.y, sh.d);
      sh.life = 0;
    }
  }
  shots = shots.filter((q) => q.life > 0);
}
function update() {
  tick++;
  if (toastT > 0) toastT--;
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
      player.x = cave.tx;
      player.y = 12 * T - player.h - 2;
      player.vx = player.vy = 0;
      hearts = Math.min(maxH, hearts + 2);
      mana = Math.min(maxMana(), mana + Math.round(maxMana() * 0.5));
      player.inv = 60;
      camX = Math.max(0, Math.min(lvl.w * T - W, player.x - W * 0.4));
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
      In = held("interact");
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
  if (player.hang) doHang(J);
  else move(L, R, J);
  prevJ = J;
  if (state !== "play") return;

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
    if (e.wolf && e.cool <= 0 && !fz) {
      const dx = player.x - e.x;
      if (Math.abs(dx) < 240 && Math.abs(player.y - e.y) < 80)
        e.vx = Math.sign(dx) * e.sp * 1.8;
      else if (Math.abs(e.vx) > e.sp) e.vx = Math.sign(e.vx) * e.sp;
    }
    e.vy = Math.min(e.vy + GRAVITY, 14);
    const sx = e.vx;
    if (fz) e.vx = 0;
    moveEnt(e);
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
    if (e.y > ROWS * T + 100) e.alive = false;
    if (e.alive && overlap(player, e)) {
      if (player.vy > 0 && player.y + player.h - player.vy <= e.y + 10) {
        hitEnemy(e, Math.max(1, Math.round(swordDmg() * 0.6)));
        player.vy = -9;
        player.inv = Math.max(player.inv, 10);
      } else if (!fz) hurt(e.dm);
    }
  }
  enemies = enemies.filter((e) => e.alive || e.squash < 20);
  if (state !== "play") return;

  if (boss && !boss.dead) {
    const b = boss,
      rage = b.hp < b.max / 2,
      dir = player.x > b.x ? 1 : -1;
    if (b.flash > 0) b.flash--;
    b.vy = Math.min(b.vy + GRAVITY, 14);
    b.t--;
    if (b.ground) {
      b.vx = dir * b.sp * (rage ? 1.5 : 1);
      if (b.t <= 0) {
        b.vy = -13;
        b.vx = dir * (3 + Math.min(b.k, 10) * 0.2 + (rage ? 1.5 : 0));
        b.t = rage ? 70 : 110;
      }
    }
    moveEnt(b);
    if (b.hitX) b.vx = 0;
    if (overlap(player, b)) hurt(b.dm);
  }
  if (state !== "play") return;
  petUpdate();
  powerUpdate();
  const pr = 24 + save.pet * 6;
  for (const c of coins)
    if (!c.got && Math.hypot(player.x + 11 - c.x, player.y + 15 - c.y) < pr) {
      c.got = true;
      score += 10;
      save.gold += 2;
      sfx.coin();
      burst(c.x, c.y, "#ffd23f", 5);
    }
  for (const sp of spikes) if (overlap(player, sp)) hurt(1);
  if (state !== "play") return;
  if (goal.active && overlap(player, goal)) {
    state = "clear";
    score += 100;
    sfx.win();
    save.max = Math.max(save.max, levelIndex + 1);
    save.level = levelIndex >= NLEV - 1 ? 0 : Math.min(NLEV - 1, save.max);
    if (score > save.best) save.best = score;
    const n = levelIndex + 1;
    let bt = -1;
    if (n % 4 === 0 && n <= 20) bt = n / 4 - 1;
    else if (n === 145) bt = 5;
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
function drawPlayer() {
  if (player.inv > 0 && Math.floor(player.inv / 5) % 2 === 0) return;
  const hang = player.hang,
    run = player.ground && player.vx !== 0,
    bob = run ? Math.abs(Math.sin(player.anim)) * 2 : 0,
    sw = run ? Math.sin(player.anim) * 7 : 0;
  ctx.save();
  ctx.translate(player.x - camX + 11, player.y - bob);
  ctx.scale(player.face, 1);
  ctx.fillStyle = "#d33a3a";
  const fl =
    Math.sin(tick * 0.3) * 2 +
    Math.abs(player.vx) * 1.5 +
    (player.vy > 2 ? 5 : 0);
  ctx.beginPath();
  ctx.moveTo(-6, 12);
  ctx.lineTo(-14 - fl, 26);
  ctx.lineTo(-6, 26);
  ctx.fill();
  ctx.fillStyle = "#2b2f6b";
  if (player.ground || hang) {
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
  if (hang) ctx.fillRect(5, -4, 4, 18);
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
    bc = MC[save.sword];
  if (player.atk > 0) {
    const p = 1 - player.atk / 12,
      reach = 36 + save.sword * 3;
    ctx.save();
    ctx.translate(8, 16);
    ctx.rotate(-1.5 + p * 2.4);
    ctx.fillStyle = bc;
    ctx.fillRect(-1, -len - 6, 3, len + 6);
    ctx.fillStyle = "#8a6a2b";
    ctx.fillRect(-4, -2, 9, 3);
    ctx.restore();
    // cross slash
    const cx = 14 + reach * 0.45,
      cy = 2,
      hl = reach * 0.6 * Math.min(1, p * 3);
    ctx.strokeStyle = "rgba(255,255,255," + (1 - p) + ")";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - hl, cy - hl);
    ctx.lineTo(cx + hl, cy + hl);
    ctx.moveTo(cx - hl, cy + hl);
    ctx.lineTo(cx + hl, cy - hl);
    ctx.stroke();
    ctx.lineCap = "butt";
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
function drawPet() {
  const s = save.pet,
    P = pet,
    r = P.w / 2,
    hh = P.h / 2,
    LC = ["", "", "#ff3a3a", "#4aa8ff", "#ffffff"][s],
    fl = Math.sin(tick * 0.3),
    base = s === 1 ? "#4a8f5a" : "#3b3556";
  ctx.save();
  ctx.translate(P.x - camX + r, P.y + hh);
  ctx.scale(player.face > 0 ? 1 : -1, 1);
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
    ctx.fillStyle = "rgba(255,150,30,.8)";
    ctx.beginPath();
    ctx.arc(r * 1.45, -hh * 0.5, 3 + fl, 0, 6.28);
    ctx.fill();
  }
  ctx.restore();
}
function drawEnemy(e) {
  const x = e.x - camX,
    sq = e.alive ? 1 : 0.25,
    hh = e.h * sq,
    bottom = e.y + e.h,
    col = ELEM[e.el][1];
  ctx.fillStyle = e.flash > 0 ? "#fff" : e.freeze > 0 ? "#bfeaff" : col;
  if (!e.wolf) {
    ctx.beginPath();
    ctx.ellipse(x + 13, bottom - hh / 2, 14 + (1 - sq) * 6, hh / 2, 0, 0, 6.28);
    ctx.fill();
    if (!e.alive) return;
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
      ctx.restore();
      return;
    }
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
    ctx.restore();
  }
  if (e.hp < e.max) {
    ctx.fillStyle = "#400";
    ctx.fillRect(x, e.y - 8, e.w, 4);
    ctx.fillStyle = "#f44";
    ctx.fillRect(x, e.y - 8, (e.w * e.hp) / e.max, 4);
  }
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
  }
}
function draw() {
  if (state === "settings") {
    drawSettings();
    return;
  }
  if (state === "pages") {
    drawTitle();
    overlayText(
      pagesTitle,
      [
        ...wrap(pagesArr[pageI], 50),
        "",
        "(" + (pageI + 1) + "/" + pagesArr.length + ")  Press Enter or tap",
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
  drawBoss();
  drawPet();
  drawPlayer();
  for (const q of shots) {
    ctx.fillStyle = "#ff7a1a";
    ctx.beginPath();
    ctx.arc(q.x - camX, q.y, 7, 0, 6.28);
    ctx.fill();
    ctx.fillStyle = "#ffe27a";
    ctx.beginPath();
    ctx.arc(q.x - camX, q.y, 3.5, 0, 6.28);
    ctx.fill();
  }
  for (const q of pws) {
    ctx.fillStyle = q.p.c;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(q.x - camX, q.y, q.w / 2, q.h / 2, 0, 0, 6.28);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.ellipse(q.x - camX, q.y, q.w / 4, q.h / 4, 0, 0, 6.28);
    ctx.fill();
  }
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
  for (let i = 0; i < maxH; i++) heart(24 + i * 26, 12, i < hearts);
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
  ctx.fillText("Lv " + charLevel(), 440, 30);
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
  }
  ctx.strokeStyle = "rgba(255,255,255,.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(400, 24, 8, 0, 6.28);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(400 + Math.cos(a) * 10, 24 + Math.sin(a) * 10);
    ctx.lineTo(400 + Math.cos(a) * 14, 24 + Math.sin(a) * 14);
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
    ctx.fillRect(250, 86, 300, 14);
    ctx.fillStyle = "#e33";
    ctx.fillRect(250, 86, (300 * Math.max(0, boss.hp)) / boss.max, 14);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.strokeRect(250, 86, 300, 14);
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
          (n === "cave" ? "Enter cave and rest" : "Talk"),
        player.x - camX + 11,
        player.y - 22,
      );
    }
  }
  if (dlg && dlg.t > 0 && state === "play") {
    dlg.t--;
    ctx.fillStyle = "rgba(10,10,40,.88)";
    ctx.fillRect(100, 300, 600, 86);
    ctx.strokeStyle = "#ffd23f";
    ctx.lineWidth = 2;
    ctx.strokeRect(100, 300, 600, 86);
    ctx.fillStyle = "#ffd23f";
    ctx.textAlign = "left";
    ctx.font = "bold 15px Georgia";
    ctx.fillText(dlg.who, 116, 322);
    ctx.fillStyle = "#fff";
    ctx.font = "16px Georgia";
    wrap(dlg.text, 62).forEach((l, i) => ctx.fillText(l, 116, 346 + i * 20));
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
  if (touchMode && state === "play") drawBtns();
  if (state === "story") {
    const s = REG[rg];
    overlayText(
      s[0],
      [
        ...wrap(s[2], 52),
        "",
        "Stage " +
          (levelIndex + 1) +
          " of " +
          NLEV +
          ": " +
          stageName(levelIndex),
        "Press Enter or tap to begin",
      ],
      46,
    );
  }
  if (state === "clear")
    overlayText(
      clearMsg ? clearTitle : "Stage cleared!",
      clearMsg
        ? [...wrap(clearMsg, 52), "", "Press Enter or tap to continue"]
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
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}
gameLoop();

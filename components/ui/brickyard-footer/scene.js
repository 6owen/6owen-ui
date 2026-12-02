import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';


/** Adapted from https://brickyard-footer.vercel.app/main.js. See SOURCES.md. */
export function createBrickyardScene(footer, { paused: initialPaused = false, onState = () => {}, onError = () => {} } = {}) {
  let disposed = false;
  const disposers = [];
  const released = new Set();
  const release = resource => {
    if (!resource || released.has(resource)) return;
    released.add(resource);
    resource.dispose?.();
  };
  const track = resource => {
    disposers.push(() => {
      release(resource);
      resource.forceContextLoss?.();
    });
    return resource;
  };
  const listen = (target, type, handler) => {
    target.addEventListener(type, handler);
    disposers.push(() => target.removeEventListener(type, handler));
  };
  function disposeScene(scene) {
    scene.traverse(node => {
      release(node.geometry);
      for (const material of [node.material].flat()) if (material) release(material);
      release(node.shadow?.map);
    });
    scene.clear();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const cleanup of disposers.reverse()) cleanup();
    disposers.length = 0;
  }
  const setState = state => {
    if (!disposed) { footer.dataset.brickyardState = state; onState(state); }
  };
  try {
/* ════════════════════════════ config ════════════════════════════ */

const H = 1.2;                 // brick height (1 unit = 1 stud pitch)
const GRAVITY = -34;
const CAM_POS = new THREE.Vector3(0, 74, 60);
const HFOV = 33;               // horizontal field of view, degrees
const BUILD_AT = [0.5, 0.64]; // screen-space anchor of the build site
const TOTAL_BRICKS = 80;

const COLORS = {
  R: 0xd52b1e, // red
  Y: 0xf7c21b, // yellow
  B: 0x1d4caa, // brand blue
  L: 0x62b5ec, // light blue
  G: 0x1c9a52, // green
  M: 0xa7cf2c, // lime
  O: 0xf5821f, // orange
  W: 0xf4f2ec, // white
  K: 0x2a2b30, // near black
};
const FILLER_COLORS = 'LLGGGMMOOOBRYW'.split('');
const FILLER_SIZES = [[2, 4], [2, 4], [2, 2], [2, 2], [1, 2], [1, 2], [2, 3], [1, 4], [1, 1], [1, 3]];

const CREW = [
  ['Maya', '#ff5b3a'],
  ['Leo', '#2f6bff'],
  ['Ines', '#10b26c'],
  ['Kai', '#8b5cf6'],
  ['Noor', '#f59e0b'],
  ['Theo', '#ec4899'],
  ['Ava', '#0ea5e9'],
  ['Sam', '#ef4444'],
];

/* ════════════════════════════ designs ════════════════════════════ */
// Each design is a stack of layers (bottom → top). Rows go back → front.
// Characters are palette keys, '.' is empty. Layers get tiled into real bricks.

const paint = (rows, cells, c) => {
  const g = rows.map((r) => [...r]);
  for (const [x, z] of cells) g[z][x] = c;
  return g.map((r) => r.join(''));
};

const HEART0 = [
  '.RRR.RRR.',
  'RRRRRRRRR',
  'RRRRRRRRR',
  'RRRRRRRRR',
  '.RRRRRRR.',
  '..RRRRR..',
  '...RRR...',
  '....R....',
];

// Flat mosaics read best from the camera, so every design is (almost) one layer.
const DESIGNS = [
  {
    name: 'a smiley',
    layers: [
      [
        '...YYY...',
        '.YYYYYYY.',
        '.YYYYYYY.',
        'YYYYYYYYY',
        'YYYYYYYYY',
        'YYYYYYYYY',
        '.YYYYYYY.',
        '.YYYYYYY.',
        '...YYY...',
      ],
      [
        '.........',
        '.........',
        '...K.K...',
        '...K.K...',
        '.........',
        '..K...K..',
        '...KKK...',
        '.........',
        '.........',
      ],
    ],
  },
  {
    name: 'a heart',
    layers: [paint(HEART0, [[1, 1], [2, 1], [1, 2]], 'W')],
  },
  {
    name: 'a flower',
    layers: [
      [
        '..RR.RR..',
        '.RRRRRRR.',
        '.RRYYYRR.',
        'RRRYYYRRR',
        '.RRYYYRR.',
        '.RRRRRRR.',
        '..RR.RR..',
        '....G....',
        '.MM.G....',
        '..MMG.MM.',
        '....GMM..',
        '....G....',
      ],
    ],
  },
];

const SIZES = [[2, 4], [4, 2], [2, 3], [3, 2], [2, 2], [1, 4], [4, 1], [1, 3], [3, 1], [1, 2], [2, 1], [1, 1]];

function tileDesign(design) {
  const rects = [];
  const D = design.layers[0].length;
  const W = design.layers[0][0].length;
  design.layers.forEach((rows, layer) => {
    const used = rows.map((r) => [...r].map(() => false));
    const mirror = layer % 2 === 1; // alternate scan direction → staggered seams
    for (let z = 0; z < D; z++) {
      for (let xi = 0; xi < W; xi++) {
        const x = mirror ? W - 1 - xi : xi;
        const c = rows[z][x];
        if (c === '.' || used[z][x]) continue;
        for (const [w, d] of SIZES) {
          const x0 = mirror ? x - w + 1 : x;
          if (x0 < 0 || x0 + w > W || z + d > D) continue;
          let ok = true;
          for (let zz = z; zz < z + d && ok; zz++)
            for (let xx = x0; xx < x0 + w && ok; xx++)
              if (rows[zz][xx] !== c || used[zz][xx]) ok = false;
          if (!ok) continue;
          for (let zz = z; zz < z + d; zz++) for (let xx = x0; xx < x0 + w; xx++) used[zz][xx] = true;
          rects.push({ x: x0, z, w, d, layer, color: c, dim: `${Math.min(w, d)}x${Math.max(w, d)}` });
          break;
        }
      }
    }
  });
  design.W = W;
  design.D = D;
  design.rects = rects;
}
DESIGNS.forEach(tileDesign);

/* ════════════════════════════ utils ════════════════════════════ */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = (a, b) => a + Math.random() * (b - a);
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInQuad = (t) => t * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const angDiff = (a, b) => {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
};
function bezier(out, p0, p1, p2, p3, t) {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return out.set(
    p0.x * a + p1.x * b + p2.x * c + p3.x * d,
    p0.y * a + p1.y * b + p2.y * c + p3.y * d,
    p0.z * a + p1.z * b + p2.z * c + p3.z * d
  );
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let simTime = 0;
const timers = [];
const later = (s, fn) => timers.push({ t: simTime + s, fn });
function runTimers() {
  for (let i = timers.length - 1; i >= 0; i--) {
    if (timers[i].t <= simTime) {
      const { fn } = timers[i];
      timers.splice(i, 1);
      fn();
    }
  }
}

/* ════════════════════════════ dom ════════════════════════════ */

const canvas = footer.querySelector('[data-brickyard-scene]');
const cursorLayer = footer.querySelector('[data-brickyard-cursors]');
const dieBtn = footer.querySelector('[data-brickyard-die]');
const dieCanvas = footer.querySelector('[data-brickyard-die-canvas]');
const document = footer.ownerDocument;
const window = document.defaultView;
let SW = footer.clientWidth;
let SH = footer.clientHeight;

/* ════════════════════════════ three ════════════════════════════ */

const renderer = track(new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }));
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
disposers.push(() => disposeScene(scene));
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
const environment = track(pmrem.fromScene(room, 0.04));
scene.environment = environment.texture;
room.dispose();
pmrem.dispose();
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(30, 1, 10, 400);
camera.position.copy(CAM_POS);
camera.lookAt(0, 0, 0);
camera.updateMatrixWorld();

scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e3d6, 0.85));
const sun = new THREE.DirectionalLight(0xffffff, 2.1);
sun.position.set(-26, 60, 22);
sun.target.position.set(0, 0, -3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 34, bottom: -34, near: 10, far: 160 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.025;
scene.add(sun, sun.target);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(400, 400),
  new THREE.ShadowMaterial({ color: 0x3b3122, opacity: 0.17 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

// ── brick geometry (rounded body + bevelled studs), cached per size
const studGeo = new THREE.LatheGeometry(
  [
    new THREE.Vector2(0, -0.02),
    new THREE.Vector2(0.3, -0.02),
    new THREE.Vector2(0.3, 0.15),
    new THREE.Vector2(0.292, 0.185),
    new THREE.Vector2(0.27, 0.2),
    new THREE.Vector2(0, 0.2),
  ],
  28
);
const geoCache = new Map();
disposers.push(() => { release(studGeo); geoCache.forEach(release); geoCache.clear(); });
function brickGeometry(a, b) {
  const key = `${a}x${b}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const parts = [new RoundedBoxGeometry(a - 0.03, H, b - 0.03, 4, 0.075)];
  for (let i = 0; i < a; i++) {
    for (let j = 0; j < b; j++) {
      const s = studGeo.clone();
      s.translate(-a / 2 + 0.5 + i, H / 2, -b / 2 + 0.5 + j);
      parts.push(s);
    }
  }
  const unindexed = parts.map((p) => (p.index ? p.toNonIndexed() : p));
  const g = mergeGeometries(unindexed);
  new Set([...parts, ...unindexed]).forEach((part) => part.dispose());
  g.computeBoundingSphere();
  geoCache.set(key, g);
  return g;
}

const MATS = {};
for (const [k, hex] of Object.entries(COLORS)) {
  MATS[k] = new THREE.MeshPhysicalMaterial({
    color: hex,
    roughness: k === 'K' ? 0.42 : 0.36,
    metalness: 0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
  });
}

/* ════════════════════════════ physics ════════════════════════════ */

const world = new CANNON.World({ gravity: new CANNON.Vec3(0, GRAVITY, 0) });
world.broadphase = new CANNON.SAPBroadphase(world);
world.allowSleep = true;
world.solver.iterations = 14;
world.defaultContactMaterial.friction = 0.42;
world.defaultContactMaterial.restitution = 0.12;

const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
world.addBody(ground);

const jointBody = new CANNON.Body({ mass: 0 });
jointBody.collisionFilterGroup = 0;
jointBody.collisionFilterMask = 0;
world.addBody(jointBody);

// Invisible walls that follow the camera frustum so bricks always stay on screen.
let walls = [];
const raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
function screenToFloor(sx, sy, y = 0) {
  _ndc.set(sx * 2 - 1, -(sy * 2 - 1));
  raycaster.setFromCamera(_ndc, camera);
  const o = raycaster.ray.origin, d = raycaster.ray.direction;
  return o.clone().addScaledVector(d, (y - o.y) / d.y);
}
const _p = new THREE.Vector3();
function project(v) {
  _p.copy(v).project(camera);
  return { x: (_p.x + 1) * 0.5 * SW, y: (1 - _p.y) * 0.5 * SH, nx: _p.x, ny: _p.y };
}
function updateWalls() {
  walls.forEach((w) => world.removeBody(w));
  walls = [];
  const C = camera.position;
  const mid = screenToFloor(0.5, 0.5);
  const edges = [
    [[0, 0], [0, 1]],
    [[1, 0], [1, 1]],
    [[0, 1], [1, 1]],
    [[0, 0], [1, 0]],
  ];
  for (const [a, b] of edges) {
    const p1 = screenToFloor(a[0], a[1]).sub(C);
    const p2 = screenToFloor(b[0], b[1]).sub(C);
    const n = new THREE.Vector3().crossVectors(p1, p2).normalize();
    if (n.dot(mid.clone().sub(C)) < 0) n.negate();
    const body = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
    const pos = C.clone().addScaledVector(n, 0.45);
    body.position.set(pos.x, pos.y, pos.z);
    body.quaternion.setFromVectors(new CANNON.Vec3(0, 0, 1), new CANNON.Vec3(n.x, n.y, n.z));
    world.addBody(body);
    walls.push(body);
  }
  // low invisible fence just under the text block so bricks never roll behind the copy
  const fl = screenToFloor(0, 0.38), fr = screenToFloor(1, 0.38);
  const fence = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3((fr.x - fl.x) / 2, 1.1, 0.6)) });
  fence.position.set((fl.x + fr.x) / 2, 1.1, fl.z - 0.6);
  world.addBody(fence);
  walls.push(fence);
}

/* ════════════════════════════ bricks ════════════════════════════ */

class Brick {
  constructor(a, b, color) {
    this.a = a;
    this.b = b;
    this.color = color;
    this.dim = `${a}x${b}`;
    this.square = a === b;
    this.mesh = new THREE.Mesh(brickGeometry(a, b), MATS[color]);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.visible = false;
    this.mesh.userData.brick = this;
    scene.add(this.mesh);
    this.mass = 0.25 + a * b * 0.1;
    this.body = new CANNON.Body({
      mass: this.mass,
      shape: new CANNON.Box(new CANNON.Vec3(a / 2 - 0.015, H / 2, b / 2 - 0.015)),
      linearDamping: 0.05,
      angularDamping: 0.14,
      allowSleep: true,
      sleepSpeedLimit: 0.25,
      sleepTimeLimit: 0.35,
    });
    this.mode = 'hidden'; // hidden | physics | carry | placed
    this.inWorld = false;
    this.reserved = false;
    this.pop = null;
    this.squash = null;
  }
  add() { if (!this.inWorld) { world.addBody(this.body); this.inWorld = true; } }
  remove() { if (this.inWorld) { world.removeBody(this.body); this.inWorld = false; } }
  teleport(p, q) {
    const b = this.body;
    b.position.set(p.x, p.y, p.z);
    b.previousPosition.copy(b.position);
    b.interpolatedPosition.copy(b.position);
    if (q) {
      b.quaternion.set(q.x, q.y, q.z, q.w);
      b.previousQuaternion.copy(b.quaternion);
      b.interpolatedQuaternion.copy(b.quaternion);
    }
    b.velocity.setZero();
    b.angularVelocity.setZero();
    b.aabbNeedsUpdate = true;
  }
  makeStatic() {
    const b = this.body;
    b.type = CANNON.Body.STATIC;
    b.mass = 0;
    b.updateMassProperties();
    b.velocity.setZero();
    b.angularVelocity.setZero();
  }
  makeDynamic() {
    const b = this.body;
    b.type = CANNON.Body.DYNAMIC;
    b.mass = this.mass;
    b.updateMassProperties();
    b.wakeUp();
  }
}

// Inventory: enough bricks of each (size, colour) for every design, plus fillers.
const bricks = [];
{
  const need = new Map();
  for (const d of DESIGNS) {
    const count = new Map();
    for (const r of d.rects) {
      const k = `${r.dim}:${r.color}`;
      count.set(k, (count.get(k) || 0) + 1);
    }
    for (const [k, v] of count) need.set(k, Math.max(need.get(k) || 0, v));
  }
  for (const [k, v] of need) {
    const [dim, color] = k.split(':');
    const [a, b] = dim.split('x').map(Number);
    for (let i = 0; i < v; i++) bricks.push(new Brick(a, b, color));
  }
  const fillers = Math.max(14, TOTAL_BRICKS - bricks.length);
  for (let i = 0; i < fillers; i++) {
    const [a, b] = FILLER_SIZES[(Math.random() * FILLER_SIZES.length) | 0];
    bricks.push(new Brick(a, b, FILLER_COLORS[(Math.random() * FILLER_COLORS.length) | 0]));
  }
  shuffle(bricks);
}

const physicsBricks = () => bricks.filter((b) => b.mode === 'physics' && b.inWorld);

function wakeAround(p, r) {
  for (const o of bricks) {
    if (o.mode !== 'physics' || !o.inWorld) continue;
    const dx = o.body.position.x - p.x, dz = o.body.position.z - p.z;
    if (dx * dx + dz * dz < r * r) o.body.wakeUp();
  }
}

// Density of the scatter: a soft "U" hugging the left, bottom and right edges.
function density(x, y) {
  if (y < 0.42) return 0;
  const dx = (x - 0.5) / 0.5, dy = (y - 0.3) / 0.7;
  const r = Math.sqrt(dx * dx * 0.85 + dy * dy);
  return smoothstep(0.84, 1.0, r);
}

let dropped = false;
let ready = false;

function startDrop() {
  const plan = [];
  bricks.forEach((b, i) => {
    let sx = 0.5, sy = 0.9;
    for (let t = 0; t < 800; t++) {
      sx = rand(0.03, 0.97);
      sy = rand(0.42, 0.965);
      if (Math.random() < density(sx, sy)) break;
    }
    const P = screenToFloor(sx, sy);
    const delay = i * 0.019 + rand(0, 0.07);
    let h = rand(5, 10);
    // keep the spawn point on screen
    for (; h > 2.5; h -= 0.75) {
      const s = project(new THREE.Vector3(P.x, h, P.z));
      if (Math.abs(s.nx) < 0.9 && s.ny < 0.18 && s.ny > -0.9) break;
    }
    // avoid spawning inside a brick released at nearly the same moment
    for (const o of plan) {
      if (Math.abs(o.delay - delay) < 0.45 && Math.hypot(o.P.x - P.x, o.P.z - P.z) < 3.2 && Math.abs(o.h - h) < 1.7) h = o.h + 1.8;
    }
    plan.push({ b, P, h, delay });
  });

  let last = 0;
  for (const { b, P, h, delay } of plan) {
    last = Math.max(last, delay);
    later(delay, () => {
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(-0.25, 0.25), rand(0, Math.PI * 2), rand(-0.25, 0.25)));
      b.teleport(new THREE.Vector3(P.x, h, P.z), q);
      b.body.velocity.set(0, -3, 0);
      b.body.angularVelocity.set(rand(-1.2, 1.2), rand(-1.5, 1.5), rand(-1.2, 1.2));
      b.mode = 'physics';
      b.add();
      b.mesh.visible = true;
      b.mesh.scale.setScalar(0.001);
      b.pop = { t: 0 };
    });
  }
  later(last + 1.3, () => {
    ready = true;
    dieBtn.classList.add('ready');
    dieBtn.disabled = false;
    setState('ready');
  });
}

/* ════════════════════════════ build crew ════════════════════════════ */

const build = {
  state: 'idle', // idle | building | built
  index: 0,
  design: null,
  center: new THREE.Vector3(),
  tasks: [],
  queue: [],
  layerLeft: [],
  clearLeft: 0,
  placed: 0,
  structure: [],
  cursors: [],
};

function buildSite() {
  return screenToFloor(BUILD_AT[0], BUILD_AT[1]);
}

/* ── the logo is a three-sided die: click → roll → build whatever it lands on ──
   Rendered as a real rounded-edge cube. At rest it is unlit and seen head-on, so it is
   pixel-identical to the flat brick mark; it only gets lighting while it is in 3D. */
const DIE_PX = 34;      // size of the mark in the layout
const DIE_CANVAS = 96;  // canvas is larger so the die can hop and tilt without clipping
const DIE_BLUE = 0x1b4aa3;
const DIE_PIP = 0xedf1f8; // white at 92% over the brand blue, same as the flat mark

const dieRenderer = track(new THREE.WebGLRenderer({ canvas: dieCanvas, antialias: true, alpha: true }));
dieRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
dieRenderer.setSize(DIE_CANVAS, DIE_CANVAS, false);
dieRenderer.outputColorSpace = THREE.SRGBColorSpace;
dieRenderer.toneMapping = THREE.NoToneMapping;

const dieScene = new THREE.Scene();
disposers.push(() => disposeScene(dieScene));
const dieHalf = DIE_CANVAS / DIE_PX / 2;
const dieCam = new THREE.OrthographicCamera(-dieHalf, dieHalf, dieHalf, -dieHalf, 0.1, 20);
dieCam.position.set(0, 0, 10);
const dieAmb = new THREE.AmbientLight(0xffffff, 0);
const dieKey = new THREE.DirectionalLight(0xffffff, 0);
dieKey.position.set(-1.6, 2.6, 3);
dieScene.add(dieAmb, dieKey);

const dieMat = (hex) => new THREE.MeshPhongMaterial({ color: hex, emissive: hex, emissiveIntensity: 1, specular: 0x000000, shininess: 28 });
const dieBodyMat = dieMat(DIE_BLUE);
const diePipMat = dieMat(DIE_PIP);

const dieHop = new THREE.Group();
const dieTilt = new THREE.Group();
const dieCube = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 10, 0.21), dieBodyMat);
dieHop.add(dieTilt);
dieTilt.add(dieCube);
dieScene.add(dieHop);

// faces: front = brick mark (4 studs) · right = 1 · top = 2 · left = 3 (back/bottom repeat)
{
  const P = 0.173;
  const pipGeo = new THREE.CircleGeometry(0.13, 48);
  const faces = [
    [[0, 0, 0], [[-P, P], [P, P], [-P, -P], [P, -P]]],
    [[0, Math.PI / 2, 0], [[0, 0]]],
    [[-Math.PI / 2, 0, 0], [[-P, P], [P, -P]]],
    [[0, -Math.PI / 2, 0], [[-P, P], [P, P], [0, -P]]],
    [[0, Math.PI, 0], [[0, 0]]],
    [[Math.PI / 2, 0, 0], [[-P, P], [P, P], [0, -P]]],
  ];
  for (const [rot, pips] of faces) {
    const g = new THREE.Group();
    g.rotation.set(...rot);
    for (const [x, y] of pips) {
      const m = new THREE.Mesh(pipGeo, diePipMat);
      m.position.set(x, y, 0.502);
      g.add(m);
    }
    dieCube.add(g);
  }
}

// how 3D / lit the die looks: 0 = flat brand mark, 1 = fully shaded cube
function dieLight(w) {
  for (const m of [dieBodyMat, diePipMat]) {
    m.emissiveIntensity = 1 - 0.68 * w;
    m.specular.setScalar(0.12 * w);
  }
  dieAmb.intensity = 1.1 * w;
  dieKey.intensity = 2.2 * w;
}
const dieRender = () => dieRenderer.render(dieScene, dieCam);
dieLight(0);
dieRender();

// face value → cube rotation (degrees about X then Y) that brings that face to the front
const FACE_ROT = { logo: [0, 0], 1: [0, -90], 2: [90, 0], 3: [0, 90] };
const die = { rx: 0, ry: 0, busy: false };
const spinTo = (cur, base, spin) => base + 360 * Math.ceil((cur + spin - base) / 360); // ≥ cur + spin, ≡ base
const nearest = (cur, base) => base + 360 * Math.round((cur - base) / 360);
const D2R = Math.PI / 180;
const bump = (t, a, b) => (t > a && t < b ? Math.sin((Math.PI * (t - a)) / (b - a)) : 0);

function animateDie(toX, toY, dur, hop) {
  return new Promise((resolve) => {
    const fromX = die.rx, fromY = die.ry;
    die.rx = toX;
    die.ry = toY;
    const t0 = simTime * 1000;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      // spin: eases in, then a long settle — like a die rolling to a stop
      const tt = clamp((t - 0.04) / 0.9, 0, 1);
      const e = 1 - Math.pow(1 - tt * tt * (3 - 2 * tt), 2.4);
      dieCube.rotation.set((fromX + (toX - fromX) * e) * D2R, (fromY + (toY - fromY) * e) * D2R, 0);
      // lean into 3D, then flatten back to the 2D mark
      const w = smoothstep(0, 0.22, t) * (1 - smoothstep(0.7, 1, t));
      dieTilt.rotation.set(0.44 * w, -0.52 * w, 0);
      dieLight(w);
      if (hop) {
        const y = 0.47 * bump(t, 0.08, 0.66) + 0.06 * bump(t, 0.74, 0.92);
        const sy = 1 - 0.08 * bump(t, 0, 0.12) - 0.06 * bump(t, 0.64, 0.8);
        dieHop.scale.set(1 + (1 - sy) * 0.8, sy, 1 + (1 - sy) * 0.8);
        dieHop.position.y = y - (1 - sy) * 0.5;
      }
      dieRender();
      if (t < 1) dieStep = step;
      else {
        dieCube.rotation.set(toX * D2R, toY * D2R, 0);
        dieTilt.rotation.set(0, 0, 0);
        dieHop.position.y = 0;
        dieHop.scale.setScalar(1);
        dieLight(0);
        dieRender();
        dieStep = null;
        dieResolve = null;
        resolve();
      }
    };
    dieResolve = resolve;
    dieStep = step;
  });
}

async function rollDie() {
  const n = 1 + Math.floor(Math.random() * 3);
  const [bx, by] = FACE_ROT[n];
  await animateDie(
    spinTo(die.rx, bx, 360 * (2 + Math.floor(Math.random() * 2))),
    spinTo(die.ry, by, 360 * (1 + Math.floor(Math.random() * 2))),
    1300,
    true
  );
  return n;
}
// after a build: quarter-turn back to the brick mark
function flipToLogo() {
  animateDie(nearest(die.rx, 0), nearest(die.ry, 0), 850, false);
}

async function onDie() {
  if (!ready || die.busy || disposed || paused || reduced || !visible || document.hidden) return;
  setState('rolling');
  die.busy = true;
  dieBtn.classList.add('busy');
  const n = await rollDie();
  if (disposed || reduced) {
    die.busy = false;
    dieBtn.classList.remove('busy');
    return;
  }
  if (build.state === 'built') {
    scatter();
    later(1.15, () => startBuild(n - 1));
  } else {
    startBuild(n - 1);
  }
}

// Bricks inside a footprint hop out of the way with a tidy arc.
function hopOut(center, halfW, halfD, pad, maxY = Infinity) {
  for (const b of physicsBricks()) {
    if (drag && drag.brick === b) continue;
    const p = b.body.position;
    const dx = p.x - center.x, dz = p.z - center.z;
    const r = Math.max(b.a, b.b) / 2;
    const hw = halfW + pad + r * 0.6, hd = halfD + pad + r * 0.6;
    if (Math.abs(dx) > hw || Math.abs(dz) > hd || p.y > maxY) continue;
    let len = Math.hypot(dx, dz), ux, uz;
    if (len < 0.05) {
      const a = Math.random() * Math.PI * 2;
      ux = Math.cos(a); uz = Math.sin(a); len = 0;
    } else { ux = dx / len; uz = dz / len; }
    const tExit = Math.min(Math.abs(ux) > 1e-3 ? hw / Math.abs(ux) : Infinity, Math.abs(uz) > 1e-3 ? hd / Math.abs(uz) : Infinity);
    const need = Math.max(0, tExit - len) + 2.2;
    const vy = rand(7.5, 9.5);
    const air = (2 * vy) / -GRAVITY;
    const vh = clamp(need / air, 3, 24);
    later(rand(0, 0.2), () => {
      if (b.mode !== 'physics') return;
      b.body.wakeUp();
      b.body.velocity.set(ux * vh, vy, uz * vh);
      b.body.angularVelocity.set(rand(-5, 5), rand(-4, 4), rand(-5, 5));
    });
  }
}

function isCovered(b) {
  const p = b.body.position;
  const rb = Math.max(b.a, b.b) / 2;
  for (const o of bricks) {
    if (o === b || o.mode !== 'physics') continue;
    const q = o.body.position;
    if (q.y < p.y + 0.5) continue;
    if (Math.hypot(q.x - p.x, q.z - p.z) < (rb + Math.max(o.a, o.b) / 2) * 0.75) return true;
  }
  return false;
}

function findBrickFor(task, from) {
  let best = null, bestScore = Infinity;
  for (const b of bricks) {
    if (b.mode !== 'physics' || b.reserved || !b.inWorld || b.dim !== task.dim) continue;
    if (drag && drag.brick === b) continue;
    let s = b.body.position.distanceTo(task.pos) * 0.55;
    if (from) s += Math.hypot(b.body.position.x - from.x, b.body.position.z - from.z) * 0.45;
    if (b.color !== task.color) s += 1000;
    if (isCovered(b)) s += 30;
    if (s < bestScore) { bestScore = s; best = b; }
  }
  return best;
}

const depsMet = (task) => {
  if (build.clearLeft > 0) return false;
  for (let l = 0; l < task.layer; l++) if (build.layerLeft[l] > 0) return false;
  return true;
};

// Highest resting surface around (x, z), so a set-down brick lands on top instead of inside.
function restHeight(x, z, self) {
  let top = 0;
  for (const o of bricks) {
    if (o === self || o.mode !== 'physics') continue;
    const q = o.body.position;
    if (Math.hypot(q.x - x, q.z - z) < Math.max(o.a, o.b) / 2 + Math.max(self.a, self.b) / 2 - 0.3) top = Math.max(top, q.y + H / 2);
  }
  return top + H / 2 + 0.04;
}

// A tidy spot just beside the build footprint for a piece of debris.
function pickDest(b, center, hw, hd, used) {
  const p = b.body.position;
  const side = Math.sign(p.x - center.x) || (Math.random() < 0.5 ? -1 : 1);
  for (let k = 0; k < 40; k++) {
    const s = k % 2 === 0 ? side : -side;
    const x = center.x + s * (hw + rand(1.4, 4.2) + Math.floor(k / 2) * 0.45);
    const z = clamp(p.z + rand(-2, 2), center.z - hd + 1, center.z + hd + 1);
    const v = new THREE.Vector3(x, 0, z);
    const sp = project(v);
    if (Math.abs(sp.nx) > 0.86 || sp.ny > 0.12 || sp.ny < -0.86) continue;
    if (used.some((u) => Math.hypot(u.x - x, u.z - z) < 2.4)) continue;
    used.push(v);
    return v;
  }
  const v = new THREE.Vector3(center.x + side * (hw + 3), 0, p.z);
  used.push(v);
  return v;
}

function chooseYaw(mesh, base, square) {
  const v = new THREE.Vector3(0, 0, 1).applyQuaternion(mesh.quaternion);
  const cur = Math.atan2(v.x, v.z);
  const step = square ? Math.PI / 2 : Math.PI;
  let best = base, bd = Infinity;
  for (let k = -2; k <= 2; k++) {
    const y = base + k * step;
    const d = angDiff(y, cur);
    if (d < bd) { bd = d; best = y; }
  }
  return best;
}

const ARROW = (c) => `<svg class="arrow" width="24" height="26" viewBox="0 0 24 26" fill="none"><path d="M3 2.2 L3 20.6 L7.9 16.2 L11.2 23.4 L14.6 21.9 L11.4 14.8 L18.2 14.4 Z" fill="${c}" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/></svg>`;

const _top = new THREE.Vector3();
function projTop(mesh) {
  _top.copy(mesh.position);
  _top.y += H / 2 + 0.2;
  return project(_top);
}

function ripple(x, y, color) {
  const r = document.createElement('div');
  r.className = 'ripple';
  r.style.setProperty('--c', color);
  r.style.left = `${x}px`;
  r.style.top = `${y}px`;
  cursorLayer.appendChild(r);
  later(0.7, () => r.remove());
}

class Cursor {
  constructor(i, name, color) {
    this.i = i;
    this.color = color;
    this.el = document.createElement('div');
    this.el.className = 'cursor';
    this.el.innerHTML = `${ARROW(color)}<span class="tag" style="background:${color}">${name}</span>`;
    cursorLayer.appendChild(this.el);

    // enter from just outside the left, right or bottom edge
    const side = i % 3;
    if (side === 0) { this.x = -60; this.y = rand(0.45, 0.95) * SH; }
    else if (side === 1) { this.x = SW + 60; this.y = rand(0.45, 0.95) * SH; }
    else { this.x = rand(0.2, 0.8) * SW; this.y = SH + 60; }
    this.vx = 0; this.vy = 0;
    this.kx = rand(85, 120);
    this.ky = this.kx * rand(0.72, 1.35); // unequal axes → gently curved paths
    this.rot = 0;
    this.scale = 1; this.scaleV = 0; this.scaleT = 1;
    this.state = 'wait';
    this.timer = 0;
    this.task = null;
    this.brick = null;
    this.carry = null;
    this.gone = false;
    this.render();
  }

  spring(tx, ty, dt) {
    const n = Math.max(1, Math.ceil(dt * 240));
    const h = dt / n;
    const dx = 2 * Math.sqrt(this.kx), dy = 2 * Math.sqrt(this.ky);
    for (let s = 0; s < n; s++) {
      this.vx += (this.kx * (tx - this.x) - dx * this.vx) * h;
      this.vy += (this.ky * (ty - this.y) - dy * this.vy) * h;
      this.x += this.vx * h;
      this.y += this.vy * h;
    }
  }

  follow(tx, ty, dt) {
    const px = this.x, py = this.y;
    const f = 1 - Math.exp(-dt * 38);
    this.x += (tx - this.x) * f;
    this.y += (ty - this.y) * f;
    this.vx = (this.x - px) / dt;
    this.vy = (this.y - py) / dt;
  }

  next() {
    const task = build.queue.shift();
    if (!task) { this.state = 'watch'; this.task = null; this.brick = null; return; }
    if (task.kind === 'clear') {
      this.task = task;
      this.brick = task.brick;
      this.state = 'seek';
      this.timer = 0;
      return;
    }
    const from = screenToFloor(clamp(this.x / SW, 0, 1), clamp(this.y / SH, 0.3, 1));
    const b = findBrickFor(task, from);
    if (!b) { build.queue.push(task); this.state = 'watch'; later(0.6, () => this.state === 'watch' && this.next()); return; }
    b.reserved = true;
    this.task = task;
    this.brick = b;
    this.state = 'seek';
    this.timer = 0;
  }

  grab() {
    const b = this.brick, task = this.task;
    if (drag && drag.brick === b) endDrag();
    b.remove();
    wakeAround(b.mesh.position, 5);
    b.mode = 'carry';
    const p0 = b.mesh.position.clone();

    if (task.kind === 'clear') {
      const hover = task.dest.clone();
      hover.y = restHeight(hover.x, hover.z, b) + 1.1;
      const dist = p0.distanceTo(hover);
      this.carry = {
        p0,
        p1: p0.clone().add(new THREE.Vector3(0, 1.6 + dist * 0.06, 0)),
        p2: hover.clone().add(new THREE.Vector3(0, 0.8, 0)),
        p3: hover,
        q0: b.mesh.quaternion.clone(),
        q1: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), chooseYaw(b.mesh, 0, true)),
        t: 0,
        dur: clamp(0.4 + dist * 0.035, 0.5, 0.9),
      };
      this.state = 'carry';
      this.scaleT = 0.86;
      ripple(this.x, this.y, this.color);
      return;
    }

    if (b.color !== task.color) { b.mesh.material = MATS[task.color]; b.color = task.color; }

    const hover = task.pos.clone();
    hover.y += 2.6;
    const dist = p0.distanceTo(hover);
    const yaw = chooseYaw(b.mesh, task.yaw, b.square);
    this.carry = {
      p0,
      p1: p0.clone().add(new THREE.Vector3(0, 2.6 + dist * 0.12, 0)),
      p2: hover.clone().add(new THREE.Vector3(0, 1.4 + dist * 0.06, 0)),
      p3: hover,
      q0: b.mesh.quaternion.clone(),
      q1: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw),
      t: 0,
      dur: clamp(0.5 + dist * 0.022, 0.62, 1.15),
    };
    this.state = 'carry';
    this.scaleT = 0.86;
    ripple(this.x, this.y, this.color);
  }

  place() {
    const b = this.brick, task = this.task;
    b.mesh.position.copy(task.pos);
    b.mesh.quaternion.copy(this.carry.q1);
    b.makeStatic();
    b.teleport(task.pos, this.carry.q1);
    b.add();
    b.mode = 'placed';
    b.squash = { t: 0, y: task.pos.y };
    build.layerLeft[task.layer]--;
    build.placed++;
    build.structure.push(b);
    this.scaleT = 1;
    ripple(this.x, this.y, this.color);
    if (build.placed === build.tasks.length) finishBuild();
  }

  setDown() {
    const b = this.brick;
    b.teleport(b.mesh.position, b.mesh.quaternion);
    b.mode = 'physics';
    b.add();
    b.body.wakeUp();
    b.body.velocity.set(0, -0.5, 0);
    b.reserved = false;
    build.clearLeft--;
    this.scaleT = 1;
    ripple(this.x, this.y, this.color);
  }

  update(dt, t) {
    this.timer += dt;
    const b = this.brick;
    switch (this.state) {
      case 'wait':
        break;
      case 'seek': {
        if (!b || b.mode !== 'physics') {
          if (this.task.kind === 'clear') { build.clearLeft--; this.next(); break; }
          if (b) b.reserved = false;
          build.queue.unshift(this.task);
          this.next();
          break;
        }
        const s = projTop(b.mesh);
        this.spring(s.x, s.y, dt);
        const dist = Math.hypot(s.x - this.x, s.y - this.y);
        if (dist < 3 && Math.hypot(this.vx, this.vy) < 80 && this.timer > 0.12) this.grab();
        break;
      }
      case 'carry': {
        const c = this.carry;
        c.t = Math.min(1, c.t + dt / c.dur);
        bezier(b.mesh.position, c.p0, c.p1, c.p2, c.p3, easeInOutCubic(c.t));
        b.mesh.quaternion.slerpQuaternions(c.q0, c.q1, easeInOutCubic(Math.min(1, c.t * 1.18)));
        const s = projTop(b.mesh);
        this.follow(s.x, s.y, dt);
        if (c.t >= 1) {
          this.timer = 0;
          if (this.task.kind === 'clear') {
            const to = c.p3.clone();
            to.y = restHeight(to.x, to.z, b);
            this.drop = { from: b.mesh.position.clone(), to, t: 0, dur: 0.18 };
            this.state = 'drop';
          } else this.state = 'hover';
        }
        break;
      }
      case 'hover': {
        const c = this.carry;
        const amp = 0.14 * Math.min(1, this.timer * 2);
        b.mesh.position.copy(c.p3);
        b.mesh.position.y += Math.sin(this.timer * 3.4) * amp;
        const s = projTop(b.mesh);
        this.follow(s.x, s.y, dt);
        if (depsMet(this.task) && this.timer > 0.05) {
          const tp = this.task.pos;
          hopOut(tp, this.task.hw, this.task.hd, 0.15, tp.y + H);
          this.drop = { from: b.mesh.position.clone(), to: tp, t: 0, dur: 0.2 };
          this.state = 'drop';
        }
        break;
      }
      case 'drop': {
        const d = this.drop;
        d.t = Math.min(1, d.t + dt / d.dur);
        b.mesh.position.lerpVectors(d.from, d.to, easeInQuad(d.t));
        const s = projTop(b.mesh);
        this.follow(s.x, s.y, dt);
        if (d.t >= 1) {
          if (this.task.kind === 'clear') this.setDown();
          else this.place();
          this.state = 'release';
          this.timer = 0;
        }
        break;
      }
      case 'release': {
        const s = projTop(b.mesh);
        this.follow(s.x, s.y, dt);
        if (this.timer > 0.08) this.next();
        break;
      }
      case 'watch': {
        const w = this.watchPoint(t);
        this.spring(w.x, w.y, dt);
        break;
      }
      case 'cheer': {
        const w = this.cheerAt;
        const hop = Math.abs(Math.sin(this.timer * 9 + this.i)) * 16 * Math.max(0, 1 - this.timer / 1.2);
        this.spring(w.x, w.y - hop, dt);
        if (this.timer > 1.15) { this.state = 'exit'; this.timer = 0; this.el.style.opacity = '0'; }
        break;
      }
      case 'exit': {
        const cx = SW / 2, cy = SH * 0.55;
        let dx = this.x - cx, dy = this.y - cy;
        const l = Math.hypot(dx, dy) || 1;
        this.spring(this.x + (dx / l) * 400, this.y + (dy / l) * 400, dt);
        if (this.timer > 0.9) { this.el.remove(); this.gone = true; }
        break;
      }
    }

    // scale spring (press / release)
    const k = 520, d = 2 * Math.sqrt(k) * 0.55;
    this.scaleV += (k * (this.scaleT - this.scale) - d * this.scaleV) * dt;
    this.scale += this.scaleV * dt;
    // lean into horizontal motion
    const rt = clamp(this.vx * 0.0075, -13, 13);
    this.rot += (rt - this.rot) * (1 - Math.exp(-dt * 9));
    this.render();
  }

  watchPoint(t) {
    const c = build.screenCenter;
    const a = (this.i / CREW.length) * Math.PI * 2 + t * 0.35;
    return { x: c.x + Math.cos(a) * 210, y: c.y + Math.sin(a) * 105 };
  }

  render() {
    this.el.style.transform = `translate3d(${this.x.toFixed(2)}px, ${this.y.toFixed(2)}px, 0) rotate(${this.rot.toFixed(2)}deg) scale(${this.scale.toFixed(3)})`;
  }
}

function startBuild(index) {
  if (!ready || build.state !== 'idle') return;
  const design = DESIGNS[index];
  build.design = design;
  build.state = 'building';
  setState('building');
  build.center.copy(buildSite());
  build.center.x = Math.round(build.center.x);
  build.center.z = Math.round(build.center.z);
  const height = design.layers.length * H;
  build.screenCenter = project(build.center.clone().setY(height * 0.5));

  build.tasks = design.rects.map((r) => {
    const ox = r.x + r.w / 2 - design.W / 2;
    const oz = r.z + r.d / 2 - design.D / 2;
    return {
      ...r,
      pos: new THREE.Vector3(build.center.x + ox, r.layer * H + H / 2, build.center.z + oz),
      yaw: r.w <= r.d ? 0 : Math.PI / 2,
      hw: r.w / 2,
      hd: r.d / 2,
    };
  });
  // layer by layer; shuffled inside a layer so the crew works all over the site
  const byLayer = [];
  for (const t of build.tasks) (byLayer[t.layer] ||= []).push(t);
  // leftover bricks on the site get carried aside first (top-most first)
  const hw = design.W / 2 + 1.1, hd = design.D / 2 + 1.1;
  const used = [];
  const clears = physicsBricks()
    .filter((b) => {
      if (drag && drag.brick === b) return false;
      const p = b.body.position, r = (Math.max(b.a, b.b) / 2) * 0.7;
      return Math.abs(p.x - build.center.x) < hw + r && Math.abs(p.z - build.center.z) < hd + r;
    })
    .sort((a, b) => b.body.position.y - a.body.position.y)
    .map((b) => {
      b.reserved = true;
      return { kind: 'clear', brick: b, dest: pickDest(b, build.center, hw, hd, used) };
    });
  build.clearLeft = clears.length;
  build.queue = [...clears, ...byLayer.flatMap((l) => shuffle(l))];
  build.layerLeft = byLayer.map((l) => l.length);
  build.placed = 0;
  build.structure = [];

  // the previous crew may still be waving goodbye — keep animating them
  const crew = CREW.map(([name, color], i) => new Cursor(i, name, color));
  build.cursors = build.cursors.filter((c) => !c.gone).concat(crew);
  crew.forEach((c, i) => later(0.25 + i * 0.11, () => c.next()));
}

function finishBuild() {
  build.state = 'built';
  setState('built');
  for (const c of build.cursors) {
    later(0.18, () => {
      if (c.gone) return;
      c.state = 'cheer';
      c.timer = 0;
      c.cheerAt = { x: c.x, y: c.y };
    });
  }
  later(0.6, () => {
    flipToLogo();
    die.busy = false;
    dieBtn.classList.remove('busy');
  });
}

function scatter() {
  if (build.state !== 'built') return;
  const c = build.center;
  for (const b of build.structure) {
    b.squash = null;
    b.mesh.scale.setScalar(1);
    b.mode = 'physics';
    b.reserved = false;
    b.makeDynamic();
    const p = b.body.position;
    let dx = p.x - c.x + rand(-0.6, 0.6), dz = p.z - c.z + rand(-0.6, 0.6);
    const l = Math.hypot(dx, dz) || 1;
    const sp = rand(1.5, 4.2);
    b.body.velocity.set((dx / l) * sp, rand(4.5, 7.5) + p.y * 0.4, (dz / l) * sp);
    b.body.angularVelocity.set(rand(-6, 6), rand(-4, 4), rand(-6, 6));
  }
  build.structure = [];
  build.state = 'idle';
}

listen(dieBtn, 'click', onDie);

/* ════════════════════════════ drag & toss ════════════════════════════ */

let drag = null;
function setRay(e) {
  const r = canvas.getBoundingClientRect();
  _ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(_ndc, camera);
}
function hitBrick(e) {
  setRay(e);
  const list = [];
  for (const b of bricks) if (b.mode === 'physics' && !b.reserved && b.mesh.visible) list.push(b.mesh);
  return raycaster.intersectObjects(list, false)[0];
}
function rayToPlane(y) {
  const o = raycaster.ray.origin, d = raycaster.ray.direction;
  return o.clone().addScaledVector(d, (y - o.y) / d.y);
}
function endDrag() {
  if (!drag) return;
  const previous = drag;
  drag = null;
  world.removeConstraint(previous.c);
  previous.brick.body.angularDamping = 0.14;
  previous.brick.body.linearDamping = 0.05;
  if (canvas.hasPointerCapture(previous.pointerId)) canvas.releasePointerCapture(previous.pointerId);
  drag = null;
  canvas.style.cursor = '';
}
listen(canvas, 'pointerdown', (e) => {
  if (!ready || paused || reduced || e.isPrimary === false || e.button !== 0) return;
  const hit = hitBrick(e);
  if (!hit) return;
  const b = hit.object.userData.brick;
  const p = hit.point;
  jointBody.position.set(p.x, p.y, p.z);
  const local = b.body.pointToLocalFrame(new CANNON.Vec3(p.x, p.y, p.z));
  const c = new CANNON.PointToPointConstraint(b.body, local, jointBody, new CANNON.Vec3(0, 0, 0));
  world.addConstraint(c);
  b.body.wakeUp();
  b.body.angularDamping = 0.75;
  b.body.linearDamping = 0.4;
  const planeY = Math.max(p.y, H) + 2.2;
  drag = { brick: b, c, planeY, target: rayToPlane(planeY) };
  drag.pointerId = e.pointerId;
  canvas.setPointerCapture(e.pointerId);
  canvas.style.cursor = 'grabbing';
});
listen(canvas, 'pointermove', (e) => {
  if (drag) {
    setRay(e);
    drag.target = rayToPlane(drag.planeY);
  } else if (ready) {
    canvas.style.cursor = hitBrick(e) ? 'grab' : '';
  }
});
listen(canvas, 'pointerup', endDrag);
listen(canvas, 'pointercancel', endDrag);
listen(canvas, 'lostpointercapture', endDrag);

/* ════════════════════════════ sizing & visibility ════════════════════════════ */

function resize() {
  SW = Math.max(1, footer.clientWidth);
  SH = Math.max(1, footer.clientHeight);
  renderer.setSize(SW, SH, false);
  camera.aspect = SW / SH;
  camera.fov = (2 * Math.atan(Math.tan((HFOV * Math.PI) / 360) / camera.aspect) * 180) / Math.PI;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  updateWalls();
  if (build.state !== 'idle') build.screenCenter = project(build.center.clone().setY(build.design.layers.length * H * 0.5));
}

resize();
const resizeObserver = new ResizeObserver(() => { resize(); render(); });
resizeObserver.observe(footer);
disposers.push(() => resizeObserver.disconnect());
let visible = false;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduced = motion.matches;
let paused = Boolean(initialPaused);
let frameId = 0;
let last = 0;
let dieStep = null;
let dieResolve = null;
const _jt = new THREE.Vector3();
const active = () => !disposed && visible && !document.hidden && !paused && !reduced;

function render() {
  renderer.render(scene, camera);
  dieRender();
}
function simulate(dt) {
  simTime += dt;
  runTimers();
  if (dieStep) dieStep(simTime * 1000);
  if (drag) {
    const f = 1 - Math.exp(-dt * 22);
    _jt.set(jointBody.position.x, jointBody.position.y, jointBody.position.z).lerp(drag.target, f);
    jointBody.position.set(_jt.x, _jt.y, _jt.z);
    drag.brick.body.wakeUp();
  }

  world.step(1 / 120, dt, 8);

  for (const b of bricks) {
    if (b.mode === 'physics') {
      b.mesh.position.copy(b.body.interpolatedPosition);
      b.mesh.quaternion.copy(b.body.interpolatedQuaternion);
    }
    if (b.pop) {
      b.pop.t = Math.min(1, b.pop.t + dt / 0.38);
      b.mesh.scale.setScalar(Math.max(0.001, easeOutCubic(b.pop.t)));
      if (b.pop.t >= 1) b.pop = null;
    }
    if (b.squash) {
      const q = b.squash;
      q.t += dt;
      const s = 1 - 0.085 * Math.exp(-q.t * 11) * Math.cos(q.t * 26);
      const w = 1 + (1 - s) * 0.45;
      b.mesh.scale.set(w, s, w);
      b.mesh.position.y = q.y - ((1 - s) * H) / 2;
      if (q.t > 0.9) { b.squash = null; b.mesh.scale.setScalar(1); b.mesh.position.y = q.y; }
    }
  }

  for (const c of build.cursors) if (!c.gone) c.update(dt, simTime);
  if (build.cursors.length && build.cursors.every((c) => c.gone)) build.cursors = [];

}
function frame(now) {
  frameId = 0;
  if (!active()) return;
  const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
  last = now;
  simulate(dt);
  renderer.render(scene, camera);
  frameId = window.requestAnimationFrame(frame);
}
function sync() {
  if (!active()) {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    last = 0;
    endDrag();
  } else if (!frameId) frameId = window.requestAnimationFrame(frame);
  dieBtn.disabled = !ready || paused || reduced;
}
function settle() {
  // A stationary pile under reduced motion, with no ongoing animation loop.
  if (!dropped) { dropped = true; startDrop(); }
  if (dieResolve) { dieResolve(); dieResolve = null; dieStep = null; }
  if (build.state === 'building') {
    for (let i = 0; i < 2400 && build.state === 'building'; i++) simulate(1 / 60);
  }
  for (let i = 0; i < 360; i++) simulate(1 / 60);
  timers.length = 0;
  for (const cursor of build.cursors) cursor.el.remove();
  build.cursors.length = 0;
  dieStep = null;
  if (dieResolve) { dieResolve(); dieResolve = null; }
  setState('static');
  render();
}
const observer = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (!dropped && visible) {
    dropped = true;
    setState('dropping');
    later(0.15, startDrop);
  }
  if (visible && reduced && footer.dataset.brickyardState !== 'static') settle();
  sync();
}, { threshold: 0 });
observer.observe(footer);
disposers.push(() => observer.disconnect());
listen(document, 'visibilitychange', sync);
listen(motion, 'change', () => {
  reduced = motion.matches;
  if (reduced) settle();
  else setState(build.state === 'built' ? 'built' : ready ? 'ready' : 'dropping');
  sync();
});
for (const target of [canvas, dieCanvas]) listen(target, 'webglcontextlost', event => {
  event.preventDefault();
  dispose();
  onError();
});
disposers.push(() => {
  if (frameId) window.cancelAnimationFrame(frameId);
  if (dieResolve) dieResolve();
  timers.length = 0;
  endDrag();
  world.constraints.slice().forEach(c => world.removeConstraint(c));
  world.bodies.slice().forEach(b => world.removeBody(b));
  cursorLayer.replaceChildren();
});
render();
return { dispose, setPaused(value) { paused = Boolean(value); sync(); } };

  } catch (error) {
    dispose();
    throw error;
  }
}

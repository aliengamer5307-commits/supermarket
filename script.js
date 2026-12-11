'use strict';
// Bo‘lim: [nomi, rang, "mahsulot:narx, ..."]
// Bo‘lim: [nomi, rang, "nom narx shakl rang, ..."]
const DEPTS = [
  ['Mevalar', 0xe5533d, 'Olma 15000 ball c62828,Banan 24000 banana f2c923,Uzum 20000 grape 6a2c91,Anor 25000 anor a3112b,Nok 18000 pear b9c43a,Apelsin 28000 ball f28c18,Limon 30000 oval f4dc2c,Qulupnay 35000 berry d81b3c,Tarvuz 20000 melon 2e6b2a,Qovun 22000 oval d9b84a'],
  ['Sabzavotlar', 0x4a9c3f, 'Pomidor 14000 ball d9321f,Bodring 12000 long 3f7d2c,Kartoshka 7000 oval a98252,Sabzi 6000 carrot ee7415,Piyoz 5000 ball c58a3d,Baqlajon 13000 long 46184f,Karam 6000 melon 9cc56b,Qalampir 18000 pear c8241b'],
  ['Sut mahsulotlari', 0x3b8fd0, 'Sut 13000 bottle f5f5f0,Qatiq 11000 jar f0ead8,Pishloq 45000 box e8b321,Sariyog‘ 32000 box d8c25a,Qaymoq 20000 jar fff6df'],
  ['Go‘sht', 0xa8324a, 'Mol go‘shti 110000 meat 9e1f2a,Qo‘y go‘shti 120000 meat b23a48,Tovuq 38000 meat e3a68a,Kolbasa 55000 sausage 9c3d32,Qiyma 90000 meat c2475a'],
  ['Don mahsulotlari', 0xc99a2b, 'Guruch 22000 sack e9e2cc,Un 9000 sack f4efe2,Mosh 18000 sack 7d8f3a,Grechka 16000 sack 8a5a32,Makaron 10000 box d9a21b'],
  ['Non va shirinlik', 0xc98a3c, 'Non 4000 bread d08b36,Patir 10000 bread b9742a,Shokolad 17000 box 5a2d17,Pechenye 12000 box c4582b,Asal 60000 jar d98e04'],
  ['Ichimliklar', 0x2d6cdf, 'Suv 3000 bottle 8ecdf0,Sharbat 16000 bottle ef8a17,Limonad 9000 bottle 5cae3a,Choy 18000 box 1f6b45,Kofe 42000 jar 4a2a18'],
  ['O‘yinchoqlar', 0x16968a, 'Koptok 40000 ball 1976d2,Mashinacha 35000 car d32f2f,Ayiqcha 70000 bear a8703d,Konstruktor 90000 box 7b3fb5'],
  ['Maktab qurollari', 0xe07b1a, 'Daftar 3000 book 2563b0,Kitob 25000 book 8e2f2f,Ruchka 2500 pencil 1e49c9,Qalam 2000 pencil f0b412,Stepler 18000 stapler c62828'],
  ['Kiyim-kechak', 0x7048a8, 'Futbolka 60000 shirt 1e88a8,Ko‘ylak 120000 shirt d4577a,Shim 140000 pants 2f3f66,Kepka 35000 cap b92d2d'],
  ['Uy jihozlari', 0x56707d, 'Lampochka 12000 bulb fff3b0,Sham 4000 candle f3e7c8,Dasturxon 55000 cloth c0392b,Udlinitel 40000 cord eeeeee,Isitgich 280000 heater d8d8d8'],
  ['Idish-tovoq', 0x8a6d5a, 'Choynak 130000 kettle aab4bd,Qozon 220000 qozon 33363b,Kastryulka 160000 pot c0c7ce,Likopcha 15000 plate f4f6fa,Qoshiq 5000 spoon c9ced4,Sanchqi 5000 fork c9ced4'],
].map(([name, color, list]) => ({ name, color, items: list.split(',').map(t => { const w = t.split(' '); const [shape, hex] = w.splice(-2); const p = +w.pop(); return { n: w.join(' '), p, shape, c: parseInt(hex, 16) }; }) }));

const $ = id => document.getElementById(id);
const money = n => n.toLocaleString('ru-RU') + ' so‘m';
const sum = a => a.reduce((s, x) => s + x.p, 0);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdfeee6);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 200);
camera.rotation.order = 'YXZ';
camera.position.set(0, 3.6, 52);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7f70, 0.85));
const sun = new THREE.DirectionalLight(0xfff2dd, 0.6);
sun.position.set(20, 40, 15); scene.add(sun);
renderer.toneMappingExposure = 1.1;
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
scene.fog = new THREE.Fog(0xdfeee6, 45, 120);
for (let x = -30; x <= 30; x += 20) for (let z = -45; z <= 45; z += 14) {
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(5, 0.15, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  lamp.position.set(x, 8, z + 7); scene.add(lamp);
}

function box(w, h, d, color, x, y, z, parent = scene) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color }));
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
function sign(text, x, y, z) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 96;
  const g = c.getContext('2d');
  g.fillStyle = '#14231c'; g.fillRect(0, 0, 512, 96);
  g.fillStyle = '#fff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 64);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c) }));
  s.scale.set(8, 1.5, 1); s.position.set(x, y, z);
  scene.add(s);
}

// Zal, devorlar, rastalar
box(90, 0.2, 110, 0xe4e6e2, 0, -0.1, 0);
const grid = new THREE.GridHelper(110, 44, 0xb9bfba, 0xb9bfba);
grid.scale.x = 90 / 110; grid.position.y = 0.02; scene.add(grid);
[[90, 1, 0, -55], [90, 1, 0, 55], [1, 110, -45, 0], [1, 110, 45, 0]].forEach(([w, d, x, z]) => box(w, 9, d, 0xf4f1e8, x, 4.5, z));
const solids = [];
// Haqiqiyroq modellar: dog‘li tekstura, yaltiroqlik va yorliqlar
function texture(color, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#' + color.toString(16).padStart(6, '0'); g.fillRect(0, 0, 128, 128);
  draw(g);
  return new THREE.CanvasTexture(c);
}
const speckle = g => { for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? '#ffffff22' : '#00000022'; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); } };
const stripes = g => { speckle(g); g.fillStyle = '#0003'; for (let x = 0; x < 128; x += 18) g.fillRect(x, 0, 6, 128); };
const mat = (color, rough = 0.5, metal = 0, map = null) => new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness: rough, metalness: metal, map });
const sphere = new THREE.SphereGeometry(1, 14, 10), cube = new THREE.BoxGeometry(1, 1, 1), tube = new THREE.CylinderGeometry(1, 1, 1, 14),
  cone = new THREE.ConeGeometry(1, 1, 12), ring = new THREE.TorusGeometry(1, 0.18, 8, 18), arc = new THREE.TorusGeometry(1, 0.22, 8, 14, 2);
const lathe = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 16);
const bottle = lathe([[0, 0], [0.22, 0], [0.22, 0.6], [0.09, 0.78], [0.09, 0.9], [0, 0.9]]), pear = lathe([[0, 0], [0.24, 0.07], [0.27, 0.22], [0.13, 0.46], [0.09, 0.62], [0, 0.66]]),
  sack = lathe([[0, 0], [0.34, 0.02], [0.38, 0.3], [0.24, 0.65], [0.1, 0.72], [0.18, 0.85]]), bowl = lathe([[0, 0], [0.22, 0.05], [0.4, 0.25], [0.44, 0.45]]), dish = lathe([[0, 0], [0.28, 0.01], [0.43, 0.09]]);
const green = mat(0x2f7d32), brown = mat(0x5d3a1a), black = mat(0x1b1b1b, 0.8), steel = mat(0xd0d5da, 0.25, 0.7), white = mat(0xf4f4f4), glow = new THREE.MeshBasicMaterial({ color: 0xffb020 });

function build(item) {
  const g = new THREE.Group(), s = item.shape, c = item.c;
  const food = ['ball', 'oval', 'anor', 'pear', 'berry', 'carrot', 'long', 'meat', 'bread', 'banana', 'grape', 'sausage'].includes(s);
  const label = k => { k.fillStyle = '#fff'; k.fillRect(0, 42, 128, 44); k.fillStyle = '#111'; k.font = 'bold 22px sans-serif'; k.textAlign = 'center'; k.fillText(item.n, 64, 72, 120); };
  const m = mat(c, food ? 0.4 : 0.6, ['pot', 'kettle', 'qozon', 'spoon', 'fork'].includes(s) ? 0.6 : 0,
    food ? texture(c, speckle) : s === 'melon' ? texture(c, stripes) : ['box', 'jar', 'sack', 'bottle', 'book'].includes(s) ? texture(c, label) : s === 'cloth' ? texture(c, stripes) : null);
  const add = (geo, material, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, material);
    o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, 0, rz); g.add(o);
  };
  const MODELS = {
    ball: () => { add(sphere, m, 0, 0.3, 0, 0.3); add(tube, brown, 0, 0.63, 0, 0.025, 0.1, 0.025); add(sphere, green, 0.09, 0.63, 0, 0.11, 0.02, 0.06); },
    anor: () => { add(sphere, m, 0, 0.3, 0, 0.3); add(cone, m, 0, 0.64, 0, 0.1, 0.16, 0.1, Math.PI); },
    oval: () => add(sphere, m, 0, 0.23, 0, 0.36, 0.23, 0.25),
    melon: () => { add(sphere, m, 0, 0.45, 0, 0.47, 0.45, 0.47); add(tube, brown, 0, 0.93, 0, 0.03, 0.08, 0.03); },
    pear: () => { add(pear, m, 0, 0, 0); add(tube, brown, 0, 0.7, 0, 0.025, 0.12, 0.025); },
    berry: () => [-0.2, 0.2, 0].forEach((x, i) => { const z = i === 2 ? 0.2 : 0; add(cone, m, x, 0.18, z, 0.17, 0.34, 0.17, Math.PI); add(sphere, green, x, 0.36, z, 0.13, 0.04, 0.13); }),
    banana: () => [-0.18, 0, 0.18].forEach(z => add(arc, m, 0, 0.5, z, 0.4, 0.4, 0.4, 0, Math.PI + 0.57)),
    grape: () => { for (let r = 0; r < 4; r++) for (let i = 0; i <= r + 1; i++) add(sphere, m, (i - (r + 1) / 2) * 0.17, 0.12 + r * 0.14, (i % 2) * 0.1, 0.1); },
    long: () => [0, 0.22].forEach(z => add(sphere, m, 0, 0.13, z - 0.1, 0.42, 0.12, 0.12)),
    carrot: () => [0, 0.22].forEach(z => { add(cone, m, 0, 0.12, z - 0.1, 0.11, 0.7, 0.11, 0, -Math.PI / 2); add(sphere, green, -0.4, 0.12, z - 0.1, 0.12, 0.06, 0.06); }),
    bottle: () => { add(bottle, m, 0, 0, 0); add(tube, black, 0, 0.93, 0, 0.1, 0.07, 0.1); },
    jar: () => { add(tube, m, 0, 0.3, 0, 0.27, 0.6, 0.27); add(tube, steel, 0, 0.64, 0, 0.28, 0.08, 0.28); },
    box: () => add(cube, m, 0, 0.42, 0, 0.62, 0.84, 0.35),
    book: () => { add(cube, m, 0, 0.4, 0, 0.6, 0.8, 0.14); add(cube, white, 0.03, 0.4, 0, 0.58, 0.76, 0.11); },
    sack: () => add(sack, m, 0, 0, 0),
    meat: () => { add(cube, white, 0, 0.04, 0, 0.85, 0.08, 0.65); add(sphere, m, 0, 0.18, 0, 0.35, 0.15, 0.25); add(sphere, white, 0.12, 0.29, 0.04, 0.11, 0.02, 0.05); },
    sausage: () => [-0.15, 0.15].forEach(z => add(sphere, m, 0, 0.14, z, 0.43, 0.13, 0.13)),
    bread: () => { add(sphere, m, 0, 0.14, 0, 0.43, 0.14, 0.43); add(ring, m, 0, 0.24, 0, 0.27, 0.27, 0.27, Math.PI / 2); },
    car: () => { add(cube, m, 0, 0.24, 0, 0.8, 0.2, 0.42); add(cube, m, -0.04, 0.43, 0, 0.42, 0.2, 0.38); [-0.25, 0.25].forEach(x => [-0.22, 0.22].forEach(z => add(tube, black, x, 0.12, z, 0.12, 0.08, 0.12, Math.PI / 2))); },
    bear: () => { add(sphere, m, 0, 0.28, 0, 0.27); add(sphere, m, 0, 0.68, 0, 0.2); [-0.15, 0.15].forEach(x => { add(sphere, m, x, 0.85, 0, 0.08); add(sphere, m, x * 1.8, 0.12, 0.12, 0.12); add(sphere, black, x / 2, 0.72, 0.19, 0.025); }); },
    shirt: () => { add(cube, m, 0, 0.38, 0, 0.45, 0.7, 0.16); [-1, 1].forEach(k => add(cube, m, k * 0.31, 0.57, 0, 0.18, 0.34, 0.15, 0, k * 0.6)); add(ring, white, 0, 0.74, 0, 0.1); },
    pants: () => { add(cube, m, 0, 0.74, 0, 0.5, 0.18, 0.18); [-0.14, 0.14].forEach(x => add(cube, m, x, 0.34, 0, 0.21, 0.66, 0.17)); },
    cap: () => { add(sphere, m, 0, 0.15, 0, 0.3, 0.25, 0.3); add(cube, m, 0, 0.12, 0.34, 0.38, 0.04, 0.26); },
    bulb: () => { add(sphere, m, 0, 0.5, 0, 0.23); add(tube, steel, 0, 0.17, 0, 0.12, 0.3, 0.12); },
    candle: () => [-0.2, 0.2].forEach(x => { add(tube, m, x, 0.3, 0, 0.09, 0.6, 0.09); add(cone, glow, x, 0.7, 0, 0.05, 0.16, 0.05); }),
    cloth: () => [0.07, 0.2, 0.33].forEach(y => add(cube, m, 0, y, 0, 0.8, 0.11, 0.55)),
    cord: () => { [0.06, 0.13].forEach(y => add(ring, black, 0, y, 0, 0.3, 0.3, 0.3, Math.PI / 2)); add(cube, m, 0, 0.26, 0, 0.7, 0.14, 0.2); [-0.2, 0, 0.2].forEach(x => add(tube, black, x, 0.34, 0, 0.065, 0.02, 0.065)); },
    heater: () => { for (let x = -0.3; x <= 0.31; x += 0.15) add(cube, m, x, 0.45, 0, 0.11, 0.75, 0.22); add(cube, black, 0, 0.04, 0, 0.8, 0.08, 0.3); },
    kettle: () => { add(sphere, m, 0, 0.3, 0, 0.32, 0.3, 0.32); add(tube, m, 0.38, 0.4, 0, 0.05, 0.35, 0.05, 0, -0.9); add(arc, black, -0.12, 0.55, 0, 0.22); add(sphere, black, 0, 0.62, 0, 0.06); },
    pot: () => { add(tube, m, 0, 0.25, 0, 0.36, 0.5, 0.36); add(tube, steel, 0, 0.53, 0, 0.38, 0.05, 0.38); add(sphere, black, 0, 0.6, 0, 0.07); [-0.4, 0.4].forEach(x => add(cube, black, x, 0.42, 0, 0.12, 0.05, 0.18)); },
    qozon: () => { m.side = THREE.DoubleSide; add(bowl, m, 0, 0, 0); add(ring, m, 0, 0.45, 0, 0.43, 0.43, 0.2, Math.PI / 2); },
    plate: () => { m.side = THREE.DoubleSide; [0, 0.07, 0.14, 0.21].forEach(y => add(dish, m, 0, y, 0)); },
    pencil: () => [-0.18, 0, 0.18].forEach(x => { add(tube, m, x, 0.36, 0, 0.045, 0.65, 0.045); add(cone, brown, x, 0.75, 0, 0.045, 0.13, 0.045); }),
    stapler: () => { add(cube, black, 0, 0.07, 0, 0.7, 0.1, 0.2); add(cube, m, 0, 0.23, 0, 0.72, 0.13, 0.2, 0, 0.12); },
    spoon: () => [-0.2, 0.2].forEach(x => { add(cube, m, x, 0.32, 0, 0.06, 0.62, 0.03); add(sphere, m, x, 0.74, 0, 0.11, 0.16, 0.04); }),
    fork: () => [-0.2, 0.2].forEach(x => { add(cube, m, x, 0.32, 0, 0.06, 0.62, 0.03); add(cube, m, x, 0.64, 0, 0.18, 0.05, 0.03); [-0.07, 0, 0.07].forEach(d => add(cube, m, x + d, 0.76, 0, 0.03, 0.22, 0.03)); })
  };
  MODELS[s]();
  return g;
}
DEPTS.forEach(d => d.items.forEach(item => { item.model = build(item); }));
function product(item, x, y, z, parent = scene) {
  const o = item.model.clone();
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function person(x, z, shirt, parent = new THREE.Group()) {
  [-0.28, 0.28].forEach(dx => box(0.4, 1.5, 0.45, 0x263238, dx, 0.75, 0, parent));
  box(1.1, 1.5, 0.6, shirt, 0, 2.25, 0, parent);
  [-0.72, 0.72].forEach(dx => box(0.25, 1.4, 0.3, shirt, dx, 2.25, 0, parent));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), new THREE.MeshLambertMaterial({ color: 0xe8b48f }));
  head.position.y = 3.45; parent.add(head);
  [-0.15, 0.15].forEach(dx => box(0.08, 0.08, 0.05, 0x111111, dx, 3.52, 0.43, parent));
  box(0.7, 0.25, 0.7, 0x2b1d14, 0, 3.85, 0, parent);
  parent.position.set(x, 0, z);
  scene.add(parent);
  return parent;
}
for (let i = 0; i < 24; i++) {
  const dep = DEPTS[i % DEPTS.length];
  const x = (i % 4) * 20 - 30, z = Math.floor(i / 4) * 14 - 45;
  solids.push({ name: dep.name, color: dep.color, items: dep.items, x, z, w: 11, d: 3 });
  box(11, 0.4, 3, 0x59636b, x, 0.2, z);
  box(11, 4.4, 0.3, 0x8d979e, x, 2.2, z);
  [1, 2.3, 3.6].forEach((y, level) => {
    box(11, 0.12, 3, 0xd5d9dc, x, y, z);
    for (let k = 0; k < 10; k++) [-0.9, 0.9].forEach(side => product(dep.items[Math.floor((k + level * 10) / 3) % dep.items.length], x - 4.9 + k * 1.09, y + 0.06, z + side));
  });
  sign(dep.name, x, 5.8, z);
  if (i % 5 === 0) person(x + 7, z + 1, 0x0f8a52);
}
const desk = { x: -9, z: 44, w: 8, d: 2 };
solids.push(desk);
box(8, 2, 2, 0x0f8a52, desk.x, 1, desk.z);
box(1.2, 0.9, 0.8, 0x222222, desk.x - 2, 2.45, desk.z);
sign('Kassa', desk.x, 6, desk.z);

const client = person(0, 0, 0x2d6cdf);
client.rotation.y = Math.PI;
client.visible = false;
const cashier = person(desk.x + 1, desk.z - 2.2, 0xc0392b);

// Savatcha: kamera bilan birga yuradi
const trolley = new THREE.Group();
camera.add(trolley);
scene.add(camera);
let limit = 10;
function makeTrolley(w) {
  const metal = 0x9aa5ad;
  box(w, 0.04, 0.8, metal, 0, -0.35, 0, trolley);
  [-0.4, 0.4].forEach(z => [-0.15, 0.1].forEach(y => box(w, 0.035, 0.035, metal, 0, y, z, trolley)));
  [-w / 2, w / 2].forEach(x => { [-0.15, 0.1].forEach(y => box(0.035, 0.035, 0.8, metal, x, y, 0, trolley)); [-0.4, 0.4].forEach(z => box(0.035, 0.45, 0.035, metal, x, -0.12, z, trolley)); });
  box(w, 0.07, 0.07, 0xc0392b, 0, 0.14, 0.42, trolley);
  trolley.position.set(0, -1.05, -1.8);
}
const goods = new THREE.Group();
trolley.add(goods);
function fillTrolley() {
  goods.clear();
  const cols = limit > 10 ? 5 : 3;
  cart.forEach((item, i) => product(item, (i % cols - (cols - 1) / 2) * 0.26, -0.33 + Math.floor(i / (cols * 2)) * 0.2, Math.floor(i / cols) % 2 * 0.3 - 0.15, goods).scale.setScalar(0.28));
}

let role = null, yaw = 0, pitch = 0, wallet = 500000, cart = [], zone = null;
let order = [], scanned = 0, paid = 0, earned = 0, served = 0;

const panel = html => { $('panel').hidden = !html; $('panel').innerHTML = html; };
const status = () => { fillTrolley(); $('top').textContent = role === 'buyer' ? `Hamyon: ${money(wallet)} | Savatda: ${cart.length}/${limit}` : `Mijozlar: ${served} | Tushum: ${money(earned)}`; };
const cartHtml = () => `<h3>Savat: ${money(sum(cart))}</h3>${cart.map((x, i) => `<div class="item">${x.n}<button data-del="${i}">Olib tashlash</button></div>`).join('')}`;

function buyerPanel(message = '') {
  status();
  if (!zone) return panel(cart.length ? cartHtml() + '<p>To‘lash uchun kassaga boring.</p>' : message);
  if (zone === desk) return panel(`<h2>Kassa</h2><p>${message}</p>${cartHtml()}<button data-pay ${cart.length ? '' : 'disabled'}>To‘lash</button><button data-top>Hamyonni to‘ldirish</button>`);
  panel(`<h2>${zone.name}</h2><p>${message}</p>${zone.items.map((x, i) => `<div class="item"><span>${x.n}<br>${money(x.p)}</span><button data-add="${i}">Savatga</button></div>`).join('')}${cartHtml()}`);
}

function newClient() {
  const all = DEPTS.flatMap(d => d.items);
  order = Array.from({ length: 2 + Math.random() * 4 | 0 }, () => all[Math.random() * all.length | 0]);
  scanned = 0;
  paid = Math.ceil((sum(order) + 1) / 50000) * 50000;
  client.position.set(14, 0, desk.z + 3);
  client.visible = true;
  sellerPanel();
}
function sellerPanel(message = '') {
  status();
  const done = scanned === order.length;
  panel(`<h2>Mijoz xaridi</h2>${order.map((x, i) => `<div class="item">${x.n}: ${money(x.p)}<button data-scan ${i === scanned ? '' : 'disabled'}>${i < scanned ? '✓' : 'Skanerlash'}</button></div>`).join('')}
  <h3>Jami: ${money(sum(order.slice(0, scanned)))}</h3>${done ? `<p>Mijoz ${money(paid)} berdi. Qaytim qancha?</p><input id="change" type="number" aria-label="Qaytim"><button data-change>Qaytim berish</button>` : ''}<p>${message}</p>`);
}

$('panel').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('scan' in d) { scanned++; return sellerPanel(); }
  if ('change' in d) {
    if (+$('change').value !== paid - sum(order)) return sellerPanel('Qaytim noto‘g‘ri, qayta hisoblang.');
    earned += sum(order); served++;
    return newClient();
  }
  if ('add' in d) {
    if (cart.length >= limit) return buyerPanel('Savatcha to‘ldi.');
    cart.push(zone.items[d.add]);
  }
  if ('del' in d) cart.splice(+d.del, 1);
  if ('top' in d) wallet += 500000;
  if ('pay' in d) {
    const total = sum(cart);
    if (total > wallet) return buyerPanel('Pul yetmaydi.');
    wallet -= total;
    const count = cart.length;
    cart = [];
    return buyerPanel(`Chek: ${count} ta mahsulot, ${money(total)}. Xaridingiz uchun rahmat!`);
  }
  buyerPanel();
});

$('start').addEventListener('click', e => {
  role = e.target.dataset.role;
  if (!role) return;
  $('start').hidden = true;
  $('start').style.display = 'none';
  if (role === 'buyer') {
    limit = +e.target.dataset.size;
    makeTrolley(limit > 10 ? 1.4 : 0.85);
  }
  if (role === 'buyer') return buyerPanel('<p>Rastaga yaqinlashing.</p>');
  cashier.visible = false;
  camera.position.set(desk.x, 4.2, desk.z - 5);
  yaw = Math.PI; pitch = -0.1;
  $('pad').style.display = $('map').style.display = 'none';
  newClient();
});

const keys = {};
addEventListener('keydown', e => { if (e.target.tagName !== 'INPUT') keys[e.code] = true; });
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => Object.keys(keys).forEach(k => { keys[k] = false; }));
document.querySelectorAll('[data-k]').forEach(b => {
  b.addEventListener('pointerdown', () => { keys[b.dataset.k] = true; });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => b.addEventListener(t, () => { keys[b.dataset.k] = false; }));
});
let drag = null;
renderer.domElement.addEventListener('pointerdown', e => { drag = e; });
addEventListener('pointerup', () => { drag = null; });
addEventListener('pointermove', e => {
  if (!drag || role !== 'buyer') return;
  yaw += (e.clientX - drag.clientX) * 0.005;
  pitch = Math.max(-1, Math.min(1, pitch + (e.clientY - drag.clientY) * 0.004));
  drag = e;
});
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

const near = (o, x, z, r) => Math.abs(x - o.x) < o.w / 2 + r && Math.abs(z - o.z) < o.d / 2 + r;
const map = $('map').getContext('2d');
function drawMap() {
  map.clearRect(0, 0, 150, 200);
  solids.forEach(o => { map.fillStyle = o === desk ? '#0f8a52' : '#' + o.color.toString(16).padStart(6, '0'); map.fillRect((o.x - o.w / 2 + 45) * 1.6, (o.z - o.d / 2 + 55) * 1.6, o.w * 1.6, o.d * 1.6); });
  map.fillStyle = '#000';
  map.beginPath(); map.arc((camera.position.x + 45) * 1.6, (camera.position.z + 55) * 1.6, 5, 0, 7); map.fill();
}

const clock = new THREE.Clock();
(function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (role === 'buyer') {
    yaw += ((keys.KeyA || keys.ArrowLeft ? 1 : 0) - (keys.KeyD || keys.ArrowRight ? 1 : 0)) * 2 * dt;
    const step = ((keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0)) * 12 * dt;
    const p = camera.position;
    const x = Math.max(-43.5, Math.min(43.5, p.x - Math.sin(yaw) * step));
    const z = Math.max(-53.5, Math.min(53.5, p.z - Math.cos(yaw) * step));
    if (!solids.some(o => near(o, x, p.z, 0.8))) p.x = x;
    if (!solids.some(o => near(o, p.x, z, 0.8))) p.z = z;
    const now = solids.find(o => near(o, p.x, p.z, 3)) || null;
    if (now !== zone) { zone = now; buyerPanel(); }
    drawMap();
  }
  if (client.visible) client.position.x = Math.max(desk.x, client.position.x - 14 * dt);
  camera.rotation.set(pitch, yaw, 0);
  renderer.render(scene, camera);
})();

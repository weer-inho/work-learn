import { esc } from './util.js';

const SPRITE = [
  '...HHHH...',
  '..HHHHHH..',
  '..HSSSSH..',
  '..SESSES..',
  '..SSSSSS..',
  '...SMMS...',
  '..TTTTTTB.',
  '.TTTTTTTBB',
  '.STTTTTTBB',
  '.S.TTTT.B.',
  'LLL.TTTT..',
  'LLL.JJJJ..',
  '....J..J..',
  '...KK..KK.',
];
const COLORS = { H: '#3b2a20', S: '#f1c27d', E: '#1d1d1d', M: '#c96a5a', T: '#1d9e75', B: '#8a5a2b', L: '#9aa4ad', J: '#2f4f8f', K: '#222' };

export function heroSvg(px = 4) {
  let r = '';
  SPRITE.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (COLORS[c]) r += `<rect x="${x * px}" y="${y * px}" width="${px}" height="${px}" fill="${COLORS[c]}"/>`;
    });
  });
  return r;
}

const W = 360;
const STEP = 96;
const BANNER = 70;
const XS = [70, 180, 290, 180];

export function layout(worlds) {
  const nodes = [];
  const banners = [];
  let y = 30;
  let k = 0;
  worlds.forEach((w) => {
    banners.push({ world: w, y });
    y += BANNER;
    w.levels.forEach((lv) => {
      nodes.push({ level: lv, world: w, x: XS[k % XS.length], y: y + 20 });
      y += STEP;
      k++;
    });
    y += 10;
  });
  return { nodes, banners, height: y + 30 };
}

function rnd(seed) {
  let x = seed;
  return () => {
    x = (x * 1103515245 + 12345) % 2147483648;
    return x / 2147483648;
  };
}

function decor(height) {
  const r = rnd(42);
  let s = '';
  for (let i = 0; i < height / 22; i++) {
    const x = Math.floor(r() * (W - 24)) + 4;
    const y = Math.floor(r() * (height - 20)) + 10;
    const kind = r();
    if (kind < 0.45) {
      s += `<rect x="${x}" y="${y}" width="4" height="4" class="m-grass"/><rect x="${x + 6}" y="${y + 2}" width="4" height="4" class="m-grass"/>`;
    } else if (kind < 0.7) {
      s += `<rect x="${x + 4}" y="${y}" width="12" height="12" class="m-tree"/><rect x="${x}" y="${y + 4}" width="20" height="8" class="m-tree"/><rect x="${x + 8}" y="${y + 12}" width="4" height="6" class="m-trunk"/>`;
    } else if (kind < 0.85) {
      s += `<rect x="${x}" y="${y}" width="4" height="4" class="m-flower"/>`;
    } else {
      s += `<rect x="${x}" y="${y}" width="16" height="6" class="m-rock"/><rect x="${x + 4}" y="${y - 4}" width="8" height="4" class="m-rock"/>`;
    }
  }
  return s;
}

export function renderMap(worlds, levelStatus, targetId) {
  const { nodes, banners, height } = layout(worlds);
  let path = '';
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    path += `<path d="M${a.x} ${a.y} L${a.x} ${(a.y + b.y) / 2} L${b.x} ${(a.y + b.y) / 2} L${b.x} ${b.y}" class="m-path"/>`;
  }
  let ban = '';
  banners.forEach(({ world, y }) => {
    ban += `<g><rect x="20" y="${y}" width="${W - 40}" height="44" class="m-banner"/><rect x="20" y="${y + 40}" width="${W - 40}" height="4" class="m-banner-edge"/><text x="${W / 2}" y="${y + 22}" class="m-banner-t">${esc(world.title)}</text></g>`;
  });
  let nd = '';
  let target = null;
  nodes.forEach((n, i) => {
    const st = levelStatus(n.level);
    if (n.level.id === targetId) target = n;
    const cls = st.done ? 'done' : st.started ? 'started' : 'new';
    nd += `<g class="m-node ${cls}${n.level.id === targetId ? ' target' : ''}" data-level="${esc(n.level.id)}" transform="translate(${n.x} ${n.y})">
      <rect x="-30" y="-30" width="60" height="60" fill="transparent"/>
      <rect x="-20" y="-14" width="40" height="28" class="m-tile"/>
      <rect x="-20" y="10" width="40" height="4" class="m-tile-edge"/>
      <text y="4" class="m-num">${i + 1}</text>
      ${st.done ? '<rect x="12" y="-30" width="3" height="18" class="m-pole"/><rect x="15" y="-30" width="11" height="8" class="m-flag"/>' : ''}
      <text y="${n.x > 250 ? 32 : 32}" class="m-label">${esc(n.level.short || n.level.title)}</text>
      ${st.total ? `<text y="46" class="m-count">${st.doneCount}/${st.total}</text>` : ''}
    </g>`;
  });
  const hx = target ? target.x - 20 : -100;
  const hy = target ? target.y - 76 : -100;
  return {
    svg: `<svg class="map" viewBox="0 0 ${W} ${height}" width="100%" shape-rendering="crispEdges" role="img" aria-label="Карта уровней">
      <rect width="${W}" height="${height}" class="m-bg"/>
      ${decor(height)}
      ${path}
      ${ban}
      ${nd}
      <g id="hero" class="hero" style="transform: translate(${hx}px, ${hy}px)"><g class="hero-bob">${heroSvg(4)}</g></g>
    </svg>`,
    target,
  };
}

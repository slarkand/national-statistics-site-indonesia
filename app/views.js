// Views for Indonesia by the Numbers. Each view returns { html, mount }:
// html is the page markup; mount() draws the canvas charts after insertion.
import { DATA } from './data.js';

const NAVY = '#123f63';
const NAVY_D = '#0c2d4d';
const RED = '#b3122e';
const TEAL = '#0e7a6d';
const GOLD = '#c08a00';
const GREY = '#8fa3b3';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export function fmtNum(n, digits = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
function fmtInt(n) { return n.toLocaleString('en-US'); }

function sourceNote(text) {
  return `<p class="source-note"><strong>Source:</strong> ${esc(text)}</p>`;
}

/* ---------------- canvas helpers ---------------- */
function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const h = heightCss || 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.height = h + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}
function axes(ctx, w, h, pad) {
  ctx.strokeStyle = '#d9e1e8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.lineTo(w - pad.r, h - pad.b);
  ctx.stroke();
}
export function barChart(id, data, opts = {}) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 260);
  const pad = { t: 14, r: 12, b: 28, l: 40 };
  const vals = data.map((d) => d.value);
  let min = Math.min(0, ...vals);
  let max = Math.max(...vals);
  if (max === min) max = min + 1;
  const range = max - min;
  max = max + range * 0.12;
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  const n = data.length;
  const slot = innerW / n;
  const bw = Math.min(46, slot * 0.62);
  axes(ctx, w, h, pad);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5a6b7a';
  ctx.textAlign = 'right';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const y = pad.t + innerH - ((v - min) / (max - min)) * innerH;
    ctx.fillText(opts.fmt ? opts.fmt(v) : fmtNum(v, v % 1 ? 1 : 0), pad.l - 6, y + 4);
    ctx.strokeStyle = '#eef2f5';
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
  }
  data.forEach((d, i) => {
    const x = pad.l + slot * i + (slot - bw) / 2;
    const y0 = pad.t + innerH - ((0 - min) / (max - min)) * innerH;
    const y1 = pad.t + innerH - ((d.value - min) / (max - min)) * innerH;
    ctx.fillStyle = d.value < 0 ? RED : (opts.color || NAVY);
    const top = Math.min(y0, y1);
    const bh = Math.abs(y0 - y1);
    ctx.fillRect(x, top, bw, Math.max(1, bh));
    ctx.fillStyle = '#1c2733';
    ctx.textAlign = 'center';
    ctx.font = 'bold 11.5px system-ui, sans-serif';
    ctx.fillText(opts.fmt ? opts.fmt(d.value) : fmtNum(d.value, d.value % 1 ? 1 : 0), x + bw / 2, top - 5);
    ctx.fillStyle = '#5a6b7a';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(d.label, x + bw / 2, h - 10);
  });
}
export function lineChart(id, data, opts = {}) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 260);
  const pad = { t: 16, r: 14, b: 28, l: 44 };
  const vals = data.map((d) => d.value);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  const padV = (max - min) * 0.18 || 1;
  min -= padV; max += padV;
  const innerW = w - pad.l - pad.r;
  const innerH = h - pad.t - pad.b;
  axes(ctx, w, h, pad);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5a6b7a';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const y = pad.t + innerH - ((v - min) / (max - min)) * innerH;
    ctx.fillText(opts.fmt ? opts.fmt(v) : fmtNum(v, 1), pad.l - 6, y + 4);
    ctx.strokeStyle = '#eef2f5';
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
  }
  const pts = data.map((d, i) => ({
    x: pad.l + (innerW * i) / (data.length - 1),
    y: pad.t + innerH - ((d.value - min) / (max - min)) * innerH,
    label: d.label, value: d.value,
  }));
  ctx.strokeStyle = opts.color || RED;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  pts.forEach((p) => {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = opts.color || RED;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1c2733';
    ctx.textAlign = 'center';
    ctx.font = 'bold 11.5px system-ui, sans-serif';
    ctx.fillText(opts.fmt ? opts.fmt(p.value) : fmtNum(p.value, 1), p.x, p.y - 10);
    ctx.fillStyle = '#5a6b7a';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(p.label, p.x, h - 10);
  });
}
export function donutChart(id, segments, opts = {}) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const { ctx, w, h } = setupCanvas(canvas, opts.height || 240);
  const cx = w / 2;
  const cy = h / 2;
  const R = Math.min(w, h) / 2 - 14;
  const r = R * 0.58;
  const colors = [NAVY, RED, TEAL, GOLD, '#5b7fa6', GREY];
  const total = segments.reduce((s, x) => s + x.value, 0);
  let a = -Math.PI / 2;
  segments.forEach((s, i) => {
    const frac = s.value / total;
    const a2 = a + frac * Math.PI * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, a, a2);
    ctx.closePath(); ctx.fill();
    a = a2;
  });
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = NAVY_D;
  ctx.textAlign = 'center';
  ctx.font = '800 22px system-ui, sans-serif';
  ctx.fillText(opts.centerTop || '', cx, cy - 2);
  ctx.fillStyle = '#5a6b7a';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(opts.centerBottom || '', cx, cy + 16);
}

/* ---------------- shared bits ---------------- */
function kpiCards(list) {
  return list.map((k) => `
    <div class="card kpi-card">
      <a href="${esc(k.href || '#/economy')}">
        <div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-value">${esc(k.value)}${k.unit ? ` <small>${esc(k.unit)}</small>` : ''}</div>
        <div class="kpi-year">${esc(k.year)}</div>
        ${k.trend ? `<div class="kpi-trend">${esc(k.trend)}</div>` : ''}
        ${k.note ? `<div class="kpi-note">${esc(k.note)}</div>` : ''}
      </a>
    </div>`).join('');
}
function barRows(items, maxVal, colorClass) {
  return items.map((it) => `
    <div class="bar-row">
      <span>${esc(it.name)}</span>
      <span class="bar-track"><span class="bar-fill ${colorClass || ''}" style="display:block;width:${Math.max(1.5, (it.value / maxVal) * 100)}%"></span></span>
      <span class="bar-val">${esc(it.text)}</span>
    </div>`).join('');
}

/* ---------------- HOME ---------------- */
export function viewHome() {
  const ind = DATA.indicators;
  const top5 = [...DATA.provinces].sort((a, b) => b.population - a.population).slice(0, 5);
  const html = `
  <div class="page-head">
    <h2>Indonesia at a glance</h2>
    <p>The world's fourth most populous country and Southeast Asia's largest economy — 281.6 million people across 38 provinces and more than 17,000 islands.</p>
    ${sourceNote('Statistics Indonesia (BPS), 2024 releases. Figures updated November 2026.')}
  </div>
  <div class="grid kpi">
    ${kpiCards([
      { ...ind[0], href: '#/population' },
      { ...ind[1], href: '#/economy' },
      { ...ind[3], href: '#/economy' },
      { ...ind[4], href: '#/economy' },
    ])}
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h3>Real GDP growth, % per year <span class="sub">BPS national accounts — the economy grew 5.03% in 2024</span></h3>
      <canvas id="ch-gdp" class="chart" role="img" aria-label="Bar chart of real GDP growth 2019 to 2024"></canvas>
      <div class="chart-legend"><span><span class="swatch" style="background:${NAVY}"></span>Growth</span><span><span class="swatch" style="background:${RED}"></span>Contraction (2020)</span></div>
    </div>
    <div class="card">
      <h3>Where Indonesians live <span class="sub">Share of population by island group, 2024 (BPS)</span></h3>
      <canvas id="ch-islands" class="chart short" role="img" aria-label="Donut chart of population by island group"></canvas>
      <div class="chart-legend">${DATA.populationByIsland.map((s, i) => `<span><span class="swatch" style="background:${[NAVY, RED, TEAL, GOLD, '#5b7fa6', GREY][i]}"></span>${esc(s.island)} ${s.share}%</span>`).join('')}</div>
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h3>Largest provinces by population <span class="sub">BPS official estimate, 2024 — millions of people</span></h3>
      ${barRows(top5.map((p) => ({ name: p.name, value: p.population, text: fmtNum(p.population, 1) + 'M' })), 50.3)}
      <p style="margin-top:10px"><a href="#/provinces">See all 38 provinces &rarr;</a></p>
    </div>
    <div class="card">
      <h3>More key figures</h3>
      <ul class="fact-list">
        <li><span class="fl">Poverty rate (Mar 2024)</span><span class="fv">9.03% <small>25.22 million people</small></span></li>
        <li><span class="fl">Human Development Index (2024)</span><span class="fv">75.02 <small>up 0.63 points on 2023</small></span></li>
        <li><span class="fl">Life expectancy (2024)</span><span class="fv">74.15 years <small>women 76.0, men 72.4</small></span></li>
        <li><span class="fl">Labour force (Aug 2024)</span><span class="fv">152.1 million <small>participation rate 70.6%</small></span></li>
        <li><span class="fl">Exports (2024)</span><span class="fv">US$ 264.7 billion <small>trade surplus US$ 31.0 billion</small></span></li>
        <li><span class="fl">Land area</span><span class="fv">1,904,569 km² <small>17,000+ islands</small></span></li>
      </ul>
    </div>
  </div>
  <div class="grid three" style="margin-top:16px">
    <div class="card">
      <h3>Population</h3>
      <p>281.6 million people in 2024, growing about 0.8% a year. Java holds 55.8% of everyone — West Java alone has 50.3 million residents.</p>
      <p><a href="#/population">Population in detail &rarr;</a></p>
    </div>
    <div class="card">
      <h3>Economy</h3>
      <p>GDP of US$ 1.40 trillion in 2024, the 16th largest in the world. Manufacturing is the biggest sector at 18.7% of GDP.</p>
      <p><a href="#/economy">Economy in detail &rarr;</a></p>
    </div>
    <div class="card">
      <h3>Provinces</h3>
      <p>38 provinces since 2022, when four new provinces were created in Papua. Compare population, area and regional GDP — and open any province for its profile.</p>
      <p><a href="#/provinces">Browse the provinces &rarr;</a></p>
    </div>
  </div>`;
  return {
    html,
    mount() {
      barChart('ch-gdp', DATA.gdpGrowth.map((d) => ({ label: d.year, value: d.value })), { fmt: (v) => fmtNum(v, 2) + '%' });
      donutChart('ch-islands', DATA.populationByIsland.map((s) => ({ label: s.island, value: s.share })), { centerTop: '281.6M', centerBottom: 'people, 2024' });
    },
  };
}

/* ---------------- POPULATION ---------------- */
export function viewPopulation() {
  const html = `
  <div class="page-head">
    <h2>Population</h2>
    <p>Indonesia is the world's fourth most populous country. The 2020 Census counted 270.2 million people; the BPS estimate for 2024 is 281.6 million, and the mid-2025 projection is 284.4 million.</p>
    ${sourceNote('Statistics Indonesia (BPS) — Population Census 2020, official population estimates 2024, and the 2025 Intercensal Population Survey (SUPAS).')}
  </div>
  <div class="grid kpi">
    ${kpiCards([
      { label: 'Population 2024', value: '281.6', unit: 'million', year: 'BPS estimate', trend: '+0.81% a year', note: '2020 Census: 270.2 million', href: '#/population' },
      { label: 'Population density', value: '149', unit: '/ km²', year: '2024', trend: 'Jakarta: 16,700 / km²', note: 'Most densely settled island: Java', href: '#/population' },
      { label: 'Total fertility rate', value: '2.13', unit: '', year: '2025 SUPAS', trend: 'Near replacement level (2.1)', note: 'Down from 2.43 in the 2010 Census', href: '#/population' },
      { label: 'Urban population', value: '58.8', unit: '%', year: '2024', trend: 'Rising about 0.5 points a year', note: 'Java is the most urbanised island', href: '#/population' },
    ])}
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h3>Age structure, 2024 <span class="sub">Share of the population — a young country, still in its demographic dividend</span></h3>
      ${barRows(DATA.ageStructure.map((a) => ({ name: a.group, value: a.share, text: a.share + '%' })), 68.1, 'teal')}
      <p style="margin-top:10px">More than two in three Indonesians are of working age (15–64). The median age is about 30 years, and the dependency ratio is roughly 47 dependants per 100 working-age people.</p>
    </div>
    <div class="card">
      <h3>Population by island group <span class="sub">Share of the 2024 population (BPS)</span></h3>
      <canvas id="ch-islands2" class="chart short" role="img" aria-label="Donut chart of population by island group"></canvas>
      <div class="chart-legend">${DATA.populationByIsland.map((s, i) => `<span><span class="swatch" style="background:${[NAVY, RED, TEAL, GOLD, '#5b7fa6', GREY][i]}"></span>${esc(s.island)} — ${esc(s.note)}</span>`).join('')}</div>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Population facts</h3>
    <div class="grid two">
      <ul class="fact-list">
        ${DATA.populationFacts.slice(0, 4).map((f) => `<li><span class="fl">${esc(f.label)}</span><span class="fv">${esc(f.value)} <small>${esc(f.note)}</small></span></li>`).join('')}
      </ul>
      <ul class="fact-list">
        ${DATA.populationFacts.slice(4).map((f) => `<li><span class="fl">${esc(f.label)}</span><span class="fv">${esc(f.value)} <small>${esc(f.note)}</small></span></li>`).join('')}
      </ul>
    </div>
  </div>
  <div class="callout" style="margin-top:16px">
    <strong>Two different population counts.</strong> BPS runs the census every ten years and
    publishes projections in between (281.6 million for 2024). The civil registry
    (Dukcapil) counts registered residents and reported 288.3 million at the end of
    2025. The figures differ because they measure different things — people actually
    living in each place versus people registered there.
  </div>`;
  return {
    html,
    mount() {
      donutChart('ch-islands2', DATA.populationByIsland.map((s) => ({ label: s.island, value: s.share })), { centerTop: '281.6M', centerBottom: 'people, 2024' });
    },
  };
}

/* ---------------- ECONOMY ---------------- */
export function viewEconomy() {
  const html = `
  <div class="page-head">
    <h2>Economy</h2>
    <p>Southeast Asia's largest economy grew 5.03% in 2024 to US$ 1.40 trillion. Inflation fell to 1.57%, unemployment to 4.91%, and the poverty rate to 9.03% — all the lowest readings in years.</p>
    ${sourceNote('Statistics Indonesia (BPS) — national accounts, CPI, Sakernas labour survey and poverty statistics, 2024.')}
  </div>
  <div class="grid kpi">
    ${kpiCards([
      { ...DATA.indicators[1], href: '#/economy' },
      { ...DATA.indicators[2], href: '#/economy' },
      { ...DATA.indicators[3], href: '#/economy' },
      { ...DATA.indicators[4], href: '#/economy' },
    ])}
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h3>Real GDP growth, % per year <span class="sub">BPS — the 2020 pandemic contraction, then five years of 5% growth</span></h3>
      <canvas id="ch-gdp2" class="chart" role="img" aria-label="Bar chart of real GDP growth 2019 to 2024"></canvas>
    </div>
    <div class="card">
      <h3>Inflation (CPI), % year on year <span class="sub">BPS, December readings — 2024 was the lowest since 2019</span></h3>
      <canvas id="ch-inf" class="chart" role="img" aria-label="Line chart of inflation 2019 to 2024"></canvas>
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h3>GDP by sector, % of GDP in 2024 <span class="sub">BPS — manufacturing is the largest single sector</span></h3>
      ${barRows(DATA.gdpSectors.map((s) => ({ name: s.name, value: s.share, text: fmtNum(s.share, 1) + '%' })), 18.7, 'red')}
      <p style="margin-top:10px">The ten sectors shown cover about 84% of GDP; the rest is trade in services, real estate, health, and other services.</p>
    </div>
    <div class="card">
      <h3>Unemployment &amp; poverty <span class="sub">Open unemployment rate (August) and poverty rate (March), % — BPS</span></h3>
      <canvas id="ch-unemp" class="chart" role="img" aria-label="Line chart of unemployment and poverty 2019 to 2024"></canvas>
      <div class="chart-legend">
        <span><span class="swatch" style="background:${RED}"></span>Unemployment (Aug)</span>
        <span><span class="swatch" style="background:${NAVY}"></span>Poverty (Mar)</span>
      </div>
      <p style="margin-top:8px">Unemployment peaked at 7.07% in August 2020 and has fallen every year since. Poverty peaked at 10.19% in 2020 and reached 9.03% in March 2024 — 25.22 million people — and 8.57% by September 2024.</p>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Foreign trade, US$ billion <span class="sub">BPS — exports and imports of goods, 2020–2024</span></h3>
    <canvas id="ch-trade" class="chart" role="img" aria-label="Bar chart of exports and imports 2020 to 2024"></canvas>
    <ul class="fact-list" style="margin-top:8px">
      ${DATA.tradeNotes.map((n) => `<li><span class="fl">${esc(n)}</span></li>`).join('')}
    </ul>
  </div>`;
  return {
    html,
    mount() {
      barChart('ch-gdp2', DATA.gdpGrowth.map((d) => ({ label: d.year, value: d.value })), { fmt: (v) => fmtNum(v, 2) + '%' });
      lineChart('ch-inf', DATA.inflation.map((d) => ({ label: d.year, value: d.value })), { fmt: (v) => fmtNum(v, 2) + '%' });
      // Unemployment + poverty on one chart: draw unemployment, then overlay poverty.
      lineChart('ch-unemp', DATA.unemployment.map((d) => ({ label: d.year, value: d.value })), { fmt: (v) => fmtNum(v, 2) + '%', color: RED });
      const canvas = document.getElementById('ch-unemp');
      if (canvas) {
        // Overlay the poverty line by drawing a second series on the same axes.
        const dpr = window.devicePixelRatio || 1;
        const ctx = canvas.getContext('2d');
        const w = canvas.clientWidth;
        const h = 260;
        const pad = { t: 16, r: 14, b: 28, l: 44 };
        const all = [...DATA.unemployment.map((d) => d.value), ...DATA.poverty.map((d) => d.value)];
        let min = Math.min(...all); let max = Math.max(...all);
        const padV = (max - min) * 0.18 || 1; min -= padV; max += padV;
        const innerW = w - pad.l - pad.r; const innerH = h - pad.t - pad.b;
        const pts = DATA.poverty.map((d, i) => ({
          x: pad.l + (innerW * i) / (DATA.poverty.length - 1),
          y: pad.t + innerH - ((d.value - min) / (max - min)) * innerH,
        }));
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.strokeStyle = NAVY; ctx.lineWidth = 2.5;
        ctx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();
        pts.forEach((p, i) => {
          ctx.fillStyle = '#fff'; ctx.strokeStyle = NAVY; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#1c2733'; ctx.textAlign = 'center';
          ctx.font = 'bold 11.5px system-ui, sans-serif';
          ctx.fillText(fmtNum(DATA.poverty[i].value, 2) + '%', p.x, p.y + 20);
        });
        ctx.restore();
      }
      // Trade: grouped bars (exports navy, imports red).
      const tc = document.getElementById('ch-trade');
      if (tc) {
        const dpr = window.devicePixelRatio || 1;
        const w = tc.clientWidth; const h = 260;
        tc.width = Math.round(w * dpr); tc.height = Math.round(h * dpr);
        tc.style.height = h + 'px';
        const ctx = tc.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const pad = { t: 16, r: 12, b: 28, l: 46 };
        const maxV = 320;
        const innerW = w - pad.l - pad.r; const innerH = h - pad.t - pad.b;
        ctx.strokeStyle = '#d9e1e8'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, h - pad.b); ctx.lineTo(w - pad.r, h - pad.b); ctx.stroke();
        ctx.font = '11px system-ui, sans-serif'; ctx.fillStyle = '#5a6b7a'; ctx.textAlign = 'right';
        for (let i = 0; i <= 4; i++) {
          const v = (maxV * i) / 4;
          const y = pad.t + innerH - (v / maxV) * innerH;
          ctx.fillText(fmtInt(v), pad.l - 6, y + 4);
          ctx.strokeStyle = '#eef2f5';
          ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        }
        const slot = innerW / DATA.trade.length;
        DATA.trade.forEach((d, i) => {
          const x0 = pad.l + slot * i + slot * 0.14;
          const bw = slot * 0.3;
          const eH = (d.exports / maxV) * innerH;
          const iH = (d.imports / maxV) * innerH;
          ctx.fillStyle = NAVY;
          ctx.fillRect(x0, pad.t + innerH - eH, bw, eH);
          ctx.fillStyle = RED;
          ctx.fillRect(x0 + bw + 3, pad.t + innerH - iH, bw, iH);
          ctx.fillStyle = '#1c2733'; ctx.textAlign = 'center';
          ctx.font = 'bold 11px system-ui, sans-serif';
          ctx.fillText(fmtInt(d.exports), x0 + bw / 2, pad.t + innerH - eH - 5);
          ctx.fillText(fmtInt(d.imports), x0 + bw * 1.5 + 3, pad.t + innerH - iH - 5);
          ctx.fillStyle = '#5a6b7a'; ctx.font = '11px system-ui, sans-serif';
          ctx.fillText(d.year, pad.l + slot * i + slot / 2, h - 10);
        });
        const lg = document.createElement('div');
        lg.className = 'chart-legend';
        lg.innerHTML = `<span><span class="swatch" style="background:${NAVY}"></span>Exports</span><span><span class="swatch" style="background:${RED}"></span>Imports</span>`;
        tc.insertAdjacentElement('afterend', lg);
      }
    },
  };
}

/* ---------------- PROVINCES ---------------- */
function provinceRow(p, totalPop, totalGrdp) {
  const density = p.population * 1e6 / p.area;
  return `<tr data-slug="${esc(p.slug)}">
    <td><span class="prov-name">${esc(p.name)}</span><br><span style="color:var(--muted);font-size:12.5px">Capital: ${esc(p.capital)}</span></td>
    <td>${esc(p.island)}</td>
    <td class="num">${fmtNum(p.population, 2)}</td>
    <td class="num">${fmtNum((p.population / totalPop) * 100, 1)}%</td>
    <td class="num">${fmtInt(p.area)}</td>
    <td class="num">${fmtInt(Math.round(density))}</td>
    <td class="num">${fmtInt(p.grdp)}</td>
  </tr>`;
}
export function viewProvinces() {
  const totalPop = DATA.provinces.reduce((s, p) => s + p.population, 0);
  const totalGrdp = DATA.provinces.reduce((s, p) => s + p.grdp, 0);
  const islands = [...new Set(DATA.provinces.map((p) => p.island))];
  const html = `
  <div class="page-head">
    <h2>All 38 provinces</h2>
    <p>Indonesia has 38 provinces — 36 provinces, the capital district of Jakarta, and the special region of Yogyakarta. Four new provinces were created in Papua in 2022. Click any row for a province profile. Population is the BPS 2024 estimate; GRDP is a rounded estimate from BPS regional accounts.</p>
    ${sourceNote('Statistics Indonesia (BPS) — population estimates 2024 and regional accounts (GRDP) 2024.')}
  </div>
  <div class="toolbar">
    <input type="search" id="prov-search" placeholder="Search a province or its capital…" aria-label="Search provinces">
    <select id="prov-island" aria-label="Filter by island group">
      <option value="">All island groups</option>
      ${islands.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join('')}
    </select>
    <span class="count" id="prov-count"></span>
  </div>
  <div class="table-wrap">
    <table class="data" id="prov-table">
      <thead><tr>
        <th><button data-sort="name">Province</button></th>
        <th><button data-sort="island">Island group</button></th>
        <th class="num"><button data-sort="population">Population (M)</button></th>
        <th class="num"><button data-sort="share">Share</button></th>
        <th class="num"><button data-sort="area">Area (km²)</button></th>
        <th class="num"><button data-sort="density">Density /km²</button></th>
        <th class="num"><button data-sort="grdp">GRDP (Rp T, approx.)</button></th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
    <div class="empty" id="prov-empty" hidden>No province matches that search.</div>
  </div>
  <p class="source-note" style="margin-top:10px">Totals: population ${fmtNum(totalPop, 1)} million; GRDP about Rp ${fmtInt(totalGrdp)} trillion (sum of rounded provincial estimates; national GDP 2024 was Rp 22,139 trillion).</p>`;
  return {
    html,
    mount() {
      const body = document.getElementById('prov-body');
      const empty = document.getElementById('prov-empty');
      const count = document.getElementById('prov-count');
      const search = document.getElementById('prov-search');
      const islandSel = document.getElementById('prov-island');
      let sortKey = 'population';
      let sortDir = -1;
      function densityOf(p) { return (p.population * 1e6) / p.area; }
      function render() {
        const q = (search.value || '').trim().toLowerCase();
        const isl = islandSel.value;
        let rows = DATA.provinces.filter((p) => {
          if (isl && p.island !== isl) return false;
          if (q && !(p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q))) return false;
          return true;
        });
        const key = sortKey;
        rows = [...rows].sort((a, b) => {
          let va; let vb;
          if (key === 'name' || key === 'island') { va = a[key]; vb = b[key]; return sortDir * va.localeCompare(vb); }
          if (key === 'share') { va = a.population; vb = b.population; }
          else if (key === 'density') { va = densityOf(a); vb = densityOf(b); }
          else { va = a[key]; vb = b[key]; }
          return sortDir * (va - vb);
        });
        body.innerHTML = rows.map((p) => provinceRow(p, totalPop, totalGrdp)).join('');
        empty.hidden = rows.length > 0;
        count.textContent = rows.length + ' of 38 provinces';
        body.querySelectorAll('tr').forEach((tr) => {
          tr.addEventListener('click', () => { location.hash = '#/province/' + tr.dataset.slug; });
        });
      }
      document.querySelectorAll('#prov-table th button').forEach((btn) => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.sort;
          if (sortKey === k) sortDir *= -1;
          else { sortKey = k; sortDir = (k === 'name' || k === 'island') ? 1 : -1; }
          render();
        });
      });
      search.addEventListener('input', render);
      islandSel.addEventListener('change', render);
      render();
    },
  };
}

/* ---------------- PROVINCE DETAIL ---------------- */
export function viewProvince(slug) {
  const p = DATA.provinces.find((x) => x.slug === slug);
  if (!p) {
    return {
      html: `<div class="page-head"><h2>Province not found</h2><p>There is no province with that address. <a href="#/provinces">Back to all provinces</a>.</p></div>`,
      mount() {},
    };
  }
  const totalPop = DATA.provinces.reduce((s, x) => s + x.population, 0);
  const totalGrdp = DATA.provinces.reduce((s, x) => s + x.grdp, 0);
  const density = (p.population * 1e6) / p.area;
  const rankPop = [...DATA.provinces].sort((a, b) => b.population - a.population).findIndex((x) => x.slug === slug) + 1;
  const rankGrdp = [...DATA.provinces].sort((a, b) => b.grdp - a.grdp).findIndex((x) => x.slug === slug) + 1;
  const grdpPerCapita = (p.grdp * 1e12) / (p.population * 1e6);
  const neighbours = DATA.provinces.filter((x) => x.island === p.island && x.slug !== slug)
    .sort((a, b) => b.population - a.population).slice(0, 4);
  const html = `
  <a class="back-link" href="#/provinces">&larr; All provinces</a>
  <div class="page-head">
    <h2>${esc(p.name)}</h2>
    <p>Capital: ${esc(p.capital)} &middot; Island group: ${esc(p.island)} &middot; Ranked #${rankPop} of 38 by population and #${rankGrdp} of 38 by regional GDP.</p>
    ${sourceNote('Statistics Indonesia (BPS) — population estimate 2024; area and GRDP from BPS regional accounts 2024 (GRDP rounded).')}
  </div>
  <div class="stat-strip">
    <div class="stat"><div class="sl">Population (2024)</div><div class="sv">${fmtNum(p.population, 2)}M</div></div>
    <div class="stat"><div class="sl">Share of Indonesia</div><div class="sv">${fmtNum((p.population / totalPop) * 100, 1)}%</div></div>
    <div class="stat"><div class="sl">Area</div><div class="sv">${fmtInt(p.area)} km²</div></div>
    <div class="stat"><div class="sl">Density</div><div class="sv">${fmtInt(Math.round(density))} /km²</div></div>
  </div>
  <div class="grid two">
    <div class="card">
      <h3>Regional economy</h3>
      <ul class="fact-list">
        <li><span class="fl">GRDP (2024, approx.)</span><span class="fv">Rp ${fmtInt(p.grdp)} trillion <small>${fmtNum((p.grdp / totalGrdp) * 100, 1)}% of national GDP</small></span></li>
        <li><span class="fl">GRDP per capita (approx.)</span><span class="fv">Rp ${fmtNum(grdpPerCapita / 1e6, 1)} million <small>about US$ ${fmtInt(Math.round(grdpPerCapita / 16100))}</small></span></li>
        <li><span class="fl">National GDP per capita (2024)</span><span class="fv">Rp 78.6 million <small>for comparison</small></span></li>
      </ul>
      <p style="margin-top:10px">GRDP is the provincial equivalent of GDP. Figures are rounded estimates from BPS regional accounts and are shown as approximate.</p>
    </div>
    <div class="card">
      <h3>Population in context</h3>
      <p>${esc(p.name)} holds ${fmtNum((p.population / totalPop) * 100, 1)}% of Indonesia's people on ${fmtNum((p.area / 1904569) * 100, 1)}% of its land. Its density of ${fmtInt(Math.round(density))} people per km² compares with a national average of 149.</p>
      <h3 style="margin-top:14px">Other provinces in ${esc(p.island)}</h3>
      <ul class="link-list">
        ${neighbours.map((n) => `<li><a href="#/province/${esc(n.slug)}">${esc(n.name)}</a> <span>— ${fmtNum(n.population, 1)}M people, capital ${esc(n.capital)}</span></li>`).join('')}
      </ul>
    </div>
  </div>`;
  return { html, mount() {} };
}

/* ---------------- ABOUT ---------------- */
export function viewAbout() {
  const html = `
  <div class="page-head">
    <h2>About &amp; sources</h2>
    <p>How this site is built, where every figure comes from, and what the numbers mean.</p>
  </div>
  <div class="grid two">
    <div class="card">
      <h3>What this site is</h3>
      <p><strong>Indonesia by the Numbers</strong> is an independent, original presentation of Indonesia's official statistics. It is not affiliated with Statistics Indonesia (BPS) or the Government of Indonesia, and it copies no text, branding, or design from any official site.</p>
      <p>The site is a single-page application that runs entirely offline from static files: no data is fetched from the internet, no tracking is used, and every chart is drawn in the browser with plain Canvas.</p>
      <h3 style="margin-top:14px">How to use it</h3>
      <ul class="link-list">
        <li><a href="#/">Home</a> <span>— the headline indicators and the big picture</span></li>
        <li><a href="#/population">Population</a> <span>— age structure, island distribution, key facts</span></li>
        <li><a href="#/economy">Economy</a> <span>— GDP, inflation, sectors, trade, jobs and poverty</span></li>
        <li><a href="#/provinces">Provinces</a> <span>— search, sort and compare all 38 provinces</span></li>
      </ul>
    </div>
    <div class="card">
      <h3>Sources</h3>
      <ul class="fact-list">
        ${DATA.meta.sources.map((s) => `<li><span class="fl">${esc(s)}</span></li>`).join('')}
      </ul>
      <p style="margin-top:10px">Figures are quoted as published by BPS. Where a figure is a rounded estimate — notably provincial GRDP — the page says so. Population figures for 2024 are BPS official estimates; the last full census was in September 2020 (270.2 million people).</p>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h3>Reading the numbers</h3>
    <div class="grid two">
      <div>
        <p><strong>GDP</strong> is the value of all goods and services produced in a year. Real GDP growth removes the effect of price changes. GDP per capita divides GDP by the population.</p>
        <p><strong>Inflation</strong> is the year-on-year change in the consumer price index (CPI). The figure shown is the December reading.</p>
      </div>
      <div>
        <p><strong>Open unemployment (TPT)</strong> is the share of the labour force without work and looking for it, measured in August each year by the Sakernas survey.</p>
        <p><strong>Poverty</strong> counts people whose spending falls below the BPS poverty line, which covers a basket of basic food and non-food needs.</p>
      </div>
    </div>
  </div>`;
  return { html, mount() {} };
}

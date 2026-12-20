// =========================================================================
// DATASET RESMI BPS (Berita Resmi Statistik No. 18/02/Th. XXIX, 5 Feb 2026)
// Dashboard Analisis Pertumbuhan Ekonomi Indonesia 2025
// Penyusun: M. Rafly Habibur Rohim (NIM: 26101012) - STTM AR Fachruddin
// =========================================================================

const KPI_ITEMS = [
  { label: "Pertumbuhan Ekonomi 2025", value: "5,11%", sub: "C-to-C; lebih tinggi dari 2024 (5,03%)", cls: "" },
  { label: "Pertumbuhan Triwulan IV-2025 (YoY)", value: "5,39%", sub: "Y-on-Y dibanding Triwulan IV-2024", cls: "teal" },
  { label: "Pertumbuhan Triwulan IV-2025 (QoQ)", value: "0,86%", sub: "Q-to-Q dibanding Triwulan III-2025", cls: "" },
  { label: "PDB Harga Berlaku 2025", value: "Rp23.821,1 T", sub: "Nilai PDB sepanjang tahun 2025", cls: "gold" },
  { label: "PDB Per Kapita 2025", value: "Rp83,7 Juta", sub: "Setara USD 5.083,4", cls: "teal" }
];

const SECTORS = [
  { name: "Pertanian, Kehutanan, dan Perikanan", growth: 5.33, share: 13.10 },
  { name: "Pertambangan dan Penggalian", growth: -0.66, share: 8.75 },
  { name: "Industri Pengolahan", growth: 5.30, share: 19.07 },
  { name: "Pengadaan Listrik dan Gas", growth: 3.10, share: 1.00 },
  { name: "Pengadaan Air, Sampah, Limbah", growth: 0.94, share: 0.06 },
  { name: "Konstruksi", growth: 3.81, share: 9.83 },
  { name: "Perdagangan dan Reparasi Kendaraan", growth: 5.49, share: 13.17 },
  { name: "Transportasi dan Pergudangan", growth: 8.78, share: 6.16 },
  { name: "Akomodasi dan Makan Minum", growth: 7.41, share: 2.68 },
  { name: "Informasi dan Komunikasi", growth: 8.35, share: 4.40 },
  { name: "Jasa Keuangan dan Asuransi", growth: 3.96, share: 4.11 },
  { name: "Real Estat", growth: 3.58, share: 2.24 },
  { name: "Jasa Perusahaan", growth: 9.10, share: 1.98 },
  { name: "Administrasi Pemerintahan", growth: 3.86, share: 3.00 },
  { name: "Jasa Pendidikan", growth: 4.99, share: 2.80 },
  { name: "Jasa Kesehatan dan Kegiatan Sosial", growth: 5.59, share: 1.26 },
  { name: "Jasa Lainnya", growth: 9.93, share: 2.14 }
];

const EXPENDITURES = [
  { comp: "Konsumsi Rumah Tangga", growth: 4.98, share: 53.88, note: "Komponen terbesar dalam struktur PDB pengeluaran." },
  { comp: "Konsumsi LNPRT", growth: 5.13, share: 1.35, note: "Pertumbuhan solid di atas 5%." },
  { comp: "Konsumsi Pemerintah", growth: 2.50, share: 7.53, note: "Tumbuh stabil menjaga belanja publik." },
  { comp: "Pembentukan Modal Tetap Bruto (PMTB)", growth: 5.09, share: 28.77, note: "Kontributor terbesar kedua dari sisi pengeluaran." },
  { comp: "Ekspor Barang dan Jasa", growth: 7.03, share: 22.85, note: "Pertumbuhan tertinggi di antara komponen pengeluaran." },
  { comp: "Impor Barang dan Jasa*", growth: 4.77, share: 20.54, note: "Faktor pengurang dalam perhitungan PDB pengeluaran." }
];

const TRENDS = [
  { year: "2015", growth: 4.88 },
  { year: "2016", growth: 5.03 },
  { year: "2017", growth: 5.07 },
  { year: "2018", growth: 5.17 },
  { year: "2019", growth: 5.02 },
  { year: "2020", growth: -2.07 },
  { year: "2021", growth: 3.70 },
  { year: "2022", growth: 5.31 },
  { year: "2023", growth: 5.05 },
  { year: "2024", growth: 5.03 },
  { year: "2025", growth: 5.11 }
];

const REGIONS = [
  { island: "Jawa", share: 56.93, growth: 5.30 },
  { island: "Sumatera", share: 22.22, growth: 4.81 },
  { island: "Kalimantan", share: 8.12, growth: 4.79 },
  { island: "Sulawesi", share: 7.22, growth: 6.23 },
  { island: "Bali dan Nusa Tenggara", share: 2.82, growth: 4.87 },
  { island: "Maluku dan Papua", share: 2.69, growth: 1.44 }
];

const DEFAULT_FEEDBACKS = [
  {
    id: 1,
    name: "Tim Reviewer Akademik",
    role: "Dosen Pengampu PTI",
    category: "Masukan",
    subject: "Kelengkapan Sumber Data BPS",
    message: "Penyajian indikator 17 lapangan usaha dan komponen pengeluaran sudah selaras dengan BRS BPS No. 18/02/Th. XXIX.",
    time: "Contoh Masukan Bawaan"
  }
];

let feedbackItems = [];

const fmt = (n) => n.toFixed(2).replace(".", ",");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function isDark() {
  return document.documentElement.classList.contains("dark") || document.body.classList.contains("dark-mode");
}

function getChartTheme() {
  const dark = isDark();
  return {
    grid: dark ? "#28354d" : "#e2e8f0",
    axis: dark ? "#94a3b8" : "#64748b",
    text: dark ? "#cbd5e1" : "#334155",
    valText: dark ? "#f8fafc" : "#0f172a",
    zeroLine: dark ? "#64748b" : "#475569",
    lineStroke: dark ? "#38bdf8" : "#0284c7",
    areaFill: dark ? "rgba(56, 189, 248, 0.16)" : "rgba(2, 132, 199, 0.12)",
    dotDefault: dark ? "#38bdf8" : "#0c2d4d",
    barPrimary: dark ? "#38bdf8" : "#0c2d4d",
    barAccent: dark ? "#fbbf24" : "#d97706"
  };
}

const tooltipEl = document.getElementById("chartTooltip");
function showTip(evt, html) {
  if (!tooltipEl) return;
  const pt = evt.touches ? evt.touches[0] : evt;
  tooltipEl.innerHTML = html;
  tooltipEl.style.opacity = "1";
  moveTip(pt);
}
function moveTip(evt) {
  if (!tooltipEl) return;
  const pt = evt.touches ? evt.touches[0] : evt;
  if (!pt) return;
  const x = Math.min(window.innerWidth - 290, pt.clientX + 12);
  const y = Math.min(window.innerHeight - 90, pt.clientY + 12);
  tooltipEl.style.left = `${Math.max(8, x)}px`;
  tooltipEl.style.top = `${Math.max(8, y)}px`;
}
function hideTip() {
  if (!tooltipEl) return;
  tooltipEl.style.opacity = "0";
}

function attachTipEvents(svgContainer) {
  svgContainer.querySelectorAll("[data-tip]").forEach(el => {
    el.addEventListener("mouseenter", (e) => showTip(e, el.getAttribute("data-tip")));
    el.addEventListener("mousemove", moveTip);
    el.addEventListener("mouseleave", hideTip);
    el.addEventListener("touchstart", (e) => {
      showTip(e, el.getAttribute("data-tip"));
      setTimeout(hideTip, 2600);
    }, { passive: true });
  });
}

function renderKPI() {
  const grid = document.getElementById("kpiGrid");
  if (!grid) return;
  grid.innerHTML = KPI_ITEMS.map(k => `
    <div class="kpi-box ${k.cls}">
      <div class="kpi-label">${esc(k.label)}</div>
      <div class="kpi-num">${esc(k.value)}</div>
      <div class="kpi-sub">${esc(k.sub)}</div>
    </div>
  `).join("");
}

function getSectors() {
  const sortEl = document.getElementById("sectorSort");
  const searchEl = document.getElementById("sectorSearch");
  const sort = sortEl ? sortEl.value : "default";
  const q = searchEl ? searchEl.value.trim().toLowerCase() : "";
  let arr = SECTORS.slice();
  if (q) arr = arr.filter(x => x.name.toLowerCase().includes(q));
  if (sort === "growth-desc") arr.sort((a, b) => b.growth - a.growth);
  else if (sort === "growth-asc") arr.sort((a, b) => a.growth - b.growth);
  else if (sort === "share-desc") arr.sort((a, b) => b.share - a.share);
  return arr;
}

function renderSectors() {
  const list = getSectors();
  const th = getChartTheme();
  const tbody = document.querySelector("#sectorTable tbody");
  if (tbody) {
    const rows = list.map((item, idx) => {
      let cls = "badge-mod";
      let label = "Moderat";
      if (item.growth < 0) { cls = "badge-neg"; label = "Kontraksi"; }
      else if (item.growth >= 7.0) { cls = "badge-high"; label = "Tinggi"; }

      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${esc(item.name)}</td>
          <td class="num">${fmt(item.growth)}%</td>
          <td class="num">${fmt(item.share)}%</td>
          <td><span class="badge ${cls}">${label}</span></td>
        </tr>
      `;
    }).join("");

    const totalRow = `
      <tr class="total-row">
        <td>—</td>
        <td>Produk Domestik Bruto</td>
        <td class="num">5,11%</td>
        <td class="num">100,00%</td>
        <td>PDB</td>
      </tr>
    `;
    tbody.innerHTML = rows + totalRow;
  }

  const box = document.getElementById("sectorChartContainer");
  if (!box) return;
  const width = 620;
  const rowH = 26;
  const padTop = 18;
  const padBottom = 34;
  const height = padTop + padBottom + Math.max(list.length, 1) * rowH;
  const labelW = 215;
  const plotLeft = labelW + 10;
  const plotRight = width - 42;
  const plotW = plotRight - plotLeft;

  const minVal = -2;
  const maxVal = 11;
  const span = maxVal - minVal;
  const xScale = (v) => plotLeft + ((v - minVal) / span) * plotW;
  const zeroX = xScale(0);

  let ticks = "";
  for (let t = -2; t <= 10; t += 2) {
    const tx = xScale(t);
    ticks += `<line x1="${tx}" y1="${padTop}" x2="${tx}" y2="${height - padBottom}" stroke="${th.grid}" stroke-dasharray="3,3" />`;
    ticks += `<text x="${tx}" y="${height - 12}" text-anchor="middle" font-size="10" fill="${th.axis}">${t}%</text>`;
  }

  const bars = list.map((d, i) => {
    const y = padTop + i * rowH + 4;
    const barH = 17;
    const vx = xScale(d.growth);
    const bx = Math.min(zeroX, vx);
    const bw = Math.max(2, Math.abs(vx - zeroX));
    const fill = d.growth < 0 ? "#ef4444" : (d.growth >= 7 ? "#14b8a6" : (isDark() ? "#38bdf8" : "#0284c7"));
    const shortName = d.name.length > 34 ? d.name.slice(0, 32) + "…" : d.name;
    const tipText = esc(`<strong>${d.name}</strong><br/>Pertumbuhan 2025: ${fmt(d.growth)}%<br/>Distribusi PDB: ${fmt(d.share)}%`);

    return `
      <text x="${labelW}" y="${y + 12}" text-anchor="end" font-size="10.5" fill="${th.text}">${esc(shortName)}</text>
      <rect x="${bx}" y="${y}" width="${bw}" height="${barH}" rx="4" fill="${fill}" class="chart-interactive" data-tip="${tipText}" />
      <text x="${d.growth >= 0 ? bx + bw + 5 : bx - 5}" y="${y + 12}" text-anchor="${d.growth >= 0 ? "start" : "end"}" font-size="9.5" font-weight="700" fill="${th.valText}">${fmt(d.growth)}%</text>
    `;
  }).join("");

  box.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" aria-label="Grafik Pertumbuhan Lapangan Usaha 2025">
      ${ticks}
      <line x1="${zeroX}" y1="${padTop}" x2="${zeroX}" y2="${height - padBottom}" stroke="${th.zeroLine}" stroke-width="1.2" />
      ${bars}
    </svg>
  `;
  attachTipEvents(box);
}

function renderExpenditures() {
  const th = getChartTheme();
  const tbody = document.querySelector("#expenditureTable tbody");
  if (tbody) {
    tbody.innerHTML = EXPENDITURES.map(e => `
      <tr>
        <td><strong>${esc(e.comp)}</strong></td>
        <td class="num">${fmt(e.growth)}%</td>
        <td class="num">${fmt(e.share)}%</td>
        <td>${esc(e.note)}</td>
      </tr>
    `).join("");
  }

  const gBox = document.getElementById("expGrowthChart");
  const colors = isDark()
    ? ["#38bdf8", "#2dd4bf", "#94a3b8", "#60a5fa", "#fbbf24", "#cbd5e1"]
    : ["#0c2d4d", "#0d9488", "#64748b", "#0284c7", "#d97706", "#475569"];

  if (gBox) {
    const gw = 560, gh = 280, gPadL = 42, gPadB = 64, gPadT = 20, gPadR = 16;
    const gPlotW = gw - gPadL - gPadR;
    const gPlotH = gh - gPadT - gPadB;
    const gMax = 8;
    const yG = (v) => gPadT + gPlotH - (v / gMax) * gPlotH;
    const colW = gPlotW / EXPENDITURES.length;

    let gGrid = "";
    for (let v = 0; v <= 8; v += 2) {
      const yy = yG(v);
      gGrid += `<line x1="${gPadL}" y1="${yy}" x2="${gw - gPadR}" y2="${yy}" stroke="${th.grid}" />`;
      gGrid += `<text x="${gPadL - 7}" y="${yy + 3}" text-anchor="end" font-size="10" fill="${th.axis}">${v}%</text>`;
    }

    const gBars = EXPENDITURES.map((d, i) => {
      const x = gPadL + i * colW + colW * 0.2;
      const w = colW * 0.6;
      const topY = yG(d.growth);
      const h = Math.max(2, yG(0) - topY);
      const shortLbl = d.comp.replace("Pembentukan Modal Tetap Bruto (PMTB)", "PMTB").replace(" Barang dan Jasa", "");
      const tip = esc(`<strong>${d.comp}</strong><br/>Pertumbuhan: ${fmt(d.growth)}%<br/>Distribusi PDB: ${fmt(d.share)}%`);
      return `
        <rect x="${x}" y="${topY}" width="${w}" height="${h}" rx="4" fill="${colors[i % colors.length]}" class="chart-interactive" data-tip="${tip}" />
        <text x="${x + w / 2}" y="${topY - 5}" text-anchor="middle" font-size="10" font-weight="700" fill="${th.valText}">${fmt(d.growth)}%</text>
        <text x="${x + w / 2}" y="${gh - 36}" text-anchor="middle" font-size="9.5" fill="${th.text}">${esc(shortLbl)}</text>
      `;
    }).join("");

    gBox.innerHTML = `<svg viewBox="0 0 ${gw} ${gh}">${gGrid}${gBars}</svg>`;
    attachTipEvents(gBox);
  }

  const sBox = document.getElementById("expShareChart");
  if (sBox) {
    const sw = 560, sh = 280, sPadL = 165, sPadR = 54, sPadT = 18, sPadB = 24;
    const sPlotW = sw - sPadL - sPadR;
    const sRowH = (sh - sPadT - sPadB) / EXPENDITURES.length;
    const sMax = 60;

    const sBars = EXPENDITURES.map((d, i) => {
      const y = sPadT + i * sRowH + 5;
      const bh = Math.max(14, sRowH - 12);
      const bw = Math.max(3, (d.share / sMax) * sPlotW);
      const shortLbl = d.comp.replace("Pembentukan Modal Tetap Bruto (PMTB)", "PMTB").replace(" Barang dan Jasa", "");
      const tip = esc(`<strong>${d.comp}</strong><br/>Distribusi PDB: ${fmt(d.share)}%<br/>Pertumbuhan: ${fmt(d.growth)}%`);
      return `
        <text x="${sPadL - 8}" y="${y + bh / 2 + 3}" text-anchor="end" font-size="10" fill="${th.text}">${esc(shortLbl)}</text>
        <rect x="${sPadL}" y="${y}" width="${bw}" height="${bh}" rx="4" fill="${colors[i % colors.length]}" class="chart-interactive" data-tip="${tip}" />
        <text x="${sPadL + bw + 6}" y="${y + bh / 2 + 3}" font-size="10" font-weight="700" fill="${th.valText}">${fmt(d.share)}%</text>
      `;
    }).join("");

    sBox.innerHTML = `<svg viewBox="0 0 ${sw} ${sh}">${sBars}</svg>`;
    attachTipEvents(sBox);
  }
}

function renderTrend() {
  const th = getChartTheme();
  const box = document.getElementById("trendChartBox");
  if (!box) return;
  const w = 960, h = 280, padL = 46, padR = 24, padT = 22, padB = 36;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const minY = -3, maxY = 6;
  const scaleY = (v) => padT + plotH - ((v - minY) / (maxY - minY)) * plotH;
  const scaleX = (i) => padL + (i / (TRENDS.length - 1)) * plotW;

  let grid = "";
  for (let v = -2; v <= 6; v += 2) {
    const yy = scaleY(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${v === 0 ? th.zeroLine : th.grid}" stroke-dasharray="${v === 0 ? "4,3" : "2,2"}" />`;
    grid += `<text x="${padL - 8}" y="${yy + 3}" text-anchor="end" font-size="10" fill="${th.axis}">${v}%</text>`;
  }

  const pts = TRENDS.map((d, i) => `${scaleX(i)},${scaleY(d.growth)}`).join(" ");
  const areaPts = `${scaleX(0)},${scaleY(0)} ${pts} ${scaleX(TRENDS.length - 1)},${scaleY(0)}`;

  const dots = TRENDS.map((d, i) => {
    const cx = scaleX(i);
    const cy = scaleY(d.growth);
    const fill = d.growth < 0 ? "#ef4444" : (d.year === "2025" ? "#f59e0b" : th.dotDefault);
    const tip = esc(`<strong>Tahun ${d.year}</strong><br/>Pertumbuhan Ekonomi: ${fmt(d.growth)}%`);
    return `
      <circle cx="${cx}" cy="${cy}" r="${d.year === "2025" || d.growth < 0 ? 6 : 4.5}" fill="${fill}" stroke="#ffffff" stroke-width="1.5" class="chart-interactive" data-tip="${tip}" />
      <text x="${cx}" y="${d.growth < 0 ? cy + 16 : cy - 9}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${th.valText}">${fmt(d.growth)}%</text>
      <text x="${cx}" y="${h - 12}" text-anchor="middle" font-size="10" fill="${th.text}">${d.year}</text>
    `;
  }).join("");

  box.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}">
      ${grid}
      <polygon points="${areaPts}" fill="${th.areaFill}" />
      <polyline points="${pts}" fill="none" stroke="${th.lineStroke}" stroke-width="2.6" />
      ${dots}
    </svg>
  `;
  attachTipEvents(box);
}

function renderRegions() {
  const th = getChartTheme();
  const listEl = document.getElementById("regionList");
  if (listEl) {
    listEl.innerHTML = REGIONS.map(r => `
      <div class="region-item">
        <div class="region-head">
          <strong>${esc(r.island)}</strong>
          <div class="region-stats">
            <span>Kontribusi: <strong>${fmt(r.share)}%</strong></span>
            <span>Pertumbuhan: <strong>${fmt(r.growth)}%</strong></span>
          </div>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" style="width:${r.share}%"></div>
        </div>
      </div>
    `).join("");
  }

  const box = document.getElementById("regionChartBox");
  if (!box) return;
  const w = 560, h = 290, padL = 42, padR = 16, padT = 24, padB = 52;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxV = 65;
  const yS = (v) => padT + plotH - (v / maxV) * plotH;
  const grpW = plotW / REGIONS.length;

  let grid = "";
  for (let v = 0; v <= 60; v += 15) {
    const yy = yS(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${th.grid}" />`;
    grid += `<text x="${padL - 7}" y="${yy + 3}" text-anchor="end" font-size="10" fill="${th.axis}">${v}%</text>`;
  }

  const bars = REGIONS.map((r, i) => {
    const baseX = padL + i * grpW + grpW * 0.16;
    const bw = grpW * 0.32;
    const hShare = Math.max(2, yS(0) - yS(r.share));
    const hGrow = Math.max(2, yS(0) - yS(r.growth));
    const yShare = yS(r.share);
    const yGrow = yS(r.growth);
    const shortLbl = r.island.replace("Bali dan Nusa Tenggara", "Bali & Nusra").replace("Maluku dan Papua", "Maluku & Papua");
    const tip = esc(`<strong>${r.island}</strong><br/>Kontribusi PDB: ${fmt(r.share)}%<br/>Pertumbuhan 2025: ${fmt(r.growth)}%`);

    return `
      <rect x="${baseX}" y="${yShare}" width="${bw}" height="${hShare}" rx="3" fill="${th.barPrimary}" class="chart-interactive" data-tip="${tip}" />
      <rect x="${baseX + bw + 3}" y="${yGrow}" width="${bw}" height="${hGrow}" rx="3" fill="${th.barAccent}" class="chart-interactive" data-tip="${tip}" />
      <text x="${baseX + bw}" y="${h - 24}" text-anchor="middle" font-size="9.5" fill="${th.text}">${esc(shortLbl)}</text>
    `;
  }).join("");

  const legend = `
    <rect x="${padL}" y="6" width="10" height="10" rx="2" fill="${th.barPrimary}" />
    <text x="${padL + 14}" y="15" font-size="10" fill="${th.text}">Kontribusi PDB (%)</text>
    <rect x="${padL + 125}" y="6" width="10" height="10" rx="2" fill="${th.barAccent}" />
    <text x="${padL + 139}" y="15" font-size="10" fill="${th.text}">Pertumbuhan 2025 (%)</text>
  `;

  box.innerHTML = `<svg viewBox="0 0 ${w} ${h}">${legend}${grid}${bars}</svg>`;
  attachTipEvents(box);
}

// =========================================================================
// KOLOM MASUKAN & LAPORAN
// =========================================================================
function loadFeedbacks() {
  try {
    const raw = localStorage.getItem("nei_dashboard_feedbacks_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        feedbackItems = parsed;
        return;
      }
    }
  } catch (e) {}
  feedbackItems = DEFAULT_FEEDBACKS.slice();
}

function saveFeedbacks() {
  try {
    localStorage.setItem("nei_dashboard_feedbacks_v1", JSON.stringify(feedbackItems));
  } catch (e) {}
}

function renderFeedbackList() {
  const listEl = document.getElementById("feedbackList");
  const countEl = document.getElementById("feedbackCount");
  if (countEl) countEl.textContent = `${feedbackItems.length} Catatan`;
  if (!listEl) return;

  if (feedbackItems.length === 0) {
    listEl.innerHTML = `<div class="empty-feedback">Belum ada masukan atau laporan yang tercatat.</div>`;
    return;
  }

  listEl.innerHTML = feedbackItems.map(item => {
    const catCls = item.category === "Laporan Kendala" ? "cat-laporan" : (item.category === "Pertanyaan Data" ? "cat-pertanyaan" : "cat-masukan");
    return `
      <article class="feedback-card">
        <div class="feedback-card-top">
          <div>
            <span class="feedback-sender">${esc(item.name)}</span>
            <span class="feedback-meta"> • ${esc(item.role || "Pengguna")}</span>
          </div>
          <span class="cat-badge ${catCls}">${esc(item.category)}</span>
        </div>
        ${item.subject ? `<div style="font-size:0.82rem;font-weight:700;color:var(--blue);">${esc(item.subject)}</div>` : ""}
        <div class="feedback-msg">${esc(item.message)}</div>
        <div class="feedback-meta">${esc(item.time)}</div>
      </article>
    `;
  }).join("");
}

function setupFeedbackForm() {
  loadFeedbacks();
  renderFeedbackList();

  const form = document.getElementById("feedbackForm");
  const statusEl = document.getElementById("feedbackStatus");
  const exportBtn = document.getElementById("exportFeedbackBtn");
  const clearBtn = document.getElementById("clearFeedbackBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fbName").value.trim() || "Anonim";
      const role = document.getElementById("fbRole").value.trim() || "Pengunjung";
      const category = document.getElementById("fbCategory").value;
      const subject = document.getElementById("fbSubject").value.trim();
      const message = document.getElementById("fbMessage").value.trim();
      if (!message) return;

      const now = new Date();
      const timeStr = now.toLocaleString("id-ID", {
        day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
      });

      feedbackItems.unshift({
        id: Date.now(),
        name,
        role,
        category,
        subject,
        message,
        time: timeStr
      });
      saveFeedbacks();
      renderFeedbackList();
      form.reset();

      if (statusEl) {
        statusEl.textContent = "Masukan/laporan berhasil ditambahkan ke daftar!";
        setTimeout(() => { statusEl.textContent = ""; }, 3500);
      }
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const lines = feedbackItems.map((it, idx) =>
        `${idx + 1}. [${it.category}] ${it.subject || "Tanpa Judul"}\n   Pengirim: ${it.name} (${it.role}) | Waktu: ${it.time}\n   Isi: ${it.message}\n`
      ).join("\n");
      const header = "REKAP MASUKAN & LAPORAN - DASHBOARD PERTUMBUHAN EKONOMI INDONESIA 2025\n=======================================================================\n\n";
      const blob = new Blob([header + lines], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Rekap_Masukan_Laporan_Dashboard_Ekonomi_2025.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      feedbackItems = DEFAULT_FEEDBACKS.slice();
      saveFeedbacks();
      renderFeedbackList();
    });
  }
}

// =========================================================================
// MODE GELAP & NAVIGASI RESPONSIF
// =========================================================================
function applyTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  document.body.classList.toggle("dark-mode", dark);
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.textContent = dark ? "☀️ Terang" : "🌙 Gelap";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  try {
    localStorage.setItem("nei_dashboard_theme", dark ? "dark" : "light");
  } catch (e) {}

  renderSectors();
  renderExpenditures();
  renderTrend();
  renderRegions();
}

function toggleTheme() {
  applyTheme(!isDark());
}

function setupTheme() {
  let dark = false;
  try {
    const saved = localStorage.getItem("nei_dashboard_theme");
    if (saved === "dark") dark = true;
    else if (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      dark = true;
    }
  } catch (e) {}

  applyTheme(dark);

  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.onclick = toggleTheme;
  }
}

function setupNav() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("topnav");
  if (!btn || !nav) return;
  btn.onclick = () => nav.classList.toggle("open");
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

function initDashboard() {
  renderKPI();
  setupTheme();
  setupNav();
  setupFeedbackForm();

  const sortEl = document.getElementById("sectorSort");
  const searchEl = document.getElementById("sectorSearch");
  if (sortEl) sortEl.addEventListener("change", renderSectors);
  if (searchEl) searchEl.addEventListener("input", renderSectors);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDashboard);
} else {
  initDashboard();
}

// =========================================================================
// MENU LOBBY / WELCOME OVERLAY
// =========================================================================
function enterDashboard(targetSelector = '#dashboard') {
  const lobby = document.getElementById('lobbyScreen');
  if (lobby) {
    lobby.classList.add('hidden');
  }
  document.body.classList.remove('lobby-active');

  const topnav = document.getElementById('topnav');
  if (topnav) topnav.classList.remove('open');

  if (targetSelector) {
    setTimeout(() => {
      const target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
  }
}

function openLobby() {
  const lobby = document.getElementById('lobbyScreen');
  if (lobby) {
    lobby.classList.remove('hidden');
    lobby.scrollTop = 0;
  }
  document.body.classList.add('lobby-active');
}

document.addEventListener('DOMContentLoaded', () => {
  const lobby = document.getElementById('lobbyScreen');
  if (lobby && !lobby.classList.contains('hidden')) {
    document.body.classList.add('lobby-active');
  }
});

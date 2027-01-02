// HerbalSmart v3 Web App — Client-Side 31-Class MobileNetV2 ONNX 3-View TTA
// 30 Indonesian Herbal Plants + Bukan Herbal + 91 Core Recipes + 10,080 Functional Food Combinations

let ortSession = null;
let modelLoadingPromise = null;
let selectedCategory = "Semua";
let activeTab = "home";
let panganMode = "core";
let comboLimit = 24;
const HISTORY_KEY = "herbalsmart_web_history_v3";

function formatPct(score) {
  return (score * 100).toFixed(1).replace(".", ",") + "%";
}

function getDisplayName(code) {
  return (window.CLASS_DISPLAY_NAMES && window.CLASS_DISPLAY_NAMES[code]) || code;
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveHistoryItem(entry) {
  const list = getHistory();
  list.unshift(entry);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 40)));
  updateHistoryBadge();
}

function updateHistoryBadge() {
  const badge = document.getElementById("historyCountBadge");
  if (badge) badge.textContent = String(getHistory().length);
}

// ---- ONNX Runtime Web Model Loader ----
async function ensureModelLoaded() {
  if (ortSession) return ortSession;
  if (modelLoadingPromise) return modelLoadingPromise;

  const dot = document.getElementById("aiStatusDot");
  const txt = document.getElementById("aiStatusText");
  if (dot) dot.className = "ai-dot";
  if (txt) txt.textContent = "Memuat model AI MobileNetV2 31-Kelas (10.000+ foto)...";

  modelLoadingPromise = (async () => {
    try {
      if (window.ort && window.ort.env && window.ort.env.wasm) {
        window.ort.env.wasm.numThreads = 1;
        window.ort.env.wasm.simd = true;
      }
      ortSession = await window.ort.InferenceSession.create(window.HERBAL_CONFIG.modelPath, {
        executionProviders: ["wasm"]
      });
      if (dot) dot.className = "ai-dot ready";
      if (txt) txt.textContent = "AI MobileNetV2 v8 Zero-Leakage Kaggle 31-Kelas (5-View TTA) siap — 30 Herbal + Bukan Herbal";
      return ortSession;
    } catch (err) {
      if (dot) dot.className = "ai-dot error";
      if (txt) txt.textContent = "Gagal memuat model AI: " + (err.message || err);
      modelLoadingPromise = null;
      throw err;
    }
  })();
  return modelLoadingPromise;
}

// ---- Image Preprocessing matching Android TfliteHerbalClassifier.kt (5-View Multi-Scale TTA) ----
function imageToNCHWTensor(img, mode) {
  const size = 224;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  const natW = img.naturalWidth || img.width;
  const natH = img.naturalHeight || img.height;
  const minSide = Math.min(natW, natH);

  let sx = 0, sy = 0, sw = natW, sh = natH;
  if (mode === "center" || mode === "hflip") {
    sw = minSide;
    sh = minSide;
    sx = Math.floor((natW - sw) / 2);
    sy = Math.floor((natH - sh) / 2);
  } else if (mode === "zoom78") {
    const cs = Math.max(32, Math.floor(minSide * 0.78));
    sw = cs;
    sh = cs;
    sx = Math.floor((natW - cs) / 2);
    sy = Math.floor((natH - cs) / 2);
  } else if (mode === "upper82") {
    const cs = Math.max(32, Math.floor(minSide * 0.82));
    sw = cs;
    sh = cs;
    sx = Math.max(0, Math.floor((natW - cs) / 2));
    sy = Math.max(0, Math.floor((natH - cs) * 0.25));
  }
  // mode === "full": uses full image (0, 0, natW, natH)

  ctx.save();
  if (mode === "hflip") {
    ctx.translate(size, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
  ctx.restore();

  const rgba = ctx.getImageData(0, 0, size, size).data;
  const floatData = new Float32Array(1 * 3 * size * size);
  const planeSize = size * size;

  for (let i = 0; i < planeSize; i++) {
    const r = rgba[i * 4];
    const g = rgba[i * 4 + 1];
    const b = rgba[i * 4 + 2];
    floatData[i] = (r - 127.5) / 127.5;
    floatData[planeSize + i] = (g - 127.5) / 127.5;
    floatData[2 * planeSize + i] = (b - 127.5) / 127.5;
  }
  return new window.ort.Tensor("float32", floatData, [1, 3, size, size]);
}

async function classifyImageElement(imgEl) {
  const session = await ensureModelLoaded();
  const t0 = performance.now();

  const views = [
    { mode: "center", weight: 0.30 },
    { mode: "hflip", weight: 0.20 },
    { mode: "zoom78", weight: 0.20 },
    { mode: "upper82", weight: 0.15 },
    { mode: "full", weight: 0.15 }
  ];

  const labels = window.HERBAL_LABELS;
  const avg = new Float32Array(labels.length);
  for (const v of views) {
    const tensor = imageToNCHWTensor(imgEl, v.mode);
    const out = (await session.run({ input: tensor })).probabilities.data;
    for (let i = 0; i < labels.length; i++) {
      avg[i] += v.weight * out[i];
    }
  }

  const probs = [];
  for (let i = 0; i < labels.length; i++) {
    probs.push({ label: labels[i], confidence: avg[i] });
  }

  const nonHerbEntry = probs.find((x) => x.label === "bukan_herbal");
  const nonHerbProbability = nonHerbEntry ? nonHerbEntry.confidence : 0;

  probs.sort((a, b) => b.confidence - a.confidence);
  const top = probs[0];
  const second = probs[1] || { label: "", confidence: 0 };
  const top2Sum = top.confidence + (second.label !== "bukan_herbal" ? second.confidence : 0);
  const elapsedMs = Math.round(performance.now() - t0);

  const cfg = window.HERBAL_CONFIG;
  const softTh = cfg.softConfidenceThreshold || 0.40;
  const isExplicitNonHerb =
    top.label === "bukan_herbal" ||
    nonHerbProbability >= cfg.nonHerbRejectThreshold;
  const isValidHerb =
    !isExplicitNonHerb &&
    (top.confidence >= cfg.confidenceThreshold ||
      (top.confidence >= softTh && nonHerbProbability < 0.12 && top2Sum >= 0.65));

  return {
    topLabel: top.label,
    confidence: top.confidence,
    nonHerbProbability,
    isExplicitNonHerb,
    isValidHerb,
    inferenceMs: elapsedMs,
    topPredictions: probs.slice(0, 3)
  };
}

// ---- Scan Flow ----
function triggerFileInput(mode) {
  const el = document.getElementById(mode === "camera" ? "cameraInput" : "galleryInput");
  if (el) {
    el.value = "";
    el.click();
  }
}

async function handleSelectedFile(file) {
  if (!file) return;
  const overlay = document.getElementById("loadingOverlay");
  overlay.classList.remove("hidden");

  try {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = dataUrl;
    });

    const prediction = await classifyImageElement(img);
    overlay.classList.add("hidden");

    if (!prediction.isValidHerb) {
      renderNonHerbalResult(dataUrl, prediction);
      return;
    }

    const herb = window.HERBAL_DB.find((h) => h.kode_kelas === prediction.topLabel);
    if (!herb) {
      renderNonHerbalResult(dataUrl, prediction);
      return;
    }

    saveHistoryItem({
      kode_kelas: herb.kode_kelas,
      nama_lokal: herb.nama_lokal,
      nama_ilmiah: herb.nama_ilmiah,
      confidence: prediction.confidence,
      tanggal: new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      asset_gambar: herb.asset_gambar
    });

    renderHerbResult(herb, dataUrl, prediction);
  } catch (err) {
    overlay.classList.add("hidden");
    alert("Gagal memproses gambar: " + (err.message || err));
  }
}

// ---- Renderers ----
function showView(viewId) {
  ["mainView", "resultView"].forEach((id) => {
    document.getElementById(id).classList.toggle("hidden", id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderProbabilityBars(topPredictions) {
  return topPredictions
    .map((p) => {
      const isNon = p.label === "bukan_herbal";
      const pct = Math.max(0, Math.min(100, p.confidence * 100));
      return `
        <div class="prob-row">
          <div class="prob-label ${isNon ? "is-non-herb" : ""}">
            <span>${getDisplayName(p.label)}</span>
            <span>${formatPct(p.confidence)}</span>
          </div>
          <div class="prob-track">
            <div class="prob-fill ${isNon ? "is-non-herb" : ""}" style="width: ${pct.toFixed(1)}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderNonHerbalResult(dataUrl, pred) {
  const isExplicit = pred.isExplicitNonHerb;
  const nonHerbScore = pred.topLabel === "bukan_herbal" ? pred.confidence : pred.nonHerbProbability;
  const supportedChips = window.HERBAL_DB.map(
    (h) => `<span class="chip" style="cursor:default;font-size:11px;padding:4px 9px;">${h.nama_lokal}</span>`
  ).join("");

  const threshPct = Math.round(window.HERBAL_CONFIG.confidenceThreshold * 100);
  const container = document.getElementById("resultView");
  container.innerHTML = `
    <div class="result-topbar non-herbal">
      <button class="back-btn" onclick="showView('mainView')">← Kembali</button>
      <div style="font-weight:900;font-size:16.5px;">Hasil: Bukan Herbal</div>
    </div>
    <div class="content" style="padding-top:16px;">
      <div class="result-hero-wrap non-herbal-border">
        <img src="${dataUrl}" alt="Foto yang dipindai" />
        <div class="photo-badge-top non-herbal">⊘ BUKAN HERBAL</div>
        <div class="photo-badge-bottom non-herbal">
          ${isExplicit ? "Daun / Objek Bukan Herbal" : `Tidak Cocok (< ${threshPct}%)`} • ${pred.inferenceMs}ms
        </div>
      </div>

      <div class="info-card non-herbal-card">
        <div class="non-herbal-tag">
          ${isExplicit ? "KETERANGAN: BUKAN HERBAL" : "KETERANGAN: BUKAN HERBAL / TIDAK DIKENALI"}
        </div>
        <h2>${isExplicit ? "Bukan Tanaman Herbal" : "Bukan Herbal / Tidak Dikenali"}</h2>
        <p style="margin-top:8px;">
          ${
            isExplicit
              ? `Objek atau daun pada foto ini terdeteksi sebagai <strong>BUKAN HERBAL</strong> (skor Bukan Herbal: <strong>${formatPct(nonHerbScore)}</strong>). Foto tersebut kemungkinan adalah daun tanaman biasa, tanaman hias, atau objek lain yang bukan termasuk dalam 30 jenis tanaman herbal HerbalSmart.`
              : `Foto ini tidak dapat dikenali sebagai salah satu dari 30 tanaman herbal HerbalSmart karena tingkat keyakinan model (<strong>${formatPct(pred.confidence)}</strong>) masih di bawah ambang batas ${threshPct}%. Kemungkinan foto adalah daun/objek bukan herbal atau gambar kurang fokus.`
          }
        </p>
      </div>

      <div class="info-card">
        <h3>📊 Analisis Probabilitas Model AI (Top 3)</h3>
        ${renderProbabilityBars(pred.topPredictions)}
        ${
          !isExplicit
            ? `<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--card-border);">
                <div style="font-size:11.5px;font-weight:700;color:var(--text-secondary);margin-bottom:8px;">
                  💡 Atau buka detail kandidat herbal terdekat:
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${pred.topPredictions
                    .filter((p) => p.label !== "bukan_herbal")
                    .map(
                      (p) =>
                        `<button class="chip active" style="font-size:11.5px;padding:6px 11px;" onclick="openHerbDetail('${p.label}')">🌿 ${getDisplayName(p.label)} (${formatPct(p.confidence)}) →</button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
      </div>

      <div class="info-card" style="background:var(--mint-surface);">
        <h3>🌿 30 Tanaman Herbal yang Didukung</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${supportedChips}</div>
      </div>

      <div class="action-row">
        <button class="btn-outline" onclick="triggerFileInput('gallery')">🖼️ Pilih Galeri</button>
        <button class="btn-primary" onclick="triggerFileInput('camera')">📷 Foto Ulang</button>
      </div>
    </div>
  `;
  showView("resultView");
}

function renderHerbResult(herb, dataUrl, pred) {
  const imgSrc = dataUrl || herb.asset_gambar;
  const confText = pred
    ? `${formatPct(pred.confidence)} (${pred.confidence >= 0.9 ? "Sangat Yakin" : pred.confidence >= 0.8 ? "Yakin" : "Cukup Yakin"})`
    : "Katalog HerbalSmart";

  const manfaatHtml = herb.manfaat
    .map(
      (m) => `
      <div style="padding:10px 12px;border-radius:12px;background:var(--mint-surface);border:1px solid var(--card-border);margin-bottom:8px;">
        <div style="font-size:11.5px;font-weight:800;color:var(--primary);margin-bottom:3px;">✦ ${m.kategori}</div>
        <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">${m.deskripsi}</div>
      </div>`
    )
    .join("");

  const recipesHtml = herb.pangan_fungsional
    .map(
      (r) => `
      <div style="padding:13px;border-radius:14px;border:1px solid var(--card-border);background:#fff;margin-bottom:10px;">
        <div style="font-size:14.5px;font-weight:800;color:var(--forest-deep);margin-bottom:6px;">🍵 ${r.nama_olahan}</div>
        <div style="font-size:12px;font-weight:800;color:var(--primary);margin-bottom:3px;">Bahan &amp; Takaran:</div>
        <pre style="margin-bottom:8px;">${r.bahan_takaran}</pre>
        <div style="font-size:12px;font-weight:800;color:var(--primary);margin-bottom:3px;">Cara Pengolahan:</div>
        <pre>${r.cara_pengolahan}</pre>
      </div>`
    )
    .join("");

  const container = document.getElementById("resultView");
  container.innerHTML = `
    <div class="result-topbar">
      <button class="back-btn" onclick="showView('mainView')">← Kembali</button>
      <div style="font-weight:900;font-size:16.5px;">Hasil Identifikasi</div>
    </div>
    <div class="content" style="padding-top:16px;">
      <div class="result-hero-wrap">
        <img src="${imgSrc}" alt="${herb.nama_lokal}" />
        <div class="photo-badge-top">✓ ${pred ? `Akurasi ${formatPct(pred.confidence)} • ${pred.inferenceMs}ms` : "Katalog Herbal"}</div>
        <div class="photo-badge-bottom">🌿 Bagian: ${herb.bagian_digunakan}</div>
      </div>

      <div class="info-card">
        <span class="herb-cat">${herb.kategori_utama}</span>
        <h2>${herb.nama_lokal}</h2>
        <div style="font-style:italic;color:var(--text-muted);font-size:13px;margin-bottom:8px;">${herb.nama_ilmiah}</div>
        ${pred ? `<div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:8px;">Tingkat Keyakinan: ${confText}</div>` : ""}
        <p>${herb.deskripsi_singkat}</p>
      </div>

      ${
        pred
          ? `<div class="info-card"><h3>📊 Probabilitas Model AI (3-View TTA)</h3>${renderProbabilityBars(pred.topPredictions)}</div>`
          : ""
      }

      <div class="info-card">
        <h3>🧪 Senyawa Aktif Utama</h3>
        <p>${herb.senyawa_aktif}</p>
      </div>

      <div class="info-card">
        <h3>💚 Klasifikasi Manfaat Kesehatan</h3>
        ${manfaatHtml}
      </div>

      <div class="info-card">
        <h3>🥗 Rekomendasi Pangan Fungsional (${herb.pangan_fungsional.length} Resep Inti + 336 Kombinasi)</h3>
        ${recipesHtml}
        <button class="btn-outline" style="width:100%;margin-top:4px;" onclick="openHerbCombos('${herb.kode_kelas}')">
          ✨ Lihat 336 Kombinasi Olahan ${herb.nama_lokal}
        </button>
      </div>

      <div class="warn-box">
        <strong>⚠️ Kontraindikasi &amp; Batas Aman:</strong><br/>${herb.kontraindikasi}
      </div>

      <div class="action-row">
        <button class="btn-outline" onclick="triggerFileInput('gallery')">🖼️ Pindai Galeri</button>
        <button class="btn-primary" onclick="triggerFileInput('camera')">📷 Pindai Lagi</button>
      </div>
    </div>
  `;
  showView("resultView");
}

function openHerbCombos(kodeKelas) {
  switchTab("pangan");
  switchPanganMode("combo");
  const sel = document.getElementById("comboHerbSelect");
  if (sel) {
    sel.value = kodeKelas;
    renderComboResults(true);
  }
}

function renderHerbsGrid() {
  const grid = document.getElementById("herbGrid");
  const countEl = document.getElementById("herbCountPill");
  const list =
    selectedCategory === "Semua"
      ? window.HERBAL_DB
      : window.HERBAL_DB.filter((h) =>
          h.manfaat.some((m) => m.kategori.toLowerCase() === selectedCategory.toLowerCase())
        );

  if (countEl) countEl.textContent = `${list.length} tanaman`;
  grid.innerHTML = list
    .map(
      (h) => `
      <div class="herb-card" onclick="openHerbDetail('${h.kode_kelas}')">
        <img src="${h.asset_gambar}" alt="${h.nama_lokal}" loading="lazy" />
        <div class="herb-card-body">
          <span class="herb-cat">${h.kategori_utama}</span>
          <h4>${h.nama_lokal}</h4>
          <em>${h.nama_ilmiah}</em>
        </div>
      </div>`
    )
    .join("");
}

function openHerbDetail(kode) {
  const herb = window.HERBAL_DB.find((h) => h.kode_kelas === kode);
  if (herb) renderHerbResult(herb, null, null);
}

function renderRecipesList() {
  const q = (document.getElementById("recipeSearch").value || "").trim().toLowerCase();
  const listEl = document.getElementById("recipeList");
  const all = [];
  window.HERBAL_DB.forEach((h) => {
    h.pangan_fungsional.forEach((r) => {
      all.push({ ...r, herb: h });
    });
  });

  const filtered = q
    ? all.filter(
        (x) =>
          x.nama_olahan.toLowerCase().includes(q) ||
          x.herb.nama_lokal.toLowerCase().includes(q) ||
          x.herb.kategori_utama.toLowerCase().includes(q) ||
          x.bahan_takaran.toLowerCase().includes(q)
      )
    : all;

  listEl.innerHTML = filtered
    .map(
      (x) => `
      <div class="recipe-card" onclick="openRecipeModal(${x.id_pangan})">
        <img src="${x.herb.asset_gambar}" alt="${x.nama_olahan}" loading="lazy" />
        <div>
          <span class="herb-cat">${x.herb.nama_lokal} • ${x.herb.kategori_utama}</span>
          <h4>${x.nama_olahan}</h4>
          <p>${x.herb.nama_ilmiah}</p>
        </div>
      </div>`
    )
    .join("");
}

// ---- 10,080 Structured Functional Food & Benefit Combination Explorer ----
function initComboFilters() {
  const m = window.COMBO_MATRIX;
  if (!m) return;
  const hSel = document.getElementById("comboHerbSelect");
  const tSel = document.getElementById("comboTargetSelect");
  const fSel = document.getElementById("comboFormatSelect");
  const bSel = document.getElementById("comboBoosterSelect");

  hSel.innerHTML = `<option value="ALL">🌿 Semua Herbal (30)</option>` +
    window.HERBAL_DB.map((h) => `<option value="${h.kode_kelas}">${h.nama_lokal}</option>`).join("");
  tSel.innerHTML = `<option value="ALL">💚 Semua Manfaat (8)</option>` +
    m.targets.map((t) => `<option value="${t.id}">${t.id}</option>`).join("");
  fSel.innerHTML = `<option value="ALL">🍵 Semua Olahan (6)</option>` +
    m.formats.map((f) => `<option value="${f.id}">${f.nama}</option>`).join("");
  bSel.innerHTML = `<option value="ALL">🍯 Semua Tambahan (7)</option>` +
    m.boosters.map((b) => `<option value="${b.id}">${b.nama.split(" (")[0]}</option>`).join("");
}

function getFilteredCombos() {
  const m = window.COMBO_MATRIX;
  const hVal = document.getElementById("comboHerbSelect").value;
  const tVal = document.getElementById("comboTargetSelect").value;
  const fVal = document.getElementById("comboFormatSelect").value;
  const bVal = document.getElementById("comboBoosterSelect").value;

  const herbs = hVal === "ALL" ? window.HERBAL_DB : window.HERBAL_DB.filter((h) => h.kode_kelas === hVal);
  const targets = tVal === "ALL" ? m.targets : m.targets.filter((t) => t.id === tVal);
  const formats = fVal === "ALL" ? m.formats : m.formats.filter((f) => f.id === fVal);
  const boosters = bVal === "ALL" ? m.boosters : m.boosters.filter((b) => b.id === bVal);

  const totalMatching = herbs.length * targets.length * formats.length * boosters.length;
  const items = [];
  outer:
  for (const h of herbs) {
    for (const f of formats) {
      for (const t of targets) {
        for (const b of boosters) {
          items.push({ herb: h, format: f, target: t, booster: b });
          if (items.length >= comboLimit) break outer;
        }
      }
    }
  }
  return { totalMatching, items };
}

function renderComboResults(resetLimit = false) {
  if (resetLimit) comboLimit = 24;
  const { totalMatching, items } = getFilteredCombos();
  const sumEl = document.getElementById("comboMatchSummary");
  if (sumEl) {
    sumEl.textContent = `Menampilkan ${items.length.toLocaleString("id-ID")} dari ${totalMatching.toLocaleString("id-ID")} kombinasi cocok (total basis: ${window.COMBO_MATRIX.total.toLocaleString("id-ID")} rekomendasi)`;
  }

  const listEl = document.getElementById("comboList");
  listEl.innerHTML = items
    .map(
      (c, idx) => `
      <div class="recipe-card" onclick="openComboModal(${idx})">
        <img src="${c.herb.asset_gambar}" alt="${c.herb.nama_lokal}" loading="lazy" />
        <div>
          <span class="herb-cat">${c.target.id} • ${c.format.porsi}</span>
          <h4>${c.format.nama} ${c.herb.nama_lokal} + ${c.booster.nama.split(" (")[0]}</h4>
          <p>${c.target.fokus}</p>
        </div>
      </div>`
    )
    .join("");

  window._currentComboItems = items;
  const moreBtn = document.getElementById("comboLoadMoreBtn");
  if (moreBtn) moreBtn.classList.toggle("hidden", items.length >= totalMatching);
}

function loadMoreCombos() {
  comboLimit += 30;
  renderComboResults(false);
}

function openComboModal(idx) {
  const c = window._currentComboItems && window._currentComboItems[idx];
  if (!c) return;
  const h = c.herb;
  const f = c.format;
  const t = c.target;
  const b = c.booster;

  const modal = document.getElementById("genericModal");
  const body = document.getElementById("genericModalBody");
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="herb-cat">${h.nama_lokal} • ${t.id}</span>
      <button class="pill-btn" onclick="closeModal()">Tutup ✕</button>
    </div>
    <h2 style="font-size:18.5px;font-weight:900;color:var(--forest-deep);margin-bottom:8px;">
      ${f.nama} ${h.nama_lokal} + ${b.nama.split(" (")[0]}
    </h2>
    <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px;">
      <strong>Fokus Manfaat (${t.id}):</strong> ${t.fokus}. Mengandalkan senyawa aktif ${h.senyawa_aktif}.
    </p>
    <div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:4px;">Bahan &amp; Takaran (${f.porsi}):</div>
    <pre style="font-family:inherit;white-space:pre-wrap;font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:12px;">• ${h.nama_lokal} (${h.bagian_digunakan} segar/kering bersih, takaran saji harian)\n• ${b.nama} — ${b.peran}\n• Cairan dasar sesuai porsi (${f.porsi})</pre>
    <div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:4px;">Panduan Pengolahan:</div>
    <pre style="font-family:inherit;white-space:pre-wrap;font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px;">1. Cuci bersih ${h.nama_lokal} (${h.bagian_digunakan.toLowerCase()}).\n2. Olah dengan metode: ${f.suhu}.\n3. Saring bila perlu, padukan dengan ${b.nama} saat suhu hangat/siap saji.\n4. Konsumsi 1 porsi (${f.porsi}) per hari setelah makan.</pre>
    <div class="warn-box"><strong>⚠️ Kontraindikasi &amp; Keamanan:</strong><br/>${h.kontraindikasi}</div>
  `;
  modal.classList.remove("hidden");
}

function switchPanganMode(mode) {
  panganMode = mode;
  document.getElementById("coreRecipesPane").classList.toggle("hidden", mode !== "core");
  document.getElementById("comboExplorerPane").classList.toggle("hidden", mode !== "combo");
  document.getElementById("subTabCoreBtn").className = mode === "core" ? "btn-primary" : "btn-outline";
  document.getElementById("subTabComboBtn").className = mode === "combo" ? "btn-primary" : "btn-outline";
  if (mode === "combo") renderComboResults(true);
}

function openRecipeModal(idPangan) {
  let found = null;
  for (const h of window.HERBAL_DB) {
    for (const r of h.pangan_fungsional) {
      if (r.id_pangan === idPangan) found = { ...r, herb: h };
    }
  }
  if (!found) return;

  const modal = document.getElementById("genericModal");
  const body = document.getElementById("genericModalBody");
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="herb-cat">${found.herb.nama_lokal}</span>
      <button class="pill-btn" onclick="closeModal()">Tutup ✕</button>
    </div>
    <h2 style="font-size:19px;font-weight:900;color:var(--forest-deep);margin-bottom:10px;">${found.nama_olahan}</h2>
    <div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:4px;">Bahan &amp; Takaran:</div>
    <pre style="font-family:inherit;white-space:pre-wrap;font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:12px;">${found.bahan_takaran}</pre>
    <div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:4px;">Cara Pengolahan:</div>
    <pre style="font-family:inherit;white-space:pre-wrap;font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px;">${found.cara_pengolahan}</pre>
    <div class="warn-box"><strong>⚠️ Kontraindikasi:</strong><br/>${found.herb.kontraindikasi}</div>
  `;
  modal.classList.remove("hidden");
}

function openHistoryModal() {
  const list = getHistory();
  const modal = document.getElementById("genericModal");
  const body = document.getElementById("genericModalBody");
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h3 style="font-size:17px;font-weight:900;color:var(--forest-deep);">🕒 Riwayat Pemindaian</h3>
      <button class="pill-btn" onclick="closeModal()">Tutup ✕</button>
    </div>
    ${
      list.length === 0
        ? `<p style="font-size:13px;color:var(--text-muted);padding:18px 0;text-align:center;">Belum ada riwayat pemindaian herbal.</p>`
        : list
            .map(
              (item) => `
          <div class="recipe-card" style="margin-bottom:9px;" onclick="closeModal(); openHerbDetail('${item.kode_kelas}')">
            <img src="${item.asset_gambar}" alt="${item.nama_lokal}" />
            <div>
              <span class="herb-cat">Akurasi ${formatPct(item.confidence)}</span>
              <h4>${item.nama_lokal}</h4>
              <p>${item.tanggal}</p>
            </div>
          </div>`
            )
            .join("") +
          `<button class="btn-outline" style="width:100%;margin-top:8px;" onclick="localStorage.removeItem('${HISTORY_KEY}'); updateHistoryBadge(); openHistoryModal();">Hapus Semua Riwayat</button>`
    }
  `;
  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("genericModal").classList.add("hidden");
}

function switchTab(tab) {
  activeTab = tab;
  showView("mainView");
  document.getElementById("homeTabPane").classList.toggle("hidden", tab !== "home");
  document.getElementById("panganTabPane").classList.toggle("hidden", tab !== "pangan");
  document.getElementById("navHome").classList.toggle("active", tab === "home");
  document.getElementById("navPangan").classList.toggle("active", tab === "pangan");
  if (tab === "pangan") {
    renderRecipesList();
    if (panganMode === "combo") renderComboResults(false);
  }
}

function selectCategory(cat, btn) {
  selectedCategory = cat;
  document.querySelectorAll(".category-chip").forEach((el) => el.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderHerbsGrid();
}

function bindApkLinks() {
  const url = window.HERBAL_CONFIG.apkDownloadUrl;
  document.querySelectorAll("[data-apk-link]").forEach((a) => {
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
  });
}

// ---- Boot ----
window.addEventListener("DOMContentLoaded", () => {
  bindApkLinks();
  initComboFilters();
  renderHerbsGrid();
  updateHistoryBadge();

  document.getElementById("cameraInput").addEventListener("change", (e) => {
    handleSelectedFile(e.target.files[0]);
  });
  document.getElementById("galleryInput").addEventListener("change", (e) => {
    handleSelectedFile(e.target.files[0]);
  });
  document.getElementById("recipeSearch").addEventListener("input", renderRecipesList);

  ensureModelLoaded().catch(() => {});
});

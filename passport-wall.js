(() => {
  const maxInputBytes = 20 * 1024 * 1024;
  const maxImagePixels = 24000000;
  const maxImageEdge = 1600;
  const positions = {
    "lower-right": { x: 73, y: 74, label: "右下角" },
    "lower-left": { x: 27, y: 74, label: "左下角" },
    "upper-right": { x: 73, y: 27, label: "右上角" }
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const wait = duration => new Promise(resolve => window.setTimeout(resolve, duration));
  const formatElevation = value => {
    const elevation = Number(value);
    return Number.isFinite(elevation) ? elevation.toLocaleString("zh-TW", { maximumFractionDigits: 1 }) : "—";
  };
  const localToday = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  };
  const ascii = (bytes, start, length) => String.fromCharCode(...bytes.subarray(start, start + length));

  async function readImageDimensions(file) {
    const bytes = new Uint8Array(await file.slice(0, 512 * 1024).arrayBuffer());
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (ascii(bytes, 0, 8) === "\x89PNG\r\n\x1a\n" && bytes.length >= 24) {
      return { width: view.getUint32(16), height: view.getUint32(20) };
    }
    if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 4) === "WEBP") {
      const chunk = ascii(bytes, 12, 4);
      if (chunk === "VP8X" && bytes.length >= 30) {
        return {
          width: 1 + bytes[24] + (bytes[25] << 8) + (bytes[26] << 16),
          height: 1 + bytes[27] + (bytes[28] << 8) + (bytes[29] << 16)
        };
      }
      if (chunk === "VP8L" && bytes.length >= 25 && bytes[20] === 0x2f) {
        const bits = (bytes[21] | (bytes[22] << 8) | (bytes[23] << 16) | (bytes[24] << 24)) >>> 0;
        return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
      }
      if (chunk === "VP8 " && bytes.length >= 30 && bytes[23] === 0x9d && bytes[24] === 0x01 && bytes[25] === 0x2a) {
        return { width: view.getUint16(26, true) & 0x3fff, height: view.getUint16(28, true) & 0x3fff };
      }
    }
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;

    const startOfFrame = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
    let offset = 2;
    while (offset + 8 < bytes.length) {
      if (bytes[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      while (bytes[offset] === 0xff) offset += 1;
      const marker = bytes[offset];
      if (marker === 0xd9 || marker === 0xda) break;
      if ([0xd8, 0x01, 0xd0, 0xd1, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7].includes(marker)) {
        offset += 1;
        continue;
      }
      const segmentLength = (bytes[offset + 1] << 8) | bytes[offset + 2];
      if (segmentLength < 2) break;
      if (startOfFrame.has(marker)) {
        return {
          height: (bytes[offset + 4] << 8) | bytes[offset + 5],
          width: (bytes[offset + 6] << 8) | bytes[offset + 7]
        };
      }
      offset += segmentLength + 1;
    }
    return null;
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return `memory-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }

  async function compressPhoto(file) {
    const extension = file.name.split(".").pop().toLowerCase();
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!allowedTypes.includes(file.type) && !["jpg", "jpeg", "png", "webp"].includes(extension)) {
      throw new Error("請選擇 JPG、JPEG、PNG 或 WEBP 格式的照片。");
    }
    if (file.size > maxInputBytes) throw new Error("照片檔案需小於 20 MB，請先縮小後再選擇。");
    if (typeof createImageBitmap !== "function") {
      throw new Error("此瀏覽器無法安全處理照片，請更新瀏覽器後重試。");
    }
    const dimensions = await readImageDimensions(file);
    if (dimensions && dimensions.width * dimensions.height > maxImagePixels) {
      throw new Error("照片像素尺寸過大，請先縮小影像後再選擇。");
    }

    const bitmap = await createImageBitmap(file);
    try {
      if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > maxImagePixels) {
        throw new Error("照片像素尺寸過大，請先縮小影像後再選擇。");
      }
      const scale = Math.min(1, maxImageEdge / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("無法建立照片處理畫布。");
      context.drawImage(bitmap, 0, 0, width, height);
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(result => result ? resolve(result) : reject(new Error("照片壓縮失敗，請換一張照片再試。")), "image/jpeg", 0.84);
      });
      return { blob, width, height };
    } finally {
      bitmap.close();
    }
  }

  function profilePoints(peak) {
    const name = peak.name || "";
    if (name === "大霸尖山") return "4,46 20,37 31,14 38,8 48,8 55,16 62,39 76,46 76,58 4,58";
    if (name === "雪山") return "4,48 17,34 27,29 35,36 42,46 49,36 59,29 67,33 76,48 76,58 4,58";
    if (name === "嘉明湖") return "4,45 17,31 28,24 37,35 45,42 55,29 65,26 76,43 76,58 4,58";
    if (name === "玉山") return "4,49 20,37 34,15 41,5 48,18 61,36 76,49 76,58 4,58";
    if (name === "合歡山") return "4,46 16,33 30,26 42,22 54,28 67,34 76,46 76,58 4,58";

    let seed = Number(peak.rank) * 2654435761;
    for (const char of String(peak.id || peak.name)) seed = (seed ^ char.charCodeAt(0)) * 16777619 >>> 0;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const points = [4, 17, 30, 43, 56, 69, 76].map((x, index) => {
      let y = Math.round(18 + random() * 27);
      if (index === 0 || index === 6) y = 46;
      return `${x},${y}`;
    });
    points.push("76,58", "4,58");
    return points.join(" ");
  }

  function landmarkSvg(peak) {
    const points = profilePoints(peak);
    return `<svg viewBox="0 0 80 62" aria-hidden="true"><polygon points="${points}" fill="#687f52" stroke="#17382b" stroke-width="3" stroke-linejoin="round"/><path d="M7 51h66v6H7z" fill="#b28b4d"/><path d="M39 19l5-8 5 10-5-3z" fill="#f3e8c5"/></svg>`;
  }

  function stampSvg(record, peak) {
    const name = esc(peak.name);
    const rank = String(peak.rank).padStart(3, "0");
    const elevation = formatElevation(peak.elevation);
    const date = esc(record.summitDate || "");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200">
      <rect x="5" y="5" width="350" height="190" rx="18" fill="#f3e9d0" fill-opacity=".92" stroke="#9e4337" stroke-width="8" stroke-dasharray="2 5"/>
      <rect x="15" y="15" width="330" height="170" rx="12" fill="none" stroke="#9e4337" stroke-width="2"/>
      <text x="180" y="39" text-anchor="middle" fill="#913a31" font-family="Arial,sans-serif" font-size="18" font-weight="800" letter-spacing="2">SUMMIT MEMORY</text>
      <svg x="27" y="52" width="82" height="64" viewBox="0 0 80 62">${landmarkSvg(peak).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg>
      <text x="225" y="77" text-anchor="middle" fill="#17382b" font-family="sans-serif" font-size="21" font-weight="800">${name}</text>
      <text x="225" y="103" text-anchor="middle" fill="#17382b" font-family="Arial,sans-serif" font-size="15" font-weight="700">#${rank} · ${elevation} M</text>
      <text x="225" y="127" text-anchor="middle" fill="#913a31" font-family="Arial,sans-serif" font-size="14" font-weight="700">${date}</text>
      <text x="180" y="164" text-anchor="middle" fill="#913a31" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="1">TAIWAN · SELF-REPORTED</text>
    </svg>`;
  }

  function positionFor(record) {
    return positions[record.stampPosition && record.stampPosition.key] || positions["lower-right"];
  }

  function fileInputMarkup(className, label) {
    return `<input class="${className}" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" aria-label="${label}" hidden>`;
  }

  function createSection({ peaks, onRecordsChanged }) {
    const section = document.createElement("section");
    section.className = "summit-wall pixel-frame";
    const peakList = Array.isArray(peaks) ? peaks : [];
    const peakMap = new Map(peakList.map(peak => [peak.id, peak]));
    const photoUrls = new Map();
    let pendingPhoto = null;
    let pendingUrl = null;
    let records = [];

    section.innerHTML = `
      <div class="wall-heading">
        <div><div class="eyebrow">SUMMIT MEMORY WALL</div><h2>我的登頂紀念牆</h2></div>
        <span class="wall-local-tag">本機保存</span>
      </div>
      <p class="wall-intro">每一次登頂，都是值得收藏的回憶。上傳你的登山照片，留下專屬於你的山岳印記。</p>
      <p class="wall-disclaimer">照片與日期由使用者自行提供，系統不會驗證是否實際登頂，也不代表官方認證。</p>
      <p class="wall-storage-warning">照片只存於此瀏覽器與裝置；更換裝置或清除網站資料可能導致紀錄遺失。</p>
      <div class="wall-upload-panel">
        <button type="button" class="pixel-button wall-upload-trigger" data-open-upload disabled>＋ 上傳登頂照片</button>
        ${fileInputMarkup("wall-photo-input", "選擇登山照片")}
        <div class="wall-setup" data-setup hidden>
          <div class="wall-preview-frame"><img data-preview alt="所選登山照片預覽"></div>
          <div class="wall-form-side">
            <p class="helper-text">照片需小於 20 MB，並在本機縮小至最長邊 1600 像素，以降低儲存空間與記憶體用量。</p>
            <form data-new-memory>
              <label class="wall-field">搜尋百岳<input type="search" data-mountain-search placeholder="輸入山名，例如：奇萊北峰" autocomplete="off"></label>
              <label class="wall-field">選擇山岳<select data-mountain required><option value="">從 ${peakList.length} 座百岳中選擇</option>${peakList.map(peak => `<option value="${esc(peak.id)}">${esc(peak.name)} · ${formatElevation(peak.elevation)} m</option>`).join("")}</select></label>
              <p class="wall-selected-peak" data-peak-summary aria-live="polite">選擇山岳後顯示名稱與海拔。</p>
              <label class="wall-field">登頂日期<input type="date" data-summit-date required value="${localToday()}"></label>
              <label class="wall-field">登山心得（選填）<textarea data-note rows="3" maxlength="1000" placeholder="記下這次旅程的片段，最多 1000 字"></textarea></label>
              <div class="wall-form-actions"><button type="button" class="pixel-button light" data-cancel-upload>取消</button><button type="button" class="pixel-button light" data-reselect>重新選擇照片</button><button type="submit" class="pixel-button" data-save-memory>加入紀念牆</button></div>
            </form>
          </div>
        </div>
      </div>
      <p class="wall-status" role="status" aria-live="polite">正在開啟本機相簿……</p>
      <div class="wall-collection-heading"><h3>珍藏的山岳回憶</h3><span data-memory-count>0 張照片</span></div>
      <div class="wall-grid" data-wall-grid><p class="wall-empty">完成照片上傳後，回憶會收藏在這裡。</p></div>
      <dialog class="wall-viewer" aria-label="登頂紀念照檢視器"><button type="button" class="pixel-button light" data-close-view>關閉</button><img data-view-image alt=""><p data-view-caption></p></dialog>`;

    const status = section.querySelector(".wall-status");
    const grid = section.querySelector("[data-wall-grid]");
    const uploadInput = section.querySelector(".wall-photo-input");
    const setup = section.querySelector("[data-setup]");
    const preview = section.querySelector("[data-preview]");
    const form = section.querySelector("[data-new-memory]");
    const mountainSearch = section.querySelector("[data-mountain-search]");
    const mountainSelect = section.querySelector("[data-mountain]");
    const dateInput = section.querySelector("[data-summit-date]");
    const noteInput = section.querySelector("[data-note]");
    const viewer = section.querySelector(".wall-viewer");
    const viewImage = section.querySelector("[data-view-image]");
    const viewCaption = section.querySelector("[data-view-caption]");

    function setStatus(message, isError = false) {
      status.textContent = message;
      status.classList.toggle("is-error", isError);
    }

    function clearPendingPhoto() {
      pendingPhoto = null;
      if (pendingUrl) URL.revokeObjectURL(pendingUrl);
      pendingUrl = null;
      preview.removeAttribute("src");
      setup.hidden = true;
      uploadInput.value = "";
      form.reset();
      dateInput.value = localToday();
      mountainSelect.value = "";
      section.querySelector("[data-peak-summary]").textContent = "選擇山岳後顯示名稱與海拔。";
    }

    function revokePhotoUrls() {
      for (const url of photoUrls.values()) URL.revokeObjectURL(url);
      photoUrls.clear();
    }

    function renderCard(record) {
      const peak = peakMap.get(record.mountainId);
      if (!peak || !record.photoBlob) {
        return `<article class="wall-card wall-card-error" data-record-id="${esc(record.id)}"><p>這筆紀念記錄缺少對應的百岳資料或照片資料，無法顯示。</p><button type="button" class="pixel-button light" data-action="delete">刪除此記錄</button></article>`;
      }
      const photoUrl = URL.createObjectURL(record.photoBlob);
      photoUrls.set(record.id, photoUrl);
      const position = positionFor(record);
      const dateLabel = esc(record.summitDate || "未填日期");
      const elevation = formatElevation(peak.elevation);
      const stamp = record.isStamped ? `<div class="wall-stamp-overlay" style="--stamp-x:${position.x}%;--stamp-y:${position.y}%">${stampSvg(record, peak)}</div>` : "";
      const pin = record.isPinned
        ? `<span class="wall-pin-visual" aria-label="已插入圖釘"><svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C6 1 2 5 2 11c0 7 10 19 10 19s10-12 10-19C22 5 18 1 12 1z" fill="#c94d3c" stroke="#17382b" stroke-width="2"/><circle cx="12" cy="11" r="3" fill="#f4e6bc"/></svg></span>`
        : `<button type="button" class="wall-pin-action" data-action="pin"><svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C6 1 2 5 2 11c0 7 10 19 10 19s10-12 10-19C22 5 18 1 12 1z" fill="#c94d3c" stroke="#17382b" stroke-width="2"/><circle cx="12" cy="11" r="3" fill="#f4e6bc"/></svg><span>插入圖釘</span></button>`;
      const flowButton = record.isStamped ? `<p class="wall-complete-note">恭喜完成登頂紀錄！<small>個人紀念，不代表官方驗證</small></p>`
        : record.isPinned ? `<button type="button" class="pixel-button wall-flow-button" data-action="stamp">蓋上登頂紀念章</button>`
          : `<p class="wall-flow-hint">先將圖釘插入照片，才能蓋上紀念章。</p>`;
      const options = Object.entries(positions).map(([key, value]) => `<option value="${key}" ${record.stampPosition && record.stampPosition.key === key ? "selected" : ""}>${value.label}</option>`).join("");
      return `<article class="wall-card" data-record-id="${esc(record.id)}">
        <div class="wall-photo-frame">
          <img class="wall-photo" src="${photoUrl}" alt="${esc(peak.name)}登頂紀念照片" loading="lazy">
          ${pin}${stamp}
          ${!record.isPinned ? `<span class="wall-unpinned-label">尚未固定</span>` : ""}
        </div>
        <div class="wall-card-body">
          <div class="wall-card-title"><h4>${esc(peak.name)}</h4><span class="wall-elevation">${elevation} m</span></div>
          <p class="wall-date">登頂日期：<time datetime="${dateLabel}">${dateLabel}</time></p>
          ${record.note ? `<p class="wall-note">${esc(record.note)}</p>` : `<p class="wall-note wall-note-empty">尚未寫下心得</p>`}
          ${flowButton}
          <label class="wall-position-field"><span>印章位置</span><select data-action="position" aria-label="選擇印章位置">${options}</select></label>
          <form class="wall-edit-form" data-action="edit-form" hidden>
            <label class="wall-field">登頂日期<input type="date" name="summitDate" required value="${esc(record.summitDate || "")}"></label>
            <label class="wall-field">登山心得（選填）<textarea name="note" rows="3" maxlength="1000">${esc(record.note || "")}</textarea></label>
            <div class="wall-form-actions"><button type="button" class="pixel-button light" data-action="cancel-edit">取消</button><button type="submit" class="pixel-button">儲存修改</button></div>
          </form>
          ${fileInputMarkup("wall-replace-input", `重新上傳${peak.name}的照片`)}
          <div class="wall-card-actions">
            <button type="button" class="pixel-button light" data-action="view">查看照片</button>
            <button type="button" class="pixel-button light" data-action="edit">編輯日期／心得</button>
            <button type="button" class="pixel-button light" data-action="replace">重新上傳照片</button>
            <button type="button" class="pixel-button light" data-action="download" ${record.isStamped ? "" : "disabled"}>下載我的登頂紀念照</button>
            <button type="button" class="pixel-button danger" data-action="delete">刪除照片</button>
          </div>
        </div>
      </article>`;
    }

    async function refresh() {
      records = await window.SummitPassportStorage.getAll();
      records.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      revokePhotoUrls();
      grid.innerHTML = records.length ? records.map(renderCard).join("") : `<p class="wall-empty">尚未收藏照片。選擇一張登山回憶，從插入圖釘開始完成你的紀念流程。</p>`;
      section.querySelector("[data-memory-count]").textContent = `${records.length} 張照片`;
      if (typeof onRecordsChanged === "function") onRecordsChanged(records);
    }

    async function addPendingPhoto() {
      if (!pendingPhoto) {
        setStatus("請先選擇照片。", true);
        return;
      }
      const peak = peakMap.get(mountainSelect.value);
      if (!peak) {
        setStatus("請從完整百岳清單中選擇山岳。", true);
        mountainSelect.focus();
        return;
      }
      if (!dateInput.value) {
        setStatus("請填寫登頂日期。", true);
        dateInput.focus();
        return;
      }
      const saveButton = section.querySelector("[data-save-memory]");
      saveButton.disabled = true;
      try {
        const record = {
          id: makeId(),
          mountainId: peak.id,
          mountainName: peak.name,
          mountainRank: Number(peak.rank),
          elevation: Number(peak.elevation),
          photoBlob: pendingPhoto.blob,
          photoName: pendingPhoto.name,
          photoMimeType: pendingPhoto.blob.type,
          summitDate: dateInput.value,
          note: noteInput.value.trim(),
          isPinned: false,
          isStamped: false,
          stampPosition: { key: "lower-right", x: 73, y: 74 },
          createdAt: new Date().toISOString()
        };
        await window.SummitPassportStorage.put(record);
        clearPendingPhoto();
        await refresh();
        setStatus("照片已加入紀念牆；完成插釘與蓋章後，才會新增護照登頂紀錄。");
      } catch (error) {
        setStatus(`照片無法保存：${error.message || "本機儲存空間不可用。"}`, true);
      } finally {
        saveButton.disabled = false;
      }
    }

    function getRecord(id) {
      return records.find(record => record.id === id);
    }

    async function updateRecord(record) {
      await window.SummitPassportStorage.put(record);
      await refresh();
    }

    async function downloadMemory(record, peak) {
      const bitmap = await createImageBitmap(record.photoBlob);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("無法建立紀念照下載畫布。");
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        const position = positionFor(record);
        const stampWidth = Math.min(canvas.width * 0.48, 620, canvas.height * 0.72);
        const stampHeight = stampWidth * (200 / 360);
        const centerX = canvas.width * position.x / 100;
        const centerY = canvas.height * position.y / 100;
        const stampBlob = new Blob([stampSvg(record, peak)], { type: "image/svg+xml;charset=utf-8" });
        const stampUrl = URL.createObjectURL(stampBlob);
        try {
          const stampImage = new Image();
          stampImage.src = stampUrl;
          await stampImage.decode();
          context.save();
          context.translate(centerX, centerY);
          context.rotate(-0.12);
          context.drawImage(stampImage, -stampWidth / 2, -stampHeight / 2, stampWidth, stampHeight);
          context.restore();
        } finally {
          URL.revokeObjectURL(stampUrl);
        }
        const downloadBlob = await new Promise((resolve, reject) => {
          canvas.toBlob(result => result ? resolve(result) : reject(new Error("紀念照合成失敗，請重試。")), "image/jpeg", 0.92);
        });
        const downloadUrl = URL.createObjectURL(downloadBlob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = `${peak.id}-${record.summitDate}-summit-memory.jpg`;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
      } finally {
        bitmap.close();
      }
    }

    function openViewer(record, peak) {
      const url = photoUrls.get(record.id);
      if (!url) throw new Error("照片預覽尚未就緒，請稍後再試。");
      viewImage.src = url;
      viewImage.alt = `${peak.name}登頂紀念照片`;
      viewCaption.textContent = `${peak.name} · ${formatElevation(peak.elevation)} m · ${record.summitDate} · 個人自述`;
      viewer.showModal();
    }

    section.querySelector("[data-open-upload]").addEventListener("click", () => uploadInput.click());
    uploadInput.addEventListener("change", async () => {
      const file = uploadInput.files && uploadInput.files[0];
      uploadInput.value = "";
      if (!file) return;
      pendingPhoto = null;
      if (pendingUrl) URL.revokeObjectURL(pendingUrl);
      pendingUrl = null;
      preview.removeAttribute("src");
      setStatus("正在處理照片……");
      try {
        const processed = await compressPhoto(file);
        pendingPhoto = { ...processed, name: file.name };
        if (pendingUrl) URL.revokeObjectURL(pendingUrl);
        pendingUrl = URL.createObjectURL(processed.blob);
        preview.src = pendingUrl;
        setup.hidden = false;
        setStatus("照片預覽已就緒；請選擇對應山岳、日期並加入紀念牆。");
      } catch (error) {
        setStatus(`無法使用這張照片：${error.message || "影像讀取失敗。"}`, true);
      }
    });
    section.querySelector("[data-reselect]").addEventListener("click", () => uploadInput.click());
    section.querySelector("[data-cancel-upload]").addEventListener("click", () => {
      clearPendingPhoto();
      setStatus("已取消這次照片選擇。");
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      void addPendingPhoto();
    });
    mountainSearch.addEventListener("input", () => {
      const query = mountainSearch.value.trim().toLocaleLowerCase();
      for (const option of mountainSelect.options) {
        if (!option.value) {
          option.hidden = false;
          continue;
        }
        const peak = peakMap.get(option.value);
        option.hidden = Boolean(query) && !`${peak.name} ${peak.rank}`.toLocaleLowerCase().includes(query);
      }
      if (mountainSelect.selectedOptions[0] && mountainSelect.selectedOptions[0].hidden) mountainSelect.value = "";
    });
    mountainSelect.addEventListener("change", () => {
      const peak = peakMap.get(mountainSelect.value);
      section.querySelector("[data-peak-summary]").textContent = peak
        ? `${peak.name} · ${formatElevation(peak.elevation)} m · 百岳第 ${peak.rank} 座`
        : "選擇山岳後顯示名稱與海拔。";
    });

    grid.addEventListener("click", async event => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const card = button.closest("[data-record-id]");
      if (!card) return;
      const record = getRecord(card.dataset.recordId);
      if (!record) return;
      const peak = peakMap.get(record.mountainId);
      const action = button.dataset.action;
      try {
        if (action === "view") {
          openViewer(record, peak);
        } else if (action === "edit") {
          card.querySelector(".wall-edit-form").hidden = false;
          button.hidden = true;
        } else if (action === "cancel-edit") {
          const editForm = button.closest("form");
          editForm.hidden = true;
          card.querySelector('[data-action="edit"]').hidden = false;
        } else if (action === "pin") {
          button.classList.add("is-inserting");
          button.disabled = true;
          await wait(620);
          await updateRecord({ ...record, isPinned: true, pinnedAt: new Date().toISOString() });
          setStatus(`${peak.name}照片已插入圖釘，現在可以蓋上專屬紀念章。`);
        } else if (action === "stamp") {
          button.disabled = true;
          const overlay = card.querySelector(".wall-photo-frame");
          const stamp = document.createElement("div");
          const position = positionFor(record);
          stamp.className = "wall-stamp-overlay is-stamping";
          stamp.style.setProperty("--stamp-x", `${position.x}%`);
          stamp.style.setProperty("--stamp-y", `${position.y}%`);
          stamp.innerHTML = stampSvg(record, peak);
          overlay.append(stamp);
          await wait(680);
          await updateRecord({ ...record, isStamped: true, stampedAt: new Date().toISOString() });
          setStatus("恭喜完成登頂紀錄！這是使用者自行提供的紀念資料，並非官方驗證。");
        } else if (action === "replace") {
          card.querySelector(".wall-replace-input").click();
        } else if (action === "download") {
          if (!record.isStamped) throw new Error("請先完成蓋章流程，再下載紀念照。");
          await downloadMemory(record, peak);
          setStatus("已合成並下載包含照片、專屬印章、山名、海拔與日期的紀念照。");
        } else if (action === "delete") {
          if (!window.confirm(`確定刪除「${peak ? peak.name : "此山岳"}」的照片與紀念記錄？此操作無法復原。`)) return;
          await window.SummitPassportStorage.delete(record.id);
          await refresh();
          setStatus("照片與紀念記錄已從本機移除。");
        }
      } catch (error) {
        setStatus(`操作未完成：${error.message || "本機資料或照片處理失敗。"}`, true);
      }
    });

    grid.addEventListener("change", async event => {
      const target = event.target;
      const card = target.closest("[data-record-id]");
      if (!card) return;
      const record = getRecord(card.dataset.recordId);
      if (!record) return;
      if (target.matches('[data-action="position"]')) {
        const position = positions[target.value];
        if (!position) return;
        try {
          await updateRecord({ ...record, stampPosition: { key: target.value, x: position.x, y: position.y } });
          setStatus(`印章位置已更新為${position.label}。`);
        } catch (error) {
          setStatus(`無法更新印章位置：${error.message || "本機儲存失敗。"}`, true);
        }
        return;
      }
      if (!target.matches(".wall-replace-input")) return;
      const file = target.files && target.files[0];
      target.value = "";
      if (!file) return;
      if (!window.confirm("重新上傳會重置這張照片的圖釘與印章，必須重新完成打卡流程。要繼續嗎？")) return;
      try {
        setStatus("正在處理替換照片……");
        const processed = await compressPhoto(file);
        const updated = {
          ...record,
          photoBlob: processed.blob,
          photoName: file.name,
          photoMimeType: processed.blob.type,
          isPinned: false,
          isStamped: false,
          pinnedAt: null,
          stampedAt: null
        };
        await updateRecord(updated);
        setStatus("照片已重新上傳；請重新插入圖釘並蓋章。");
      } catch (error) {
        setStatus(`無法重新上傳照片：${error.message || "影像或本機儲存失敗。"}`, true);
      }
    });

    grid.addEventListener("submit", async event => {
      if (!event.target.matches(".wall-edit-form")) return;
      event.preventDefault();
      const card = event.target.closest("[data-record-id]");
      const record = getRecord(card.dataset.recordId);
      const fields = new FormData(event.target);
      const summitDate = String(fields.get("summitDate") || "");
      if (!summitDate) {
        setStatus("請填寫登頂日期。", true);
        return;
      }
      try {
        await updateRecord({ ...record, summitDate, note: String(fields.get("note") || "").trim() });
        setStatus("登頂日期與心得已儲存。");
      } catch (error) {
        setStatus(`無法儲存修改：${error.message || "本機儲存失敗。"}`, true);
      }
    });

    section.querySelector("[data-close-view]").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => {
      if (event.target === viewer) viewer.close();
    });

    void (async () => {
      try {
        await refresh();
        section.querySelector("[data-open-upload]").disabled = false;
        setStatus("照片只儲存在此瀏覽器的本機資料庫，不會上傳至伺服器。");
      } catch (error) {
        setStatus(`無法開啟本機照片資料庫：${error.message || "IndexedDB 不可用。"} 請使用支援 IndexedDB 的瀏覽器或透過本機 HTTP 伺服器開啟網站。`, true);
      }
    })();

    return section;
  }

  window.SummitPassportWall = Object.freeze({ createSection });
})();

/**
 * Asset Loader:
 * - Giải mã APNG thành từng frame riêng biệt (hỗ trợ đầy đủ 5/6/7/8 frame và tự căn tâm).
 * - Cắt sprite sheet dạng grid & 16 hướng (BFS 8-connected giữ đúng 16 thành phần lớn nhất).
 */

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ img, ok: true });
    img.onerror = () => resolve({ img: null, ok: false });
    img.src = typeof src === 'string' ? src.normalize('NFC') : src;
  });
}

// Bảng CRC32 để dựng lại chunk PNG hợp lệ khi tách frame APNG
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[n] = c;
}
function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(typeStr, data) {
  const chunk = new Uint8Array(12 + data.length);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) chunk[4 + i] = typeStr.charCodeAt(i);
  chunk.set(data, 8);
  const crc = crc32(chunk.subarray(4, 8 + data.length));
  view.setUint32(8 + data.length, crc);
  return chunk;
}

function concatUint8(arrays) {
  let total = 0;
  for (const a of arrays) total += a.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const a of arrays) {
    out.set(a, off);
    off += a.length;
  }
  return out;
}

function trimCanvasBox(canvas) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  const data = ctx.getImageData(0, 0, width, height).data;
  let minX = width, maxX = 0, minY = height, maxY = 0;
  let found = false;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 15) {
        found = true;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (!found) return { canvas, sw: width, sh: height };
  const sw = maxX - minX + 1;
  const sh = maxY - minY + 1;
  const out = document.createElement('canvas');
  out.width = sw;
  out.height = sh;
  out.getContext('2d').drawImage(canvas, minX, minY, sw, sh, 0, 0, sw, sh);
  return { canvas: out, sw, sh };
}

/**
 * Giải mã APNG thành danh sách các frame canvas.
 * Nếu cfg.anchorX / cfg.anchorY được đặt, giữ nguyên kích thước gốc và neo đúng tâm (không bị nhảy frame).
 */
async function decodeAPNGSheet(url, cfg = {}) {
  const fps = cfg.fps || 16;
  const duration = cfg.duration || null;
  const hasAnchor = typeof cfg.anchorX === 'number' && typeof cfg.anchorY === 'number';
  const resp = await fetch(url);
  if (!resp.ok) return null;
  const buf = await resp.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const view = new DataView(buf);

  const PNG_SIG = bytes.subarray(0, 8);
  let pos = 8;
  let ihdrData = null;
  let width = 0, height = 0;
  let hasAcTL = false;
  const sharedChunks = [];
  const framesMeta = [];
  let curFcTL = null;
  let curDataChunks = [];

  while (pos + 8 <= bytes.length) {
    const len = view.getUint32(pos);
    const type = String.fromCharCode(bytes[pos + 4], bytes[pos + 5], bytes[pos + 6], bytes[pos + 7]);
    const data = bytes.subarray(pos + 8, pos + 8 + len);
    pos += 12 + len;

    if (type === 'IHDR') {
      ihdrData = new Uint8Array(data);
      const dv = new DataView(ihdrData.buffer, ihdrData.byteOffset, ihdrData.byteLength);
      width = dv.getUint32(0);
      height = dv.getUint32(4);
    } else if (type === 'acTL') {
      hasAcTL = true;
    } else if (type === 'PLTE' || type === 'tRNS' || type === 'gAMA' || type === 'cHRM' || type === 'sRGB') {
      sharedChunks.push(makeChunk(type, data));
    } else if (type === 'fcTL') {
      if (curFcTL && curDataChunks.length > 0) {
        framesMeta.push({ fctl: curFcTL, chunks: curDataChunks });
      }
      const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
      curFcTL = {
        w: dv.getUint32(4),
        h: dv.getUint32(8),
        x: dv.getUint32(12),
        y: dv.getUint32(16),
        disposeOp: data[24],
        blendOp: data[25]
      };
      curDataChunks = [];
    } else if (type === 'IDAT') {
      curDataChunks.push(makeChunk('IDAT', data));
    } else if (type === 'fdAT') {
      curDataChunks.push(makeChunk('IDAT', data.subarray(4)));
    } else if (type === 'IEND') {
      if (curFcTL && curDataChunks.length > 0) {
        framesMeta.push({ fctl: curFcTL, chunks: curDataChunks });
      }
      break;
    }
  }

  if (!hasAcTL || framesMeta.length === 0) {
    const res = await loadImage(url);
    if (!res.ok) return null;
    const c = document.createElement('canvas');
    c.width = res.img.width;
    c.height = res.img.height;
    c.getContext('2d').drawImage(res.img, 0, 0);
    const trimmed = trimCanvasBox(c);
    return {
      canvases: [trimmed.canvas],
      frames: 1,
      fps,
      duration,
      maxDim: Math.max(trimmed.sw, trimmed.sh, 1)
    };
  }

  const master = document.createElement('canvas');
  master.width = width;
  master.height = height;
  const mctx = master.getContext('2d');
  const iendChunk = makeChunk('IEND', new Uint8Array(0));
  const canvases = [];
  let maxDim = 1;

  for (const fm of framesMeta) {
    const { w, h, x, y, disposeOp, blendOp } = fm.fctl;
    let prevSnapshot = null;
    if (disposeOp === 2) {
      prevSnapshot = mctx.getImageData(0, 0, width, height);
    }

    const frameIhdr = new Uint8Array(ihdrData);
    const fdv = new DataView(frameIhdr.buffer);
    fdv.setUint32(0, w);
    fdv.setUint32(4, h);

    const pngBytes = concatUint8([
      PNG_SIG,
      makeChunk('IHDR', frameIhdr),
      ...sharedChunks,
      ...fm.chunks,
      iendChunk
    ]);
    const blobUrl = URL.createObjectURL(new Blob([pngBytes], { type: 'image/png' }));
    const { img, ok } = await loadImage(blobUrl);
    URL.revokeObjectURL(blobUrl);

    if (ok) {
      if (blendOp === 0) mctx.clearRect(x, y, w, h);
      mctx.drawImage(img, x, y);
    }

    if (hasAnchor) {
      const snap = document.createElement('canvas');
      snap.width = width;
      snap.height = height;
      snap.getContext('2d').drawImage(master, 0, 0);
      canvases.push(snap);
      maxDim = Math.max(maxDim, width, height);
    } else {
      const trimmed = trimCanvasBox(master);
      canvases.push(trimmed.canvas);
      maxDim = Math.max(maxDim, trimmed.sw, trimmed.sh);
    }

    if (disposeOp === 1) {
      mctx.clearRect(x, y, w, h);
    } else if (disposeOp === 2 && prevSnapshot) {
      mctx.putImageData(prevSnapshot, 0, 0);
    }
  }

  return {
    canvases,
    frames: canvases.length,
    fps,
    duration,
    maxDim,
    anchorX: hasAnchor ? cfg.anchorX : 0.5,
    anchorY: hasAnchor ? cfg.anchorY : 0.5
  };
}

/**
 * Tách thành phần bằng BFS 8-connected; khi targetCount = 16 giữ đúng 16 thành phần lớn nhất
 * để không bị kẹp thêm hạt bụi sáng làm lệch góc 16 hướng.
 */
function detectComponentsBFS(img, rowBands = 2, minPixels = 45, targetCount = 0) {
  const off = document.createElement('canvas');
  off.width = img.width;
  off.height = img.height;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0);

  const { width, height } = off;
  const data = octx.getImageData(0, 0, width, height).data;
  const visited = new Uint8Array(width * height);
  let boxes = [];

  const isVisible = (idx) => {
    const p = idx * 4;
    return data[p + 3] > 20 && (data[p] > 12 || data[p + 1] > 12 || data[p + 2] > 12);
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const start = y * width + x;
      if (visited[start] || !isVisible(start)) continue;

      let minX = x, maxX = x, minY = y, maxY = y;
      const queue = [start];
      visited[start] = 1;
      let count = 0;

      while (queue.length > 0) {
        const cur = queue.pop();
        const cx = cur % width;
        const cy = (cur - cx) / width;
        count++;

        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;

        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
            const nIdx = ny * width + nx;
            if (!visited[nIdx] && isVisible(nIdx)) {
              visited[nIdx] = 1;
              queue.push(nIdx);
            }
          }
        }
      }

      if (count >= minPixels) {
        const pad = 2;
        const sx = Math.max(0, minX - pad);
        const sy = Math.max(0, minY - pad);
        const sw = Math.min(width - sx, maxX - minX + 1 + pad * 2);
        const sh = Math.min(height - sy, maxY - minY + 1 + pad * 2);
        boxes.push({ count, sx, sy, sw, sh, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 });
      }
    }
  }

  if (targetCount > 0 && boxes.length > targetCount) {
    boxes.sort((a, b) => b.count - a.count);
    boxes = boxes.slice(0, targetCount);
  }

  const rowHeight = height / rowBands;
  boxes.sort((a, b) => {
    const rowA = Math.floor(a.cy / rowHeight);
    const rowB = Math.floor(b.cy / rowHeight);
    if (rowA !== rowB) return rowA - rowB;
    return a.cx - b.cx;
  });

  return boxes;
}

function buildTrimmedGridBoxes(img, cols, rows, totalFrames) {
  const off = document.createElement('canvas');
  off.width = img.width;
  off.height = img.height;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0);

  const { width, height } = off;
  const data = octx.getImageData(0, 0, width, height).data;
  const cw = width / cols;
  const ch = height / rows;
  const boxes = [];

  for (let i = 0; i < totalFrames; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x0 = Math.floor(col * cw);
    const y0 = Math.floor(row * ch);
    const x1 = Math.min(width, Math.floor((col + 1) * cw));
    const y1 = Math.min(height, Math.floor((row + 1) * ch));

    let minX = x1, maxX = x0, minY = y1, maxY = y0;
    let found = false;

    for (let y = y0; y < y1; y++) {
      for (let x = x0; x < x1; x++) {
        const p = (y * width + x) * 4;
        if (data[p + 3] > 20 && (data[p] > 18 || data[p + 1] > 18 || data[p + 2] > 18)) {
          found = true;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (found) {
      boxes.push({ sx: minX, sy: minY, sw: maxX - minX + 1, sh: maxY - minY + 1 });
    } else {
      boxes.push({ sx: x0, sy: y0, sw: Math.max(1, x1 - x0), sh: Math.max(1, y1 - y0) });
    }
  }
  return boxes;
}

/**
 * Cắt lưới đều giữ nguyên tâm ô (không trim từng frame), tránh hiệu ứng bị nhảy hoặc tua ngang.
 */
function buildRawGridBoxes(img, cols, rows, totalFrames) {
  const cw = img.width / cols;
  const ch = img.height / rows;
  const boxes = [];
  for (let i = 0; i < totalFrames; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    boxes.push({
      sx: Math.floor(col * cw),
      sy: Math.floor(row * ch),
      sw: Math.max(1, Math.floor(cw)),
      sh: Math.max(1, Math.floor(ch))
    });
  }
  return boxes;
}

function detectColumnSegments16(img) {
  const off = document.createElement('canvas');
  off.width = img.width;
  off.height = img.height;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0);

  const { width, height } = off;
  const data = octx.getImageData(0, 0, width, height).data;
  const colHas = new Uint8Array(width);
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      if (data[(y * width + x) * 4 + 3] > 20) {
        colHas[x] = 1;
        break;
      }
    }
  }

  let segs = [];
  let inSeg = false, start = 0;
  for (let x = 0; x < width; x++) {
    if (colHas[x] && !inSeg) { inSeg = true; start = x; }
    else if (!colHas[x] && inSeg) { inSeg = false; segs.push([start, x]); }
  }
  if (inSeg) segs.push([start, width]);

  // Lọc bỏ nhiễu < 4px rồi giữ đúng 16 cột
  segs = segs.filter(([a, b]) => (b - a) >= 4);
  if (segs.length > 16) {
    segs = segs.slice().sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, 16);
    segs.sort((a, b) => a[0] - b[0]);
  }

  return segs.map(([x0, x1]) => {
    let minY = height, maxY = 0;
    for (let y = 0; y < height; y++) {
      for (let x = x0; x < x1; x++) {
        if (data[(y * width + x) * 4 + 3] > 20) {
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    return { sx: x0, sy: minY, sw: x1 - x0, sh: Math.max(1, maxY - minY + 1) };
  });
}

/**
 * Tách tự động nhiều hàng & nhiều cột cho các sprite sheet 360° (64, 80, 96, 100, 128 frame)
 * hoặc sheet hiệu ứng nổ nhiều hàng.
 */
function detectMultiRowFrames(img, expectedRows = 0, minPixels = 35, colGap = 2, splitWide = 0, minWidth = 4) {
  const off = document.createElement('canvas');
  off.width = img.width;
  off.height = img.height;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0);

  const { width, height } = off;
  const data = octx.getImageData(0, 0, width, height).data;

  const isBright = (p) => data[p + 3] > 20 && (data[p] > 18 || data[p + 1] > 18 || data[p + 2] > 18);

  let rowBands = [];
  if (expectedRows > 0) {
    const rh = height / expectedRows;
    for (let r = 0; r < expectedRows; r++) {
      rowBands.push([Math.floor(r * rh), Math.floor((r + 1) * rh)]);
    }
  } else {
    const rowHas = new Uint8Array(height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (isBright((y * width + x) * 4)) { rowHas[y] = 1; break; }
      }
    }
    let inR = false, rs = 0;
    for (let y = 0; y < height; y++) {
      if (rowHas[y] && !inR) { inR = true; rs = y; }
      else if (!rowHas[y] && inR) { inR = false; rowBands.push([rs, y]); }
    }
    if (inR) rowBands.push([rs, height]);
    const merged = [];
    for (const rb of rowBands) {
      if (merged.length && rb[0] - merged[merged.length - 1][1] <= 3) merged[merged.length - 1][1] = rb[1];
      else merged.push(rb);
    }
    rowBands = merged;
  }

  const boxes = [];
  for (const [ry0, ry1] of rowBands) {
    const colHas = new Uint8Array(width);
    for (let x = 0; x < width; x++) {
      for (let y = ry0; y < ry1; y++) {
        if (isBright((y * width + x) * 4)) { colHas[x] = 1; break; }
      }
    }
    let cols = [], inC = false, cs = 0;
    for (let x = 0; x < width; x++) {
      if (colHas[x] && !inC) { inC = true; cs = x; }
      else if (!colHas[x] && inC) { inC = false; cols.push([cs, x]); }
    }
    if (inC) cols.push([cs, width]);

    const mcols = [];
    for (const c of cols) {
      if (mcols.length && c[0] - mcols[mcols.length - 1][1] <= colGap) mcols[mcols.length - 1][1] = c[1];
      else mcols.push(c);
    }

    const finalCols = [];
    for (const [x0, x1] of mcols) {
      const bw = x1 - x0;
      if (splitWide > 0 && bw > splitWide * 1.35) {
        const n = Math.max(2, Math.round(bw / splitWide));
        const step = bw / n;
        for (let k = 0; k < n; k++) {
          finalCols.push([Math.floor(x0 + k * step), Math.floor(x0 + (k + 1) * step)]);
        }
      } else {
        finalCols.push([x0, x1]);
      }
    }

    for (const [x0, x1] of finalCols) {
      if (x1 - x0 < minWidth) continue;
      let minY = ry1, maxY = ry0, pix = 0;
      for (let y = ry0; y < ry1; y++) {
        for (let x = x0; x < x1; x++) {
          if (isBright((y * width + x) * 4)) {
            pix++;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (pix >= minPixels && maxY >= minY) {
        boxes.push({ sx: x0, sy: minY, sw: x1 - x0, sh: maxY - minY + 1 });
      }
    }
  }
  return boxes;
}

/**
 * Cắt từng frame theo khoảng trống cột trên 1 hàng (dành cho sprite 1 hàng có khoảng cách không đều)
 * để tâm mỗi frame luôn cố định, không bị giật trái/phải.
 */
function detectSingleRowSegments(img, minPixels = 20) {
  const off = document.createElement('canvas');
  off.width = img.width;
  off.height = img.height;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0);

  const { width, height } = off;
  const data = octx.getImageData(0, 0, width, height).data;
  const isBright = (p) => data[p + 3] > 20 && (data[p] > 16 || data[p + 1] > 16 || data[p + 2] > 16);

  const colHas = new Uint8Array(width);
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      if (isBright((y * width + x) * 4)) { colHas[x] = 1; break; }
    }
  }

  const segs = [];
  let inC = false, cs = 0;
  for (let x = 0; x < width; x++) {
    if (colHas[x] && !inC) { inC = true; cs = x; }
    else if (!colHas[x] && inC) { inC = false; segs.push([cs, x]); }
  }
  if (inC) segs.push([cs, width]);

  const boxes = [];
  for (const [x0, x1] of segs) {
    let minY = height, maxY = 0, pix = 0;
    for (let y = 0; y < height; y++) {
      for (let x = x0; x < x1; x++) {
        if (isBright((y * width + x) * 4)) {
          pix++;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (pix >= minPixels && maxY >= minY) {
      boxes.push({ sx: x0, sy: minY, sw: x1 - x0, sh: maxY - minY + 1 });
    }
  }
  return boxes;
}

/**
 * Giải mã GIF động (.gif) thành danh sách các frame canvas.
 * Dùng ImageDecoder (native) nếu trình duyệt hỗ trợ, fallback sang bộ giải mã GIF LZW thuần JS.
 */
async function decodeAnimatedSheet(url, mimeType, cfg = {}) {
  const fps = cfg.fps || 16;
  const duration = cfg.duration || null;
  const resp = await fetch(url);
  if (!resp.ok) return null;
  const buf = await resp.arrayBuffer();

  if (typeof ImageDecoder !== 'undefined') {
    try {
      const dec = new ImageDecoder({ data: buf, type: mimeType });
      await dec.tracks.ready;
      const count = dec.tracks.selectedTrack.frameCount || 1;
      const canvases = [];
      let maxDim = 1;
      for (let i = 0; i < count; i++) {
        const res = await dec.decode({ frameIndex: i });
        const c = document.createElement('canvas');
        c.width = res.image.displayWidth;
        c.height = res.image.displayHeight;
        c.getContext('2d').drawImage(res.image, 0, 0);
        res.image.close();
        canvases.push(c);
        maxDim = Math.max(maxDim, c.width, c.height);
      }
      dec.close();
      return {
        canvases,
        frames: canvases.length,
        fps,
        duration,
        maxDim,
        anchorX: cfg.anchorX ?? 0.5,
        anchorY: cfg.anchorY ?? 0.5
      };
    } catch {
      // Fallback sang static image nếu ImageDecoder lỗi
    }
  }

  const res = await loadImage(url);
  if (!res.ok) return null;
  const c = document.createElement('canvas');
  c.width = res.img.width;
  c.height = res.img.height;
  c.getContext('2d').drawImage(res.img, 0, 0);
  return {
    canvases: [c],
    frames: 1,
    fps,
    duration,
    maxDim: Math.max(c.width, c.height, 1),
    anchorX: cfg.anchorX ?? 0.5,
    anchorY: cfg.anchorY ?? 0.5
  };
}

async function loadSheet(cfg) {
  const lower = cfg.src.toLowerCase();
  if (cfg.gif || lower.endsWith('.gif')) {
    return decodeAnimatedSheet(cfg.src, 'image/gif', cfg);
  }
  if (cfg.animated && lower.endsWith('.webp')) {
    return decodeAnimatedSheet(cfg.src, 'image/webp', cfg);
  }
  if (cfg.apng || lower.endsWith('.png')) {
    return decodeAPNGSheet(cfg.src, cfg);
  }
  const r = await loadImage(cfg.src);
  if (!r.ok) return null;

  let boxes = [];
  if (cfg.mode === 'bfs_seq') {
    boxes = detectComponentsBFS(r.img, cfg.rowBands || 3, cfg.minPixels || 120, 0);
  } else if (cfg.mode === 'col_seq') {
    boxes = detectSingleRowSegments(r.img, cfg.minPixels || 20);
  } else if (cfg.mode === 'multirow') {
    boxes = detectMultiRowFrames(r.img, cfg.rows || 0, cfg.minPixels || 40, cfg.colGap || 2, cfg.splitWide || 0, cfg.minWidth || 4);
  } else if (cfg.mode === 'raw_grid') {
    const cols = cfg.cols || 1;
    const rows = cfg.rows || 1;
    const frames = cfg.frames || (cols * rows);
    boxes = buildRawGridBoxes(r.img, cols, rows, frames);
  } else {
    const cols = cfg.cols || 1;
    const rows = cfg.rows || 1;
    const frames = cfg.frames || (cols * rows);
    boxes = buildTrimmedGridBoxes(r.img, cols, rows, frames);
  }

  let maxDim = 1;
  for (const b of boxes) {
    if (b.sw > maxDim) maxDim = b.sw;
    if (b.sh > maxDim) maxDim = b.sh;
  }

  return {
    img: r.img,
    boxes,
    frames: boxes.length,
    fps: cfg.fps || 16,
    duration: cfg.duration || null,
    maxDim
  };
}

function sliceProjectileSheet(img, cfg) {
  let frames = [];
  if (cfg.mode === 'bfs16') {
    frames = detectComponentsBFS(img, 2, 40, 16);
  } else if (cfg.mode === 'col16') {
    frames = detectColumnSegments16(img);
  } else if (cfg.mode === 'multirow') {
    frames = detectMultiRowFrames(img, cfg.rows || 0, cfg.minPixels || 150, cfg.colGap || 2, cfg.splitWide || 0, cfg.minWidth || 4);
    if (cfg.maxFrames && frames.length > cfg.maxFrames) {
      frames = frames.slice(0, cfg.maxFrames);
    }
  } else if (cfg.mode === 'grid_inset') {
    const cols = cfg.cols || 20;
    const rows = cfg.rows || 5;
    const cw = img.width / cols;
    const ch = img.height / rows;
    const ins = cfg.inset || 2;
    for (let i = 0; i < (cfg.frames || cols * rows); i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      frames.push({
        sx: Math.floor(c * cw) + ins,
        sy: Math.floor(r * ch) + ins,
        sw: Math.max(1, Math.floor(cw) - ins * 2),
        sh: Math.max(1, Math.floor(ch) - ins * 2)
      });
    }
  } else {
    frames = buildTrimmedGridBoxes(img, cfg.cols || 16, cfg.rows || 1, cfg.frames || 16);
  }

  let maxDim = 1;
  for (const f of frames) {
    if (f.sw > maxDim) maxDim = f.sw;
    if (f.sh > maxDim) maxDim = f.sh;
  }
  return { img, frames, maxDim };
}

export async function loadTalismanEntry(cache, t) {
  if (!t || cache.talismans[t.id]) return cache.talismans[t.id];
  const entry = {
    icon: null,
    preCast: null,
    projectile: null,
    projectileFrames: [],
    projectileSheet: null,
    projectileVariants: [],
    collisionVariants: [],
    mainCast: null,
    mainCast2: null,
    mainCast3: null,
    mainCastVariants: [],
    buffWaves: null,
    orbitSheet: null,
    collision: null,
    collisionLv10: null,
    trapAnim: null
  };

  const tasks = [];
  if (t.icon) tasks.push(loadImage(t.icon).then(r => { if (r.ok) entry.icon = r.img; }));
  if (t.preCast) tasks.push(loadSheet(t.preCast).then(s => { entry.preCast = s; }));
  if (t.projectile) {
    const lower = t.projectile.src.toLowerCase();
    if (t.projectile.asSheet || t.projectile.animated || t.projectile.gif || lower.endsWith('.gif') || t.projectile.apng || lower.endsWith('.png')) {
      tasks.push(loadSheet(t.projectile).then(s => { entry.projectileSheet = s; }));
    } else {
      tasks.push(loadImage(t.projectile.src).then(r => {
        if (r.ok) {
          const sliced = sliceProjectileSheet(r.img, t.projectile);
          entry.projectile = { img: r.img, ...t.projectile };
          entry.projectileFrames = sliced.frames;
          entry.projectileMaxDim = sliced.maxDim;
        }
      }));
    }
  }
  if (t.projectileVariants && t.projectileVariants.length > 0) {
    entry.projectileVariants = new Array(t.projectileVariants.length);
    t.projectileVariants.forEach((pv, idx) => {
      const lower = pv.src.toLowerCase();
      if (pv.apng || lower.endsWith('.png')) {
        tasks.push(loadSheet(pv).then(s => {
          if (s) entry.projectileVariants[idx] = { isSheet: true, sheet: s, rotateOffset: pv.rotateOffset || 0 };
        }));
      } else {
        tasks.push(loadImage(pv.src).then(r => {
          if (r.ok) {
            entry.projectileVariants[idx] = sliceProjectileSheet(r.img, pv);
          }
        }));
      }
    });
  }
  if (t.collisionVariants && t.collisionVariants.length > 0) {
    entry.collisionVariants = new Array(t.collisionVariants.length);
    t.collisionVariants.forEach((cv, idx) => {
      tasks.push(loadSheet(cv).then(s => {
        if (s) entry.collisionVariants[idx] = s;
      }));
    });
  }
  if (t.mainCast) tasks.push(loadSheet(t.mainCast).then(s => { entry.mainCast = s; }));
  if (t.mainCast2) tasks.push(loadSheet(t.mainCast2).then(s => { entry.mainCast2 = s; }));
  if (t.mainCast3) tasks.push(loadSheet(t.mainCast3).then(s => { entry.mainCast3 = s; }));
  if (t.mainCastVariants && t.mainCastVariants.length > 0) {
    for (const mv of t.mainCastVariants) {
      tasks.push(loadSheet(mv).then(s => { if (s) entry.mainCastVariants.push(s); }));
    }
  }
  if (t.buffWaves) {
    tasks.push(loadImage(t.buffWaves.src).then(r => {
      if (r.ok) entry.buffWaves = sliceProjectileSheet(r.img, t.buffWaves);
    }));
  }
  if (t.orbitAnim) tasks.push(loadSheet(t.orbitAnim).then(s => { entry.orbitSheet = s; }));
  if (t.collision) tasks.push(loadSheet(t.collision).then(s => { entry.collision = s; }));
  if (t.collisionLv10) tasks.push(loadSheet(t.collisionLv10).then(s => { entry.collisionLv10 = s; }));
  if (t.trapAnim) tasks.push(loadSheet(t.trapAnim).then(s => { entry.trapAnim = s; }));

  await Promise.all(tasks);
  cache.talismans[t.id] = entry;
  return entry;
}

async function loadHorizontalStripSheet(url, frameCount = 6, fps = 16) {
  const res = await loadImage(url);
  if (!res.ok || !res.img) return null;
  const img = res.img;
  const fw = Math.floor(img.width / frameCount);
  const fh = img.height;
  const canvases = [];
  for (let i = 0; i < frameCount; i++) {
    const c = document.createElement('canvas');
    c.width = fw;
    c.height = fh;
    c.getContext('2d').drawImage(img, i * fw, 0, fw, fh, 0, 0, fw, fh);
    canvases.push(c);
  }
  return { canvases, maxDim: Math.max(fw, fh), fps, anchorX: 0.5, anchorY: 0.5 };
}

export async function loadAllAssets(talismans, onProgress) {
  const cache = { bg: null, elements: {}, talismans: {} };
  const bgRes = await loadImage('./img/background_node_map02.png');
  if (bgRes.ok) cache.bg = bgRes.img;

  await Promise.all([
    ...['kim', 'moc', 'thuy', 'hoa', 'tho'].map(el =>
      loadImage(`./img/ngu_hanh/${el}.png`).then(r => {
        if (r.ok) cache.elements[el] = r.img;
      })
    ),
    loadImage('./img/ngu_hanh/boss.webp').then(r => {
      if (r.ok) cache.bossImg = r.img;
    }),
    loadImage('./img/ngu_hanh/boss_tinh_anh.png').then(r => {
      if (r.ok) cache.bossTinhAnhImg = r.img;
    }),
    loadImage('./img/ngu_hanh/boss_hoang_kim.png').then(r => {
      if (r.ok) cache.bossHoangKimImg = r.img;
    }),
    loadImage('./img/training/cot_test.webp').then(r => {
      if (r.ok) cache.trainingDummyIdle = r.img;
    }),
    loadHorizontalStripSheet('./img/training/cot_test_6frame.webp', 6, 18).then(s => {
      cache.trainingDummyHit = s;
    }),
    decodeAPNGSheet('./skill/moc/poison_effect.png', { fps: 14 }).then(s => {
      cache.poisonEffect = s;
    })
  ]);

  let loadedCount = 0;
  const total = Math.max(1, talismans.length);

  for (const t of talismans) {
    await loadTalismanEntry(cache, t);
    loadedCount++;
    if (onProgress) onProgress(loadedCount / total);
  }

  return cache;
}

/**
 * Vẽ 1 frame rõ nét, căn chính giữa tại (x, y) vừa khung targetSize
 */
export function drawSpriteFrame(ctx, sheet, frameIndex, x, y, targetSize = 48, alpha = 1) {
  if (!sheet) return;

  if (sheet.canvases && sheet.canvases.length > 0) {
    const idx = Math.max(0, Math.min(sheet.canvases.length - 1, frameIndex));
    const c = sheet.canvases[idx];
    const scale = targetSize / sheet.maxDim;
    const dw = c.width * scale;
    const dh = c.height * scale;
    const ax = sheet.anchorX ?? 0.5;
    const ay = sheet.anchorY ?? 0.5;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(c, x - dw * ax, y - dh * ay, dw, dh);
    ctx.restore();
    return;
  }

  if (!sheet.img || !sheet.boxes || sheet.boxes.length === 0) return;
  const idx = Math.max(0, Math.min(sheet.boxes.length - 1, frameIndex));
  const b = sheet.boxes[idx];
  const scale = targetSize / sheet.maxDim;
  const dw = b.sw * scale;
  const dh = b.sh * scale;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(sheet.img, b.sx, b.sy, b.sw, b.sh, x - dw / 2, y - dh / 2, dw, dh);
  ctx.restore();
}

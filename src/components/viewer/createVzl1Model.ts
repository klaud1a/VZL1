// @ts-nocheck
import * as THREE from "three";

export interface Vzl1CalloutDef {
  key: string;
  label: string;
  anchor: [number, number, number];
  offset: { x: number; y: number };
}

export const VZL1_CALLOUTS: Vzl1CalloutDef[] = [
  { key: "nose", label: "Závaží v čumáku (50g)", anchor: [-1.48, 0.05, 0], offset: { x: -45, y: -56 } },
  { key: "wing", label: "Křídlo se vzepětím", anchor: [-0.35, 0.35, 2.45], offset: { x: 42, y: -54 } },
  { key: "bands", label: "Gumičkové uchycení", anchor: [-0.35, 0.14, 0.14], offset: { x: -55, y: -76 } },
  { key: "fuselage", label: "Balzový trup", anchor: [0.75, 0.0, 0.07], offset: { x: 0, y: 60 } },
  { key: "tail", label: "T-ocasní plochy", anchor: [1.98, 0.64, 0.32], offset: { x: 38, y: -52 } },
];

export function createVzl1Model(): THREE.Group {
function paintBalsaBase(ctx, w, h, horizontalGrain) {
  ctx.fillStyle = '#e7cfa9';
  ctx.fillRect(0, 0, w, h);

  for (var i = 0; i < 240; i++) {
    var pos = Math.random() * (horizontalGrain ? h : w);
    var alpha = 0.03 + Math.random() * 0.055;
    ctx.strokeStyle = i % 2 === 0
      ? 'rgba(139, 94, 52, ' + alpha + ')'
      : 'rgba(255, 245, 224, ' + alpha + ')';
    ctx.lineWidth = 0.8 + Math.random() * 1.6;
    ctx.beginPath();
    if (horizontalGrain) {
      ctx.moveTo(0, pos);
      ctx.bezierCurveTo(
        w * 0.33, pos + (Math.random() - 0.5) * 4,
        w * 0.66, pos + (Math.random() - 0.5) * 4,
        w, pos
      );
    } else {
      ctx.moveTo(pos, 0);
      ctx.bezierCurveTo(
        pos + (Math.random() - 0.5) * 4, h * 0.33,
        pos + (Math.random() - 0.5) * 4, h * 0.66,
        pos, h
      );
    }
    ctx.stroke();
  }
}

function drawRivetedSegment(ctx, x1, y1, x2, y2, rivetSide, step) {
  ctx.save();
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  var dx = x2 - x1;
  var dy = y2 - y1;
  var len = Math.hypot(dx, dy);
  if (len > 4) {
    var nx = (-dy / len) * 3.1 * (rivetSide || 1);
    var ny = (dx / len) * 3.1 * (rivetSide || 1);
    ctx.fillStyle = '#18181b';
    for (var d = step * 0.6; d <= len - step * 0.4; d += step) {
      var t = d / len;
      var rx = x1 + dx * t + nx;
      var ry = y1 + dy * t + ny;
      ctx.beginPath();
      ctx.arc(rx, ry, 1.05, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawSteppedPanelGrid(ctx, W, H, cols, rows, seedOffset, step) {
  var colW = W / cols;
  var rowH = H / rows;

  for (var r = 1; r < rows; r++) {
    var yBase = r * rowH;
    for (var c = 0; c < cols; c++) {
      var xStart = c * colW;
      var xEnd = (c + 1) * colW;
      var shift = (((c * 7 + r * 13 + seedOffset) % 5) - 2) * (rowH * 0.14);
      drawRivetedSegment(ctx, xStart, yBase + shift, xEnd, yBase + shift, (c + r) % 2 === 0 ? 1 : -1, step);
      if (c > 0) {
        var prevShift = ((((c - 1) * 7 + r * 13 + seedOffset) % 5) - 2) * (rowH * 0.14);
        drawRivetedSegment(ctx, xStart, yBase + prevShift, xStart, yBase + shift, 1, step);
      }
    }
  }

  for (var c2 = 1; c2 < cols; c2++) {
    var xLine = c2 * colW;
    var rSplit = (c2 * 3 + seedOffset) % rows;
    for (var r2 = 0; r2 < rows; r2++) {
      if (r2 === rSplit) continue;
      drawRivetedSegment(ctx, xLine, r2 * rowH + 2, xLine, (r2 + 1) * rowH - 2, (c2 + r2) % 2 === 0 ? 1 : -1, step);
    }
  }
}

// 3A. Textura pro horní i spodní plochu středové části křídla
function createCenterWingTexture(isBottom) {
  var c = document.createElement('canvas');
  c.width = 1400;
  c.height = 320;
  var ctx = c.getContext('2d');
  paintBalsaBase(ctx, c.width, c.height, true);

  ctx.save();
  if (isBottom) {
    ctx.translate(0, c.height);
    ctx.scale(1, -1);
  }

  var W = c.width;
  var H = c.height;
  var step = 6.2;

  drawRivetedSegment(ctx, 2, 3, W - 2, 3, 1, step);
  drawRivetedSegment(ctx, 2, H - 3, W - 2, H - 3, -1, step);
  drawRivetedSegment(ctx, 3, 3, 3, H - 3, 1, step);
  drawRivetedSegment(ctx, W - 3, 3, W - 3, H - 3, -1, step);

  var aftLineY = H * 0.72;
  drawRivetedSegment(ctx, 3, aftLineY, W - 3, aftLineY, -1, step);

  var panelPolylines = [
    [[0.00, 0.22], [0.06, 0.22], [0.06, 0.36], [0.16, 0.36], [0.16, 0.26], [0.24, 0.26], [0.24, 0.42], [0.32, 0.42], [0.32, 0.28], [0.41, 0.28], [0.41, 0.44], [0.47, 0.44]],
    [[0.08, 0.01], [0.08, 0.22]],
    [[0.14, 0.36], [0.14, aftLineY]],
    [[0.21, 0.01], [0.21, 0.26]],
    [[0.28, 0.42], [0.28, aftLineY]],
    [[0.36, 0.01], [0.36, 0.28]],
    [[0.43, 0.44], [0.43, aftLineY]],
    [[0.11, aftLineY], [0.11, 0.99]],
    [[0.26, aftLineY], [0.26, 0.99]],
    [[0.38, aftLineY], [0.38, 0.99]],

    [[0.47, 0.01], [0.47, 0.99]],
    [[0.53, 0.01], [0.53, 0.99]],
    [[0.47, 0.34], [0.53, 0.34]],

    [[0.53, 0.38], [0.60, 0.38], [0.60, 0.24], [0.69, 0.24], [0.69, 0.40], [0.77, 0.40], [0.77, 0.20], [0.85, 0.20], [0.85, 0.46], [0.93, 0.46], [0.93, 0.30], [1.00, 0.30]],
    [[0.58, 0.38], [0.58, aftLineY]],
    [[0.65, 0.01], [0.65, 0.24]],
    [[0.73, 0.40], [0.73, aftLineY]],
    [[0.81, 0.01], [0.81, 0.20]],
    [[0.89, 0.46], [0.89, aftLineY]],
    [[0.96, 0.01], [0.96, 0.30]],
    [[0.62, aftLineY], [0.62, 0.99]],
    [[0.76, aftLineY], [0.76, 0.99]],
    [[0.90, aftLineY], [0.90, 0.99]]
  ];

  panelPolylines.forEach(function (poly, idx) {
    for (var p = 0; p < poly.length - 1; p++) {
      drawRivetedSegment(
        ctx,
        poly[p][0] * W,
        poly[p][1] * H,
        poly[p + 1][0] * W,
        poly[p + 1][1] * H,
        (idx % 2 === 0 ? 1 : -1),
        step
      );
    }
  });

  ctx.fillStyle = '#0f172a';
  var barH = 7;
  ctx.fillRect(W * 0.13, aftLineY - barH * 0.5, W * 0.055, barH);
  ctx.fillRect(W * 0.25, aftLineY - barH * 0.5, W * 0.065, barH);
  ctx.fillRect(W * 0.37, aftLineY - barH * 0.5, W * 0.065, barH);

  ctx.restore();

  var tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

// 3B. Textury pro levý a pravý winglet (horní i spodní plocha)
function createWingletTexture(side) {
  var c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  var ctx = c.getContext('2d');
  paintBalsaBase(ctx, c.width, c.height, false);

  var W = c.width;
  var H = c.height;

  function toCanvasX(xWorld) {
    return (xWorld + 0.5) * W;
  }

  function toCanvasY(distFromRoot) {
    var t = distFromRoot / 1.20;
    return side === 1 ? t * H : (1 - t) * H;
  }

  function chordAt(distFromRoot) {
    var t = distFromRoot / 1.20;
    return 0.48 * (1 - t) + 0.36 * t;
  }

  function xLeading() {
    return -0.24;
  }

  function xTrailing(distFromRoot) {
    return -0.24 + chordAt(distFromRoot);
  }

  function drawWingletRivets(x1, d1, x2, d2, rSide) {
    drawRivetedSegment(ctx, toCanvasX(x1), toCanvasY(d1), toCanvasX(x2), toCanvasY(d2), rSide, 5.8);
  }

  var dFlagInner = 0.44;
  var dFlagMid = 0.61;
  var dFlagOuter = 0.78;

  // Červený pruh (blíž k trupu)
  ctx.fillStyle = '#d7141a';
  ctx.beginPath();
  ctx.moveTo(toCanvasX(xLeading()), toCanvasY(dFlagInner));
  ctx.lineTo(toCanvasX(xTrailing(dFlagInner)), toCanvasY(dFlagInner));
  ctx.lineTo(toCanvasX(xTrailing(dFlagMid)), toCanvasY(dFlagMid));
  ctx.lineTo(toCanvasX(xLeading()), toCanvasY(dFlagMid));
  ctx.closePath();
  ctx.fill();

  // Bílý pruh (blíž ke špičce wingletu)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(toCanvasX(xLeading()), toCanvasY(dFlagMid));
  ctx.lineTo(toCanvasX(xTrailing(dFlagMid)), toCanvasY(dFlagMid));
  ctx.lineTo(toCanvasX(xTrailing(dFlagOuter)), toCanvasY(dFlagOuter));
  ctx.lineTo(toCanvasX(xLeading()), toCanvasY(dFlagOuter));
  ctx.closePath();
  ctx.fill();

  // Modrý klín od náběžné hrany do poloviny hloubky
  var xWedgeTip = xLeading() + chordAt(dFlagMid) * 0.52;
  ctx.fillStyle = '#11457e';
  ctx.beginPath();
  ctx.moveTo(toCanvasX(xLeading()), toCanvasY(dFlagInner));
  ctx.lineTo(toCanvasX(xWedgeTip), toCanvasY(dFlagMid));
  ctx.lineTo(toCanvasX(xLeading()), toCanvasY(dFlagOuter));
  ctx.closePath();
  ctx.fill();

  drawWingletRivets(xLeading(), 0.01, xLeading(), 1.19, 1);
  drawWingletRivets(xTrailing(0.01), 0.01, xTrailing(1.19), 1.19, -1);
  drawWingletRivets(xLeading(), 0.01, xTrailing(0.01), 0.01, 1);
  drawWingletRivets(xLeading(), 1.19, xTrailing(1.19), 1.19, -1);

  var xAftRoot = xLeading() + chordAt(0) * 0.72;
  var xAftTip = xLeading() + chordAt(1.20) * 0.72;
  drawWingletRivets(xAftRoot, 0.01, xAftTip, 1.19, -1);

  var wPanels = [
    [[-0.08, 0.01], [-0.08, 0.28], [-0.02, 0.28], [-0.02, 0.58], [-0.10, 0.58], [-0.10, 0.88], [-0.04, 0.88], [-0.04, 1.19]],
    [[xLeading(), 0.22], [-0.08, 0.22]],
    [[-0.02, 0.36], [xTrailing(0.36), 0.36]],
    [[xLeading(), 0.52], [-0.02, 0.52]],
    [[-0.10, 0.72], [xTrailing(0.72), 0.72]],
    [[xLeading(), 0.94], [-0.04, 0.94]],
    [[0.04, 0.14], [xTrailing(0.14), 0.14]],
    [[0.02, 0.84], [xTrailing(0.84), 0.84]]
  ];

  wPanels.forEach(function (poly, idx) {
    for (var k = 0; k < poly.length - 1; k++) {
      drawWingletRivets(poly[k][0], poly[k][1], poly[k + 1][0], poly[k + 1][1], idx % 2 === 0 ? 1 : -1);
    }
  });

  if (side === -1) {
    [[0.34, 0.52], [0.64, 0.82]].forEach(function (seg) {
      var dA = seg[0];
      var dB = seg[1];
      var xA = xLeading() + chordAt(dA) * 0.72;
      var xB = xLeading() + chordAt(dB) * 0.72;
      ctx.save();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(toCanvasX(xA), toCanvasY(dA));
      ctx.lineTo(toCanvasX(xB), toCanvasY(dB));
      ctx.stroke();
      ctx.restore();
    });
  }

  var tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// 3C. Textura pro kónický balzový trup s nýtovanými panely
function createFuselageTexture() {
  var c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  var ctx = c.getContext('2d');
  paintBalsaBase(ctx, c.width, c.height, true);
  drawSteppedPanelGrid(ctx, c.width, c.height, 4, 8, 2, 6.2);

  var tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// 3D. Textura pro svislou kýlovku s HRANATOU českou vlajkou (stejná jako na křídlech)
function createFinTexture() {
  var c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  var ctx = c.getContext('2d');
  paintBalsaBase(ctx, c.width, c.height, false);

  // Kýlovka má X v rozmezí [1.82 .. 2.15] (přední hrana vlevo na 1.82, zadní vpravo na 2.15)
  // a Y v rozmezí [0.02 .. 0.62]. S RepeatWrapping mapuje UV x -> X mod 1, y -> Y mod 1.
  function toFinX(xWorld) {
    var u = ((xWorld % 1) + 1) % 1;
    return u * c.width;
  }

  function toFinY(yWorld) {
    var v = ((yWorld % 1) + 1) % 1;
    return (1 - v) * c.height;
  }

  function drawRectCzechFlag(xLead, xTrail, yBottom, yTop) {
    var fx1 = toFinX(xLead);
    var fx2 = toFinX(xTrail);
    var fyTop = toFinY(yTop);
    var fyBot = toFinY(yBottom);
    var fw = fx2 - fx1;
    var fh = fyBot - fyTop;
    var fyMid = fyTop + fh * 0.5;

    ctx.save();
    // Horní bílá polovina
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(fx1, fyTop, fw, fh * 0.5);

    // Dolní červená polovina
    ctx.fillStyle = '#d7141a';
    ctx.fillRect(fx1, fyMid, fw, fh * 0.5);

    // Modrý klín od přední (náběžné) hrany směrem dozadu do poloviny délky vlajky
    ctx.fillStyle = '#11457e';
    ctx.beginPath();
    ctx.moveTo(fx1, fyTop);
    ctx.lineTo(fx1 + fw * 0.52, fyMid);
    ctx.lineTo(fx1, fyBot);
    ctx.closePath();
    ctx.fill();

    // Jemný obrys vlajky
    ctx.strokeStyle = 'rgba(24, 24, 27, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(fx1, fyTop, fw, fh);
    ctx.restore();
  }

  // Hranatá česká vlajka uprostřed svislé kýlovky (X = 1.855 .. 2.135, Y = 0.24 .. 0.43)
  drawRectCzechFlag(1.855, 2.135, 0.24, 0.43);

  // Nýtované spáry plechů pokračují čistě i přes vlajku (stejně jako na křídlech)
  drawSteppedPanelGrid(ctx, c.width, c.height, 4, 6, 3, 6.0);

  var tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// 3E. Textura pro vodorovnou výškovku s nýtovanými panely
function createStabTexture() {
  var c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  var ctx = c.getContext('2d');
  paintBalsaBase(ctx, c.width, c.height, false);
  drawSteppedPanelGrid(ctx, c.width, c.height, 5, 8, 7, 6.2);

  var tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// 3F. Textura pro černý čumák se žraločí tlamou, zuby a okem
function createSharkNoseTexture() {
  var c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  var ctx = c.getContext('2d');

  ctx.fillStyle = '#14161a';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 3;
  for (var sx = 40; sx < c.width; sx += 58) {
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx - 18, c.height);
    ctx.stroke();
  }

  var eyeX = c.width * 0.68;
  var eyeY = c.height * 0.38;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.arc(eyeX - 5, eyeY + 2, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(22, c.height * 0.56);
  ctx.quadraticCurveTo(c.width * 0.30, c.height * 0.45, c.width * 0.52, c.height * 0.72);
  ctx.quadraticCurveTo(c.width * 0.28, c.height * 0.88, 22, c.height * 0.72);
  ctx.closePath();

  ctx.fillStyle = '#dc2626';
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = '#ffffff';
  var teethCount = 9;
  var mouthStart = 24;
  var mouthEnd = c.width * 0.50;
  var toothW = (mouthEnd - mouthStart) / teethCount;
  for (var t = 0; t < teethCount; t++) {
    var tx1 = mouthStart + t * toothW;
    var tx2 = tx1 + toothW;
    var txMid = (tx1 + tx2) * 0.5;
    var topY = c.height * 0.50 + (t / teethCount) * 16;
    ctx.beginPath();
    ctx.moveTo(tx1, topY);
    ctx.lineTo(txMid, topY + 22);
    ctx.lineTo(tx2, topY + 2);
    ctx.closePath();
    ctx.fill();
  }

  for (var b = 0; b < teethCount; b++) {
    var bx1 = mouthStart + b * toothW + toothW * 0.2;
    var bx2 = bx1 + toothW * 0.85;
    var bxMid = (bx1 + bx2) * 0.5;
    var botY = c.height * 0.80 - (b / teethCount) * 8;
    ctx.beginPath();
    ctx.moveTo(bx1, botY);
    ctx.lineTo(bxMid, botY - 19);
    ctx.lineTo(bx2, botY - 1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(22, c.height * 0.56);
  ctx.quadraticCurveTo(c.width * 0.30, c.height * 0.45, c.width * 0.52, c.height * 0.72);
  ctx.quadraticCurveTo(c.width * 0.28, c.height * 0.88, 22, c.height * 0.72);
  ctx.closePath();
  ctx.stroke();

  var tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

// Vytvoření materiálů
var centerWingTopMat = new THREE.MeshStandardMaterial({
  map: createCenterWingTexture(false),
  roughness: 0.60,
  metalness: 0.04
});
var centerWingBottomMat = new THREE.MeshStandardMaterial({
  map: createCenterWingTexture(true),
  roughness: 0.60,
  metalness: 0.04
});
var balsaEdgeMat = new THREE.MeshStandardMaterial({
  color: 0xd5b584,
  roughness: 0.68,
  metalness: 0.03
});
var centerWingMaterials = [
  balsaEdgeMat,
  balsaEdgeMat,
  centerWingTopMat,
  centerWingBottomMat,
  balsaEdgeMat,
  balsaEdgeMat
];
var rightWingletMat = new THREE.MeshStandardMaterial({
  map: createWingletTexture(1),
  roughness: 0.60,
  metalness: 0.04
});
var leftWingletMat = new THREE.MeshStandardMaterial({
  map: createWingletTexture(-1),
  roughness: 0.60,
  metalness: 0.04
});
var fuselageMat = new THREE.MeshStandardMaterial({
  map: createFuselageTexture(),
  roughness: 0.62,
  metalness: 0.04
});
var finMat = new THREE.MeshStandardMaterial({
  map: createFinTexture(),
  roughness: 0.60,
  metalness: 0.04
});
var stabMat = new THREE.MeshStandardMaterial({
  map: createStabTexture(),
  roughness: 0.60,
  metalness: 0.04
});
var sharkSideMat = new THREE.MeshStandardMaterial({
  map: createSharkNoseTexture(),
  roughness: 0.35,
  metalness: 0.10
});

var blackTapeMat = new THREE.MeshStandardMaterial({
  color: 0x141619,
  roughness: 0.34,
  metalness: 0.12
});
var metalWeightMat = new THREE.MeshStandardMaterial({
  color: 0x9ca3af,
  roughness: 0.28,
  metalness: 0.82
});
var yellowBandMat = new THREE.MeshStandardMaterial({
  color: 0xeab308,
  roughness: 0.48
});
var greenBandMat = new THREE.MeshStandardMaterial({
  color: 0x16a34a,
  roughness: 0.48
});
var redTrimMat = new THREE.MeshStandardMaterial({
  color: 0xdc2626,
  roughness: 0.45
});

// -----------------------------------------------------------------------
// 4. PŘESNÁ GEOMETRIE HÁZEDLA VZL1 (BEZE ZMĚNY TVARU)
// -----------------------------------------------------------------------
var glider = new THREE.Group();

// 4A. Kónický balzový trup přísně od X = -1.54 po X = +2.15
var fuseDepth = 0.14;
var fuseFrontH = 0.21;
var fuseRearH = 0.075;

var fuseShape = new THREE.Shape();
fuseShape.moveTo(-1.54, -fuseFrontH / 2);
fuseShape.lineTo(-0.15, -fuseFrontH / 2);
fuseShape.lineTo(2.15, -fuseRearH / 2);
fuseShape.lineTo(2.15, fuseRearH / 2);
fuseShape.lineTo(-0.15, fuseFrontH / 2);
fuseShape.lineTo(-1.54, fuseFrontH / 2);
fuseShape.closePath();

var fuseGeo = new THREE.ExtrudeGeometry(fuseShape, {
  depth: fuseDepth,
  bevelEnabled: false
});
fuseGeo.translate(0, 0, -fuseDepth / 2);

var fuselageMesh = new THREE.Mesh(fuseGeo, fuselageMat);
fuselageMesh.castShadow = true;
fuselageMesh.receiveShadow = true;
glider.add(fuselageMesh);

// 4B. Zaoblený čumák (X = -1.54 až X = -1.65) v černé pásce + žraločí tlama na bocích + dovážení
var noseGroup = new THREE.Group();
glider.add(noseGroup);

var noseCapShape = new THREE.Shape();
noseCapShape.moveTo(-1.54, -fuseFrontH / 2);
noseCapShape.absarc(-1.54, 0, fuseFrontH / 2, -Math.PI / 2, Math.PI / 2, true);
noseCapShape.closePath();

var noseCapGeo = new THREE.ExtrudeGeometry(noseCapShape, {
  depth: fuseDepth + 0.008,
  bevelEnabled: false,
  curveSegments: 24
});
noseCapGeo.translate(0, 0, -(fuseDepth + 0.008) / 2);

var noseCapMesh = new THREE.Mesh(noseCapGeo, blackTapeMat);
noseCapMesh.castShadow = true;
noseGroup.add(noseCapMesh);

var tapeWrapGeo = new THREE.BoxGeometry(0.225, fuseFrontH + 0.008, fuseDepth + 0.010);
var tapeWrapMesh = new THREE.Mesh(tapeWrapGeo, blackTapeMat);
tapeWrapMesh.position.set(-1.432, 0, 0);
tapeWrapMesh.castShadow = true;
noseGroup.add(tapeWrapMesh);

[-1, 1].forEach(function (side) {
  var sharkDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(0.31, fuseFrontH * 0.94),
    sharkSideMat
  );
  sharkDecal.position.set(-1.48, 0, side * (fuseDepth / 2 + 0.006));
  if (side === -1) {
    sharkDecal.rotation.y = Math.PI;
  }
  noseGroup.add(sharkDecal);
});

var balsaTipShape = new THREE.Shape();
var tipR = fuseFrontH / 2;
var tipAngle = Math.acos((tipR - 0.015) / tipR);
balsaTipShape.absarc(-1.54, 0, tipR + 0.001, Math.PI - tipAngle, Math.PI + tipAngle, false);
balsaTipShape.closePath();

var balsaTipGeo = new THREE.ExtrudeGeometry(balsaTipShape, {
  depth: fuseDepth + 0.010,
  bevelEnabled: false,
  curveSegments: 16
});
balsaTipGeo.translate(0, 0, -(fuseDepth + 0.010) / 2);

var balsaTipMesh = new THREE.Mesh(balsaTipGeo, balsaEdgeMat);
noseGroup.add(balsaTipMesh);

[-1, 1].forEach(function (side) {
  var ballast = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.052, 0.012), metalWeightMat);
  ballast.position.set(-0.965, 0.015, side * (fuseDepth / 2 + 0.006));
  noseGroup.add(ballast);

  var ballastBand = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.055, 0.015), blackTapeMat);
  ballastBand.position.set(-0.965, 0.015, side * (fuseDepth / 2 + 0.007));
  noseGroup.add(ballastBand);
});

// 4C. Hlavní křídlo (winglety NAHORU +Y ~23°)
var wingAssembly = new THREE.Group();
wingAssembly.position.set(-0.35, 0.118, 0);
glider.add(wingAssembly);

var halfCenterSpan = 1.85;
var centerSpan = halfCenterSpan * 2;
var chordCenter = 0.48;
var wingThick = 0.024;

var centerWing = new THREE.Mesh(
  new THREE.BoxGeometry(chordCenter, wingThick, centerSpan),
  centerWingMaterials
);
centerWing.castShadow = true;
centerWing.receiveShadow = true;
wingAssembly.add(centerWing);

var leadingEdge = new THREE.Mesh(
  new THREE.BoxGeometry(0.036, wingThick + 0.006, centerSpan),
  balsaEdgeMat
);
leadingEdge.position.set(-chordCenter / 2 + 0.015, 0, 0);
wingAssembly.add(leadingEdge);

var centerJoin = new THREE.Mesh(
  new THREE.BoxGeometry(chordCenter + 0.004, wingThick + 0.005, 0.09),
  balsaEdgeMat
);
wingAssembly.add(centerJoin);

[-1.18, 0, 1.18].forEach(function (zRib) {
  var rib = new THREE.Mesh(
    new THREE.BoxGeometry(chordCenter - 0.04, 0.018, 0.015),
    balsaEdgeMat
  );
  rib.position.set(0.01, -wingThick / 2 - 0.007, zRib);
  wingAssembly.add(rib);
});

var tipLength = 1.20;
var tipChordEnd = 0.36;
var dihedralRad = 23 * (Math.PI / 180);

[-1, 1].forEach(function (side) {
  var earPivot = new THREE.Group();
  earPivot.position.set(0, 0, side * halfCenterSpan);
  earPivot.rotation.x = -side * dihedralRad;
  wingAssembly.add(earPivot);

  var earShape = new THREE.Shape();
  if (side === 1) {
    earShape.moveTo(-chordCenter / 2, 0);
    earShape.lineTo(chordCenter / 2, 0);
    earShape.lineTo(-chordCenter / 2 + tipChordEnd, tipLength);
    earShape.lineTo(-chordCenter / 2, tipLength);
  } else {
    earShape.moveTo(-chordCenter / 2, 0);
    earShape.lineTo(-chordCenter / 2, -tipLength);
    earShape.lineTo(-chordCenter / 2 + tipChordEnd, -tipLength);
    earShape.lineTo(chordCenter / 2, 0);
  }
  earShape.closePath();

  var earGeo = new THREE.ExtrudeGeometry(earShape, {
    depth: wingThick,
    bevelEnabled: false
  });
  var earUvAttr = earGeo.attributes.uv;
  for (var ui = 0; ui < earUvAttr.count; ui++) {
    earUvAttr.setX(ui, earUvAttr.getX(ui) + 0.5);
  }
  earUvAttr.needsUpdate = true;

  earGeo.rotateX(Math.PI / 2);
  earGeo.translate(0, wingThick / 2, 0);

  var earMesh = new THREE.Mesh(earGeo, [
    side === 1 ? rightWingletMat : leftWingletMat,
    balsaEdgeMat
  ]);
  earMesh.castShadow = true;
  earMesh.receiveShadow = true;
  earPivot.add(earMesh);

  var earRib = new THREE.Mesh(
    new THREE.BoxGeometry((chordCenter + tipChordEnd) * 0.45, 0.016, 0.014),
    balsaEdgeMat
  );
  earRib.position.set(-0.02, -wingThick / 2 - 0.006, side * (tipLength * 0.5));
  earPivot.add(earRib);
});

// 4D. Gumičkové uchycení hlavního křídla
var bandGroup = new THREE.Group();
glider.add(bandGroup);

[-0.56, -0.14].forEach(function (xPin) {
  var dowel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.013, 0.013, fuseDepth + 0.09, 12),
    balsaEdgeMat
  );
  dowel.rotation.x = Math.PI / 2;
  dowel.position.set(xPin, -0.04, 0);
  bandGroup.add(dowel);
});

[-0.045, 0.045].forEach(function (zBand) {
  var bandGeo = new THREE.TorusGeometry(0.24, 0.009, 8, 32);
  bandGeo.scale(1.12, 0.68, 1);
  var band = new THREE.Mesh(bandGeo, yellowBandMat);
  band.position.set(-0.35, 0.045, zBand);
  bandGroup.add(band);
});

// 4E. T-ocasní plochy s hranatou českou vlajkou na obou stranách kýlovky
var tailGroup = new THREE.Group();
glider.add(tailGroup);

var finShape = new THREE.Shape();
finShape.moveTo(1.88, 0.02);
finShape.lineTo(2.15, 0.02);
finShape.lineTo(2.15, 0.62);
finShape.lineTo(1.82, 0.62);
finShape.closePath();

var finGeo = new THREE.ExtrudeGeometry(finShape, {
  depth: 0.022,
  bevelEnabled: false
});
finGeo.translate(0, 0, -0.011);

var finMesh = new THREE.Mesh(finGeo, finMat);
finMesh.castShadow = true;
finMesh.receiveShadow = true;
tailGroup.add(finMesh);

var tailTape = new THREE.Mesh(
  new THREE.BoxGeometry(0.16, 0.11, fuseDepth + 0.012),
  blackTapeMat
);
tailTape.position.set(2.075, 0.01, 0);
tailGroup.add(tailTape);

var stabSpan = 1.16;
var stabChord = 0.25;
var stabThick = 0.018;

var stabShape = new THREE.Shape();
var halfStab = stabSpan / 2;
var cornerR = 0.075;
stabShape.moveTo(0.125, -halfStab);
stabShape.lineTo(0.125, halfStab);
stabShape.lineTo(-0.125 + cornerR, halfStab);
stabShape.quadraticCurveTo(-0.125, halfStab, -0.125, halfStab - cornerR);
stabShape.lineTo(-0.125, -halfStab + cornerR);
stabShape.quadraticCurveTo(-0.125, -halfStab, -0.125 + cornerR, -halfStab);
stabShape.closePath();

var stabGeo = new THREE.ExtrudeGeometry(stabShape, {
  depth: stabThick,
  bevelEnabled: false,
  curveSegments: 16
});
stabGeo.rotateX(Math.PI / 2);
stabGeo.translate(1.985, 0.62 + stabThick / 2, 0);

var stabMesh = new THREE.Mesh(stabGeo, stabMat);
stabMesh.castShadow = true;
stabMesh.receiveShadow = true;
tailGroup.add(stabMesh);

[-0.08, 0.08].forEach(function (zGreen) {
  var gBand = new THREE.Mesh(
    new THREE.BoxGeometry(stabChord + 0.016, stabThick + 0.014, 0.014),
    greenBandMat
  );
  gBand.position.set(1.985, 0.625, zGreen);
  tailGroup.add(gBand);
});

var trimTab = new THREE.Mesh(
  new THREE.BoxGeometry(0.055, 0.008, 0.14),
  redTrimMat
);
trimTab.position.set(2.13, 0.618, 0.14);
trimTab.rotation.z = -0.12;
tailGroup.add(trimTab);

  return glider;
}

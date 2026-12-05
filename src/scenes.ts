// Six scene functions, one per story. Light backgrounds, clearly visible
// shapes, never dark-on-dark. Each draws inside a 288x150 area at (x, y).
import { fillRect, circle } from "./canvas.ts";
import type { Canvas } from "./canvas.ts";
import { drawText } from "./text.ts";

type RGB = [number, number, number];

// 1. SAROV BLAST KILLS FIVE — pale gray bg; dark building blocks;
//    orange explosion circles.
export function sceneSarov(canvas: Canvas, x: number, y: number, w: number, h: number): void {
  fillRect(canvas, x, y, w, h, [226, 228, 230]);
  // ground
  fillRect(canvas, x, y + h - 18, w, 18, [180, 184, 188]);
  // dark building blocks
  fillRect(canvas, x + 20, y + 40, 60, h - 58, [60, 64, 70]);
  fillRect(canvas, x + 95, y + 70, 45, h - 88, [80, 84, 90]);
  fillRect(canvas, x + 155, y + 30, 55, h - 48, [55, 58, 64]);
  // windows (light)
  for (let i = 0; i < 3; i++) {
    fillRect(canvas, x + 28 + i * 18, y + 55, 8, 10, [235, 235, 220]);
    fillRect(canvas, x + 163 + i * 15, y + 45, 7, 9, [235, 235, 220]);
  }
  // orange explosion circles above the largest block
  circle(canvas, x + 182, y + 26, 16, [255, 140, 0]);
  circle(canvas, x + 182, y + 26, 9, [255, 200, 40]);
  circle(canvas, x + 205, y + 34, 8, [255, 120, 0]);
  circle(canvas, x + 162, y + 38, 6, [255, 160, 30]);
  // smoke puffs (light gray)
  circle(canvas, x + 192, y + 14, 7, [205, 205, 205]);
  circle(canvas, x + 172, y + 12, 5, [215, 215, 215]);
}

// 2. GAZA FORCE NEARS ENTRY — pale yellow bg; blue sea strip;
//    white tents / flag shapes.
export function sceneGaza(canvas: Canvas, x: number, y: number, w: number, h: number): void {
  fillRect(canvas, x, y, w, h, [250, 244, 200]);
  // blue sea strip at the bottom
  fillRect(canvas, x, y + h - 24, w, 24, [60, 120, 200]);
  // wave lines
  for (let i = 0; i < 4; i++) {
    fillRect(canvas, x + 15 + i * 70, y + h - 14, 30, 2, [130, 175, 235]);
  }
  // white tents (triangles approximated with stacked rects)
  const tents = [30, 105, 180];
  for (const tx of tents) {
    for (let r = 0; r < 12; r++) {
      const half = r + 2;
      fillRect(canvas, x + tx + 22 - half, y + 60 + r, half * 2, 1, [250, 250, 250]);
    }
    fillRect(canvas, x + tx + 20, y + 72, 4, 14, [225, 225, 225]); // door
  }
  // flag pole + flag
  fillRect(canvas, x + 258, y + 30, 3, 60, [120, 120, 130]);
  fillRect(canvas, x + 261, y + 30, 24, 14, [40, 90, 170]);
  fillRect(canvas, x + 269, y + 34, 8, 6, [250, 250, 250]);
}

// 3. PAPUA TOLL RISES TO 62 — pale green bg; green hills;
//    small house shapes.
export function scenePapua(canvas: Canvas, x: number, y: number, w: number, h: number): void {
  fillRect(canvas, x, y, w, h, [222, 240, 220]);
  // green hills (stacked ellipse-ish bands)
  circle(canvas, x + 60, y + 130, 55, [90, 160, 90]);
  circle(canvas, x + 180, y + 140, 65, [110, 175, 105]);
  circle(canvas, x + 270, y + 135, 45, [95, 160, 95]);
  fillRect(canvas, x, y + 130, w, h - 130, [100, 165, 100]);
  // small houses
  const houses = [40, 130, 220];
  for (const hx of houses) {
    fillRect(canvas, x + hx, y + 100, 34, 22, [200, 150, 90]);
    for (let r = 0; r < 10; r++) {
      const half = r + 3;
      fillRect(canvas, x + hx + 17 - half, y + 90 + r, half * 2, 1, [150, 70, 50]);
    }
    fillRect(canvas, x + hx + 13, y + 110, 8, 12, [110, 70, 40]);
  }
  // displaced-people dots (small dark figures on the hill)
  for (let i = 0; i < 5; i++) {
    fillRect(canvas, x + 100 + i * 14, y + 118, 3, 8, [50, 55, 60]);
  }
}

// 4. US JOBS SHED 6000 — pale blue bg; bar chart with one red downward bar.
export function sceneJobs(canvas: Canvas, x: number, y: number, w: number, h: number): void {
  fillRect(canvas, x, y, w, h, [215, 232, 245]);
  // chart baseline
  fillRect(canvas, x + 25, y + h - 30, w - 55, 3, [70, 75, 85]);
  // faint horizontal grid lines for readability
  for (let g = 0; g < 3; g++) {
    fillRect(canvas, x + 25, y + 40 + g * 25, w - 55, 1, [190, 208, 225]);
  }
  // bars: heights vary; one red downward bar
  const bars = [70, 95, 60, 100, 80, 55];
  for (let i = 0; i < bars.length; i++) {
    const bx = x + 40 + i * 38;
    fillRect(canvas, bx, y + h - 33 - bars[i], 24, bars[i], [70, 110, 170]);
  }
  // red downward bar (the surprise job loss) between the others
  const rx = x + 40 + 4 * 38;
  fillRect(canvas, rx, y + h - 33 - 80, 24, 80, [200, 40, 40]);
  // red arrow pointing down from above the red bar
  fillRect(canvas, rx + 11, y + 30, 3, 30, [200, 40, 40]);
  circle(canvas, rx + 12, y + 62, 4, [200, 40, 40]);
  // red "-6000" label under the arrow
  drawText(canvas, rx - 12, y + 4, "-6000", [200, 40, 40], 2);
  // axis ticks
  for (let i = 0; i < bars.length + 1; i++) {
    fillRect(canvas, x + 40 + i * 38 - 1, y + h - 33, 3, 6, [70, 75, 85]);
  }
}

// 5. FAKE CALL ROW ERUPTS — pale purple bg; two speech bubbles; red X mark.
export function sceneFakeCall(canvas: Canvas, x: number, y: number, w: number, h: number): void {
  fillRect(canvas, x, y, w, h, [232, 222, 242]);
  // left speech bubble (London)
  fillRect(canvas, x + 18, y + 22, 110, 44, [250, 250, 250]);
  for (let r = 0; r < 10; r++) {
    fillRect(canvas, x + 30 + r, y + 66 + r, 10 - r * 0 + 8, 1, [250, 250, 250]);
  }
  fillRect(canvas, x + 30, y + 66, 18, 10, [250, 250, 250]);
  // text lines in bubble
  fillRect(canvas, x + 30, y + 32, 80, 4, [120, 120, 140]);
  fillRect(canvas, x + 30, y + 42, 60, 4, [120, 120, 140]);
  fillRect(canvas, x + 30, y + 52, 70, 4, [120, 120, 140]);
  // right speech bubble (Paris)
  fillRect(canvas, x + 160, y + 52, 110, 44, [250, 250, 250]);
  fillRect(canvas, x + 240, y + 96, 18, 10, [250, 250, 250]);
  fillRect(canvas, x + 172, y + 62, 80, 4, [120, 120, 140]);
  fillRect(canvas, x + 172, y + 72, 60, 4, [120, 120, 140]);
  fillRect(canvas, x + 172, y + 82, 70, 4, [120, 120, 140]);
  // red X mark between/over the bubbles
  const cxm = x + 144;
  const cym = y + 70;
  for (let d = -16; d <= 16; d++) {
    fillRect(canvas, cxm + d, cym + d, 4, 4, [210, 30, 30]);
    fillRect(canvas, cxm + d, cym - d, 4, 4, [210, 30, 30]);
  }
  // FAKE tag under the X
  fillRect(canvas, cxm - 22, cym + 26, 48, 14, [210, 30, 30]);
}

// 6. DUTERTE TAKES THE STAND — pale orange bg; brown bench / gavel shapes.
export function sceneDuterte(canvas: Canvas, x: number, y: number, w: number, h: number): void {
  fillRect(canvas, x, y, w, h, [248, 232, 212]);
  // witness stand (brown bench)
  fillRect(canvas, x + 30, y + 90, 110, 12, [140, 90, 50]);
  fillRect(canvas, x + 36, y + 102, 10, 30, [120, 75, 40]);
  fillRect(canvas, x + 124, y + 102, 10, 30, [120, 75, 40]);
  // standing figure behind the bench
  circle(canvas, x + 85, y + 52, 10, [90, 60, 45]); // head
  fillRect(canvas, x + 76, y + 62, 18, 28, [60, 60, 75]); // torso
  // senate bench (longer, right)
  fillRect(canvas, x + 160, y + 108, 110, 12, [150, 100, 55]);
  fillRect(canvas, x + 166, y + 120, 10, 16, [130, 85, 45]);
  fillRect(canvas, x + 254, y + 120, 10, 16, [130, 85, 45]);
  // gavel: head + handle, striking near the bench
  fillRect(canvas, x + 196, y + 78, 26, 14, [110, 70, 35]);
  fillRect(canvas, x + 206, y + 92, 6, 22, [90, 55, 30]);
  // strike lines
  fillRect(canvas, x + 188, y + 100, 5, 2, [180, 130, 80]);
  fillRect(canvas, x + 222, y + 100, 5, 2, [180, 130, 80]);
}

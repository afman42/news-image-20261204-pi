// main.ts — builds the 1024x1024 newspaper image and writes
// $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png).
// Deterministic: no Date.now, no Math.random, no network, no file reads
// except writing the output.
import { createCanvas, fillRect, circle } from "./src/canvas.ts";
import { writePng } from "./src/png.ts";
import { drawText, textWidth } from "./src/text.ts";
import { statSync, mkdirSync } from "node:fs";
import {
  sceneSarov,
  sceneGaza,
  scenePapua,
  sceneJobs,
  sceneFakeCall,
  sceneDuterte,
} from "./src/scenes.ts";

const W = 1024;
const H = 1024;

const NAVY: [number, number, number] = [10, 10, 40];
const DARKGRAY: [number, number, number] = [60, 60, 60];
const NEARBLACK: [number, number, number] = [20, 20, 20];
const GRAY: [number, number, number] = [90, 90, 90];
const RED: [number, number, number] = [200, 0, 0];
const WHITE: [number, number, number] = [255, 255, 255];
const BORDER: [number, number, number] = [70, 70, 70];

function centerTextX(text: string, scale: number): number {
  return Math.floor((W - textWidth(text, scale)) / 2);
}

function wrapText(text: string, maxWidth: number, scale: number, maxLines: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const word of words) {
    const cand = cur.length === 0 ? word : cur + " " + word;
    if (textWidth(cand, scale) <= maxWidth) {
      cur = cand;
    } else {
      if (cur.length > 0) lines.push(cur);
      cur = word;
      if (lines.length === maxLines) break;
    }
  }
  if (cur.length > 0 && lines.length < maxLines) lines.push(cur);
  return lines.slice(0, maxLines);
}

interface Panel {
  headline: string;
  summary: string;
  scene: (canvas: ReturnType<typeof createCanvas>, x: number, y: number, w: number, h: number) => void;
}

const PANELS: Panel[] = [
  {
    headline: "SAROV BLAST KILLS FIVE",
    summary:
      "Blast at Russia's main nuclear arms research centre kills five; officials say no radiation leaked.",
    scene: sceneSarov,
  },
  {
    headline: "GAZA FORCE NEARS ENTRY",
    summary:
      "International stabilisation force could enter Gaza within 30 to 60 days, officials tell AP.",
    scene: sceneGaza,
  },
  {
    headline: "PAPUA TOLL RISES TO 62",
    summary:
      "Unrest across Indonesia's Papua region leaves 62 dead and more than 11000 displaced.",
    scene: scenePapua,
  },
  {
    headline: "US JOBS SHED 6000",
    summary:
      "US economy unexpectedly sheds 6000 jobs in November as unemployment dips to 4 percent.",
    scene: sceneJobs,
  },
  {
    headline: "FAKE CALL ROW ERUPTS",
    summary:
      "London and Paris denounce a purported Burnham-Macron transcript circulated by Moscow as fake.",
    scene: sceneFakeCall,
  },
  {
    headline: "DUTERTE TAKES THE STAND",
    summary:
      "Philippine Vice President Sara Duterte testifies in her Senate impeachment trial.",
    scene: sceneDuterte,
  },
];

function drawPanel(
  canvas: ReturnType<typeof createCanvas>,
  px: number,
  py: number,
  panel: Panel,
): void {
  const PW = 300;
  const PH = 320;
  // white fill + 3px dark border
  fillRect(canvas, px, py, PW, PH, WHITE);
  fillRect(canvas, px, py, PW, 3, BORDER);
  fillRect(canvas, px, py + PH - 3, PW, 3, BORDER);
  fillRect(canvas, px, py, 3, PH, BORDER);
  fillRect(canvas, px + PW - 3, py, 3, PH, BORDER);

  // scene area
  const sx = px + 6;
  const sy = py + 6;
  const sw = 288;
  const sh = 150;
  fillRect(canvas, sx, sy, sw, sh, [245, 245, 245]);
  panel.scene(canvas, sx, sy, sw, sh);

  // headline: scale 2, wrapped to 284px, max 2 lines, from y+164
  const hx = px + 8;
  const hy = py + 164;
  const headlineLines = wrapText(panel.headline, 284, 2, 2);
  for (let i = 0; i < headlineLines.length; i++) {
    drawText(canvas, hx, hy + i * 20, headlineLines[i], NEARBLACK, 2);
  }

  // summary: scale 1, wrapped to 284px, max 5 lines, line height 11
  const syOff = hy + headlineLines.length * 20 + 8;
  const summaryLines = wrapText(panel.summary, 284, 1, 5);
  for (let i = 0; i < summaryLines.length; i++) {
    drawText(canvas, hx, syOff + i * 11, summaryLines[i], GRAY, 1);
  }
}

function build(): void {
  const canvas = createCanvas(W, H);

  // white paper
  fillRect(canvas, 0, 0, W, H, WHITE);

  // masthead
  fillRect(canvas, 0, 0, W, 80, NAVY);
  drawText(canvas, centerTextX("FRIDAY, 4 DECEMBER 2026", 3), 30, "FRIDAY, 4 DECEMBER 2026", WHITE, 3);

  // subtitle
  drawText(
    canvas,
    centerTextX("THE DAY IN SIX FRAMES - WORLD NEWS IN ONE IMAGE", 2),
    105,
    "THE DAY IN SIX FRAMES - WORLD NEWS IN ONE IMAGE",
    DARKGRAY,
    2,
  );

  // six panels
  const cols = [32, 362, 692];
  const rows = [140, 564];
  let idx = 0;
  for (const ry of rows) {
    for (const cx of cols) {
      drawPanel(canvas, cx, ry, PANELS[idx]);
      idx++;
    }
  }

  // timeline between rows
  fillRect(canvas, 40, 508, 944, 8, NAVY);
  circle(canvas, 182, 512, 10, RED);
  circle(canvas, 512, 512, 10, RED);
  circle(canvas, 842, 512, 10, RED);

  // bottom bar
  fillRect(canvas, 0, 944, W, 80, NAVY);
  drawText(canvas, centerTextX("FRIDAY, 4 DECEMBER 2026", 3), 974, "FRIDAY, 4 DECEMBER 2026", WHITE, 3);

  // write output
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = `${outDir.replace(/\/$/, "")}/entry.png`;
  mkdirSync(outDir, { recursive: true });
  writePng(outPath, W, H, canvas.pixels);
  const size = statSync(outPath).size;
  console.log(`entry.png written: ${size} bytes (${W}x${H})`);
}

build();

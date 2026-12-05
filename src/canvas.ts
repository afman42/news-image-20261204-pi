// Pixel buffer (1024x1024 RGB) with fill, fillRect, circle helpers.
// Deterministic: no randomness, no Math.random, no Date.now.

export interface Canvas {
  width: number;
  height: number;
  pixels: Uint8Array;
}

export function createCanvas(width: number, height: number): Canvas {
  const pixels = new Uint8Array(width * height * 3);
  return { width, height, pixels };
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export function setPixel(canvas: Canvas, x: number, y: number, r: number, g: number, b: number): void {
  if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;
  const idx = (y * canvas.width + x) * 3;
  canvas.pixels[idx] = clamp(r, 0, 255);
  canvas.pixels[idx + 1] = clamp(g, 0, 255);
  canvas.pixels[idx + 2] = clamp(b, 0, 255);
}

export function fillRect(
  canvas: Canvas,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: [number, number, number],
): void {
  const y0 = Math.floor(y);
  const x0 = Math.floor(x);
  for (let yy = y0; yy < y0 + h; yy++) {
    for (let xx = x0; xx < x0 + w; xx++) {
      setPixel(canvas, xx, yy, fill[0], fill[1], fill[2]);
    }
  }
}

export function circle(
  canvas: Canvas,
  cx: number,
  cy: number,
  radius: number,
  fill: [number, number, number],
): void {
  const r = Math.floor(radius);
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      if (x * x + y * y <= r * r) {
        setPixel(canvas, cx + x, cy + y, fill[0], fill[1], fill[2]);
      }
    }
  }
}

// Helper to fill the whole canvas.
export function fillCanvas(canvas: Canvas, fill: [number, number, number]): void {
  fillRect(canvas, 0, 0, canvas.width, canvas.height, fill);
}

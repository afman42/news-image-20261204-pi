// 5x7 bitmap font: A-Z, 0-9, space and punctuation . , ' - : / ! ? ( ) &
// Each glyph is 7 rows of 5 bits (MSB = leftmost pixel).
// drawText(canvas, x, y, text, color, scale); textWidth(text, scale).
import { fillRect } from "./canvas.ts";
import type { Canvas } from "./canvas.ts";

export type Glyph = number[]; // 7 rows, each 0..31 (5 bits)

const G: Record<string, Glyph> = {};

function def(chars: string, rows: number[]): void {
  for (const c of chars) G[c] = rows;
}

// --- Letters A-M ---
def("A", [
  0b01110, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001,
]);
def("B", [
  0b11110, 0b10001, 0b10001, 0b11110, 0b10001, 0b10001, 0b11110,
]);
def("C", [
  0b01110, 0b10001, 0b10000, 0b10000, 0b10000, 0b10001, 0b01110,
]);
def("D", [
  0b11110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b11110,
]);
def("E", [
  0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111,
]);
def("F", [
  0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b10000,
]);
def("G", [
  0b01110, 0b10001, 0b10000, 0b10111, 0b10001, 0b10001, 0b01110,
]);
def("H", [
  0b10001, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001,
]);
def("I", [
  0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b11111,
]);
def("J", [
  0b00111, 0b00010, 0b00010, 0b00010, 0b00010, 0b10010, 0b01100,
]);
def("K", [
  0b10001, 0b10010, 0b10100, 0b11000, 0b10100, 0b10010, 0b10001,
]);
def("L", [
  0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b11111,
]);
def("M", [
  0b10001, 0b11011, 0b10101, 0b10101, 0b10001, 0b10001, 0b10001,
]);

def("N", [
  0b10001, 0b11001, 0b10101, 0b10011, 0b10001, 0b10001, 0b10001,
]);
def("O", [
  0b01110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110,
]);
def("P", [
  0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000, 0b10000,
]);
def("Q", [
  0b01110, 0b10001, 0b10001, 0b10001, 0b10101, 0b10010, 0b01101,
]);
def("R", [
  0b11110, 0b10001, 0b10001, 0b11110, 0b10100, 0b10010, 0b10001,
]);
def("S", [
  0b01111, 0b10000, 0b10000, 0b01110, 0b00001, 0b00001, 0b11110,
]);
def("T", [
  0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100,
]);
def("U", [
  0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110,
]);
def("V", [
  0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01010, 0b00100,
]);
def("W", [
  0b10001, 0b10001, 0b10001, 0b10101, 0b10101, 0b11011, 0b10001,
]);
def("X", [
  0b10001, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001, 0b10001,
]);
def("Y", [
  0b10001, 0b10001, 0b01010, 0b00100, 0b00100, 0b00100, 0b00100,
]);
def("Z", [
  0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b10000, 0b11111,
]);

// --- Digits ---
def("0", [
  0b01110, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b01110,
]);
def("1", [
  0b00100, 0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110,
]);
def("2", [
  0b01110, 0b10001, 0b00001, 0b00110, 0b01000, 0b10000, 0b11111,
]);
def("3", [
  0b11110, 0b00001, 0b00001, 0b01110, 0b00001, 0b00001, 0b11110,
]);
def("4", [
  0b00010, 0b00110, 0b01010, 0b10010, 0b11111, 0b00010, 0b00010,
]);
def("5", [
  0b11111, 0b10000, 0b11110, 0b00001, 0b00001, 0b10001, 0b01110,
]);
def("6", [
  0b00110, 0b01000, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110,
]);
def("7", [
  0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b01000, 0b01000,
]);
def("8", [
  0b01110, 0b10001, 0b10001, 0b01110, 0b10001, 0b10001, 0b01110,
]);
def("9", [
  0b01110, 0b10001, 0b10001, 0b01111, 0b00001, 0b00010, 0b01100,
]);

// --- Punctuation and space ---
def(" ", [0, 0, 0, 0, 0, 0, 0]);
def(".", [0, 0, 0, 0, 0, 0b00100, 0b00100]);
def(",", [0, 0, 0, 0, 0, 0b00100, 0b01000]);
def("'", [0b00100, 0b00100, 0, 0, 0, 0, 0]);
def("-", [0, 0, 0, 0b11111, 0, 0, 0]);
def(":", [0, 0b00100, 0b00100, 0, 0b00100, 0b00100, 0]);
def("/", [0b00001, 0b00010, 0b00010, 0b00100, 0b01000, 0b01000, 0b10000]);
def("!", [0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0, 0b00100]);
def("?", [
  0b01110, 0b10001, 0b00001, 0b00110, 0b00100, 0, 0b00100,
]);
def("(", [0b00010, 0b00100, 0b01000, 0b01000, 0b01000, 0b00100, 0b00010]);
def(")", [0b01000, 0b00100, 0b00010, 0b00010, 0b00010, 0b00100, 0b01000]);
def("&", [
  0b01100, 0b10010, 0b10100, 0b01000, 0b10101, 0b10010, 0b01101,
]);
def(";", [0, 0b00100, 0b00100, 0, 0b00100, 0b00100, 0b01000]);

export function glyph(c: string): Glyph | undefined {
  return G[c];
}

export function charWidth(scale: number): number {
  return 6 * scale; // 5 px glyph + 1 px spacing
}

export function textWidth(text: string, scale: number): number {
  if (text.length === 0) return 0;
  return text.length * charWidth(scale) - scale;
}

export function drawText(
  canvas: Canvas,
  x: number,
  y: number,
  text: string,
  color: [number, number, number],
  scale: number,
): void {
  let cx = x;
  for (const ch of text.toUpperCase()) {
    const g = G[ch];
    if (g) {
      for (let row = 0; row < 7; row++) {
        const bits = g[row];
        for (let col = 0; col < 5; col++) {
          if (bits & (1 << (4 - col))) {
            fillRect(canvas, cx + col * scale, y + row * scale, scale, scale, color);
          }
        }
      }
    }
    cx += charWidth(scale);
  }
}

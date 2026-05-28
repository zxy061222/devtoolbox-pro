export interface ColorResult {
  hex: string;
  rgb: string;
  hsl: string;
  hsv: string;
}

export function convertColor(input: string): { result: ColorResult | null; error?: string } {
  try {
    let r = 0, g = 0, b = 0;

    if (input.startsWith("#")) {
      const hex = input.replace("#", "");
      if (hex.length === 3) {
        r = parseInt(hex[0] + hex[0], 16);
        g = parseInt(hex[1] + hex[1], 16);
        b = parseInt(hex[2] + hex[2], 16);
      } else if (hex.length === 6) {
        r = parseInt(hex.substring(0, 2), 16);
        g = parseInt(hex.substring(2, 4), 16);
        b = parseInt(hex.substring(4, 6), 16);
      } else {
        return { result: null, error: "Invalid HEX" };
      }
    } else if (input.startsWith("rgb")) {
      const match = input.match(/[\d.]+/g);
      if (!match || match.length < 3) return { result: null, error: "Invalid RGB" };
      r = clamp(parseInt(match[0]), 0, 255);
      g = clamp(parseInt(match[1]), 0, 255);
      b = clamp(parseInt(match[2]), 0, 255);
    } else if (input.startsWith("hsl")) {
      const match = input.match(/[\d.]+/g);
      if (!match || match.length < 3) return { result: null, error: "Invalid HSL" };
      const [h, s, l] = [parseFloat(match[0]), parseFloat(match[1]), parseFloat(match[2])];
      [r, g, b] = hslToRgb(h, s, l);
    } else {
      return { result: null, error: "Unrecognized format. Use HEX (#fff), RGB, or HSL." };
    }

    const hex = "#" + [r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("");
    const hsl = rgbToHsl(r, g, b);
    const hsv = rgbToHsv(r, g, b);

    return {
      result: {
        hex,
        rgb: `rgb(${r}, ${g}, ${b})`,
        hsl: `hsl(${Math.round(hsl[0])}, ${Math.round(hsl[1])}%, ${Math.round(hsl[2])}%)`,
        hsv: `hsv(${Math.round(hsv[0])}, ${Math.round(hsv[1])}%, ${Math.round(hsv[2])}%)`,
      },
    };
  } catch (e) {
    return { result: null, error: e instanceof Error ? e.message : "Conversion failed" };
  }
}

function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(max, v)); }
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h * 360, s * 100, l * 100];
}
function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return [h * 360, s * 100, v * 100];
}
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;
  if (s === 0) { r = g = b = l; } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

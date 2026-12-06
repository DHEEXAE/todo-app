import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateSync } from 'node:zlib'

/**
 * Generates the PWA icon set without any image dependencies.
 * Run with: node scripts/make-icons.mjs
 */

const here = dirname(fileURLToPath(import.meta.url))
const outDir = join(here, '..', 'public', 'icons')
mkdirSync(outDir, { recursive: true })

const GRADIENT_FROM = [91, 108, 255] // #5b6cff
const GRADIENT_TO = [138, 91, 255] // #8a5bff

function crc32(buffer) {
  let crc = 0xffffffff
  for (let i = 0; i < buffer.length; i++) {
    crc ^= buffer[i]
    for (let k = 0; k < 8; k++) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
    }
  }
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const typeBuffer = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])))
  return Buffer.concat([length, typeBuffer, data, crc])
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8 // bit depth
  header[9] = 6 // RGBA
  const stride = width * 4
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0 // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }
  return Buffer.concat([
    signature,
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const clamp01 = (value) => Math.min(1, Math.max(0, value))

function sdRoundRect(x, y, halfSize, radius) {
  const qx = Math.abs(x) - (halfSize - radius)
  const qy = Math.abs(y) - (halfSize - radius)
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0))
  return outside + Math.min(Math.max(qx, qy), 0) - radius
}

function distanceToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax
  const dy = by - ay
  const lengthSq = dx * dx + dy * dy
  const t = lengthSq === 0 ? 0 : clamp01(((px - ax) * dx + (py - ay) * dy) / lengthSq)
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}

function drawIcon(size, { rounded, contentScale }) {
  const rgba = Buffer.alloc(size * size * 4)
  const half = size / 2
  const radius = size * 0.22

  // Checkmark in unit coordinates, scaled around the centre.
  const unitPoints = [
    [0.28, 0.52],
    [0.44, 0.68],
    [0.73, 0.35],
  ]
  const points = unitPoints.map(([x, y]) => [
    (x - 0.5) * size * contentScale + half,
    (y - 0.5) * size * contentScale + half,
  ])
  const stroke = size * 0.052 * contentScale

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x + 0.5
      const py = y + 0.5
      const index = (y * size + x) * 4

      const t = (x + y) / (2 * (size - 1))
      let r = GRADIENT_FROM[0] + (GRADIENT_TO[0] - GRADIENT_FROM[0]) * t
      let g = GRADIENT_FROM[1] + (GRADIENT_TO[1] - GRADIENT_FROM[1]) * t
      let b = GRADIENT_FROM[2] + (GRADIENT_TO[2] - GRADIENT_FROM[2]) * t

      const distance = Math.min(
        distanceToSegment(px, py, ...points[0], ...points[1]),
        distanceToSegment(px, py, ...points[1], ...points[2]),
      )
      const markCoverage = clamp01(stroke + 0.6 - distance)

      if (markCoverage > 0) {
        r += (255 - r) * markCoverage
        g += (255 - g) * markCoverage
        b += (255 - b) * markCoverage
      }

      const alpha = rounded
        ? clamp01(0.5 - sdRoundRect(px - half, py - half, half, radius))
        : 1

      rgba[index] = Math.round(r)
      rgba[index + 1] = Math.round(g)
      rgba[index + 2] = Math.round(b)
      rgba[index + 3] = Math.round(alpha * 255)
    }
  }

  return encodePng(size, size, rgba)
}

const targets = [
  { file: 'icon-180.png', size: 180, rounded: false, contentScale: 1 },
  { file: 'icon-192.png', size: 192, rounded: true, contentScale: 1 },
  { file: 'icon-512.png', size: 512, rounded: true, contentScale: 1 },
  { file: 'icon-maskable-512.png', size: 512, rounded: false, contentScale: 0.66 },
]

for (const { file, size, rounded, contentScale } of targets) {
  writeFileSync(join(outDir, file), drawIcon(size, { rounded, contentScale }))
  console.log(`wrote public/icons/${file}`)
}

import { PNG } from 'pngjs';

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

export function normalizePng(input, { maxBytes, maxDimension, colorType }) {
  if (!Buffer.isBuffer(input) || input.length < 33 || input.length > maxBytes ||
      !input.subarray(0, 8).equals(PNG_SIGNATURE) || input.readUInt32BE(8) !== 13 ||
      input.toString('ascii', 12, 16) !== 'IHDR' || input[28] !== 0) return null;
  const width = input.readUInt32BE(16);
  const height = input.readUInt32BE(20);
  if (width < 1 || height < 1 || width > maxDimension || height > maxDimension) return null;

  // Keep the header used by the decoder within the validated size and non-interlaced format.
  let offset = 33;
  while (offset + 12 <= input.length) {
    const length = input.readUInt32BE(offset);
    const type = input.toString('ascii', offset + 4, offset + 8);
    offset += length + 12;
    if (offset > input.length || type === 'IHDR') return null;
    if (type === 'IEND') {
      if (length !== 0 || offset !== input.length) return null;
      try {
        const png = PNG.sync.write(PNG.sync.read(input), { colorType });
        return png.length <= maxBytes ? png : null;
      } catch {
        return null;
      }
    }
  }
  return null;
}

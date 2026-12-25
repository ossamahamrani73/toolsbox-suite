// Generates all PNG icons/tiles from build/icon.svg.
// PNGs are not committed to git; this script runs in CI before packaging.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const svgPath = path.join(root, 'build', 'icon.svg');
const svg = fs.readFileSync(svgPath);

const squareOutputs = [
  { file: path.join(root, 'build', 'icon.png'), size: 1024 },
  { file: path.join(root, 'icon.png'), size: 1024 },
  { file: path.join(root, 'build', 'appx', 'StoreLogo.png'), size: 50 },
  { file: path.join(root, 'build', 'appx', 'Square44x44Logo.png'), size: 44 },
  { file: path.join(root, 'build', 'appx', 'Square150x150Logo.png'), size: 150 },
  { file: path.join(root, 'build', 'appx', 'SmallTile.png'), size: 71 },
  { file: path.join(root, 'build', 'appx', 'LargeTile.png'), size: 310 },
];

async function renderSquare(size) {
  return sharp(svg, { density: 300 })
    .resize(size, size)
    .png()
    .toBuffer();
}

async function main() {
  fs.mkdirSync(path.join(root, 'build', 'appx'), { recursive: true });

  for (const { file, size } of squareOutputs) {
    const buffer = await renderSquare(size);
    fs.writeFileSync(file, buffer);
    console.log(`wrote ${path.relative(root, file)} (${size}x${size})`);
  }

  // Wide tile 310x150: square icon centered on a transparent canvas,
  // no distortion. Icon height matches tile height (150x150).
  const wideIcon = await renderSquare(150);
  const wide = await sharp({
    create: {
      width: 310,
      height: 150,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: wideIcon, left: Math.round((310 - 150) / 2), top: 0 }])
    .png()
    .toBuffer();
  const wideFile = path.join(root, 'build', 'appx', 'Wide310x150Logo.png');
  fs.writeFileSync(wideFile, wide);
  console.log(`wrote ${path.relative(root, wideFile)} (310x150)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

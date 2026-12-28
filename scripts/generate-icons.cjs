const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assets = path.resolve(__dirname, '../assets');
const crcTable = Array.from({length: 256}, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
function chunk(type, data) {
  const tag = Buffer.from(type);
  const content = Buffer.concat([tag, data]);
  let crc = 0xffffffff;
  for (const b of content) crc = crcTable[(crc ^ b) & 255] ^ (crc >>> 8);
  const size = Buffer.alloc(4), end = Buffer.alloc(4);
  size.writeUInt32BE(data.length);
  end.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
  return Buffer.concat([size, content, end]);
}
const shapes = [];
function ellipse(x, y, rx, ry, angle, light, dark) {
  shapes.push({x, y, rx, ry, c: Math.cos(angle), s: Math.sin(angle), light, dark});
}
ellipse(.50, .65, .012, .18, -.05, [145,153,100], [82,105,67]);
ellipse(.41, .67, .105, .034, .5, [163,178,121], [79,108,68]);
ellipse(.60, .61, .12, .037, -.55, [170,183,126], [79,108,68]);
ellipse(.50, .52, .064, .045, 0, [143,158,101], [82,105,67]);
ellipse(.38, .39, .13, .145, -.55, [255,199,217], [184,70,113]);
ellipse(.62, .39, .13, .145, .55, [255,204,220], [188,73,116]);
ellipse(.50, .29, .15, .105, 0, [255,210,222], [202,83,125]);
ellipse(.43, .38, .105, .12, -.5, [255,205,222], [191,66,112]);
ellipse(.57, .38, .105, .12, .5, [255,192,213], [175,58,105]);
ellipse(.49, .47, .17, .078, .12, [255,207,222], [193,70,116]);
ellipse(.50, .34, .102, .09, -.12, [250,175,203], [164,49,96]);
ellipse(.47, .35, .063, .063, -.4, [255,194,216], [192,68,116]);
ellipse(.52, .36, .061, .052, .4, [237,140,179], [151,43,88]);
ellipse(.50, .35, .031, .033, 0, [255,192,215], [182,57,105]);
function pixel(x, y) {
  const glow = Math.max(0, 1 - Math.hypot(x - .42, y - .35) * 1.35);
  let rgb = [239 + 16 * glow, 183 + 49 * glow, 201 + 34 * glow];
  for (const a of shapes) {
    const dx = x - a.x, dy = y - a.y;
    const u = (dx * a.c + dy * a.s) / a.rx;
    const v = (-dx * a.s + dy * a.c) / a.ry;
    if (u*u + v*v > 1) continue;
    const t = Math.max(0, Math.min(1, .5 + v * .4 + u * .12));
    rgb = a.light.map((l, i) => l * (1 - t) + a.dark[i] * t);
  }
  return rgb;
}
function writeIcon(n) {
  const rows = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const samples = [[.25,.25],[.75,.25],[.25,.75],[.75,.75]]
        .map(([a,b]) => pixel((x+a)/n, (y+b)/n));
      for (let c = 0; c < 3; c++) rows[y*(n*3+1)+1+x*3+c] =
        Math.round(samples.reduce((sum, p) => sum + p[c], 0) / 4);
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(n, 0); header.writeUInt32BE(n, 4);
  header[8] = 8; header[9] = 2;
  const png = Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR', header), chunk('IDAT', zlib.deflateSync(rows)), chunk('IEND', Buffer.alloc(0))]);
  fs.writeFileSync(path.join(assets, 'icon-' + n + '.png'), png);
}
for (const size of [180, 192, 512]) writeIcon(size);

const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const files = [
  'index.html', 'styles.css', 'app.js', 'personalize.js',
  'font-preference.js', 'fonts.html', 'fonts.css', 'fonts.js',
  'manifest.webmanifest', 'install.js'
];
fs.mkdirSync(output, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}
fs.cpSync(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
process.stdout.write('Static site built in dist/\n');

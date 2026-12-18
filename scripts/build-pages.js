const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const vm = require('node:vm');
const seoHead = require('../seo');

const projectRoot = path.resolve(__dirname, '..');
const outputDirectory = path.join(projectRoot, 'dist');
const tailwindCli = path.join(
  path.dirname(require.resolve('tailwindcss/package.json')),
  'lib',
  'cli.js'
);
const publicFiles = [
  'app.js',
  'animations.js',
  'site.js',
  'styles.css',
  'code.html',
  'favicon.ico',
  'favicon.png',
  'apple-touch-icon.png',
  'googled744b3e4033ba80c.html',
  'sitemap.xml',
  'robots.txt'
];

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const fileName of publicFiles) {
  const source = path.join(projectRoot, fileName);
  if (fs.existsSync(source)) fs.copyFileSync(source, path.join(outputDirectory, fileName));
}

const homepage = fs.readFileSync(path.join(projectRoot, 'code.html'), 'utf8');
if (!homepage.includes('<head>')) throw new Error('Could not find the homepage head element.');
const productionHomepage = homepage
  .replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*/, '')
  .replace(/<script\s+id="tailwind-config">[\s\S]*?<\/script>\s*/, '');
const pageWithSeo = productionHomepage.replace('<head>', `<head>${seoHead}`);
fs.writeFileSync(path.join(outputDirectory, 'index.html'), pageWithSeo);
fs.writeFileSync(path.join(outputDirectory, 'code.html'), pageWithSeo);
fs.cpSync(path.join(projectRoot, 'assets'), path.join(outputDirectory, 'assets'), { recursive: true });
const tailwindConfigScript = homepage.match(/<script\s+id="tailwind-config">([\s\S]*?)<\/script>/);
if (!tailwindConfigScript) throw new Error('Could not find the Tailwind configuration in code.html.');
const tailwindScope = { tailwind: {} };
vm.runInNewContext(tailwindConfigScript[1], tailwindScope, { filename: 'code.html:tailwind-config' });
const tailwindConfig = tailwindScope.tailwind.config;
tailwindConfig.content = ['code.html', 'app.js', 'site.js', 'animations.js']
  .map((fileName) => path.join(projectRoot, fileName));
const temporaryTailwindConfig = path.join(os.tmpdir(), `inknovio-tailwind-${process.pid}.cjs`);
fs.writeFileSync(temporaryTailwindConfig, `module.exports = ${JSON.stringify(tailwindConfig)};`);
try {
  execFileSync(process.execPath, [
    tailwindCli,
    '--config',
    temporaryTailwindConfig,
    '--input',
    path.join(projectRoot, 'styles.css'),
    '--output',
    path.join(outputDirectory, 'styles.css'),
    '--minify'
  ], { cwd: projectRoot, stdio: 'inherit' });
} finally {
  fs.rmSync(temporaryTailwindConfig, { force: true });
}
fs.writeFileSync(path.join(outputDirectory, '_routes.json'), JSON.stringify({
  version: 1,
  include: ['/api/*', '/uploads/*'],
  exclude: []
}, null, 2));
fs.writeFileSync(path.join(outputDirectory, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN

/assets/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/styles.css
  Cache-Control: public, max-age=0, s-maxage=86400, stale-while-revalidate=604800

/*.js
  Cache-Control: public, max-age=0, s-maxage=86400, stale-while-revalidate=604800
`);

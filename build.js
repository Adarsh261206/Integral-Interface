const fs = require('fs');
const path = require('path');
const { page } = require('./src/layout');

const root = __dirname;

const routes = [
  { file: 'index.html', meta: require('./src/pages/home') },
  { file: 'about/index.html', meta: require('./src/pages/about') },
  { file: 'services/index.html', meta: require('./src/pages/services') },
  { file: 'testimonials/index.html', meta: require('./src/pages/testimonials') },
  { file: 'contact/index.html', meta: require('./src/pages/contact') }
];

for (const route of routes) {
  const target = path.join(root, route.file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, page(route.meta), 'utf8');
  console.log(`built ${route.file}`);
}

const legacyTestimonialPath = path.join(root, 'blog', 'index.html');
fs.mkdirSync(path.dirname(legacyTestimonialPath), { recursive: true });
fs.writeFileSync(
  legacyTestimonialPath,
  `<!doctype html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=/testimonials/">
  <link rel="canonical" href="https://integralinterface.co.in/testimonials/">
  <meta name="robots" content="noindex, nofollow">
  <title>Redirecting to Testimonials – IIMC</title>
</head>
<body>
  <p><a href="/testimonials/">Continue to Testimonials</a></p>
</body>
</html>
`,
  'utf8'
);
console.log('built blog/index.html redirect');

const notFoundBody = `
    <section class="section not-found" aria-labelledby="not-found-title">
      <div class="container not-found__inner">
        <p class="eyebrow">IIMC</p>
        <h1 id="not-found-title">Page not found</h1>
        <p class="not-found__text">The page you are looking for may have moved or is no longer available.</p>
        <div class="not-found__actions">
          <a class="btn btn--navy" href="/">Home</a>
          <a class="text-link" href="/contact/">Lets Connect</a>
        </div>
      </div>
    </section>
`;

fs.writeFileSync(
  path.join(root, '404.html'),
  page({
    title: 'Page not found – IIMC',
    description: 'The page you are looking for may have moved or is no longer available.',
    path: '/404.html',
    active: '',
    body: notFoundBody,
    noindex: true
  }),
  'utf8'
);
console.log('built 404.html');

const urls = routes.map((route) => {
  const meta = route.meta;
  return `  <url>
    <loc>https://integralinterface.co.in${meta.path}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>${meta.path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${meta.path === '/' ? '1.0' : '0.8'}</priority>
  </url>`;
});

fs.writeFileSync(
  path.join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'robots.txt'),
  `User-agent: *
Allow: /

Sitemap: https://integralinterface.co.in/sitemap.xml
`,
  'utf8'
);

fs.writeFileSync(
  path.join(root, '_headers'),
  `/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()

/assets/*
  Cache-Control: public, max-age=604800
`,
  'utf8'
);

fs.writeFileSync(
  path.join(root, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Integral Interface Management Consultancy',
      short_name: 'IIMC',
      icons: [
        { src: '/assets/images/favicon.jpg', sizes: '32x32', type: 'image/jpeg' },
        { src: '/assets/images/apple-touch-icon.jpg', sizes: '180x180', type: 'image/jpeg' }
      ],
      theme_color: '#182B42',
      background_color: '#F7F6F2',
      display: 'standalone'
    },
    null,
    2
  ),
  'utf8'
);

console.log('build complete');

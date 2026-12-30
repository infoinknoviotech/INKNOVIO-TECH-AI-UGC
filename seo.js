const structuredData = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://inknovio.com/#organization',
      name: 'INKNOVIO TECH',
      url: 'https://inknovio.com/',
      logo: 'https://inknovio.com/assets/inknovio-logo.jpeg',
      image: 'https://inknovio.com/assets/inknovio-logo.jpeg',
      sameAs: ['https://www.linkedin.com/company/inknoviotech/home/']
    },
    {
      '@type': 'WebSite',
      '@id': 'https://inknovio.com/#website',
      name: 'INKNOVIO TECH',
      url: 'https://inknovio.com/',
      publisher: { '@id': 'https://inknovio.com/#organization' },
      inLanguage: 'en'
    },
    {
      '@type': 'WebPage',
      '@id': 'https://inknovio.com/#webpage',
      name: 'INKNOVIO TECH | AI UGC Ads & Creative Production for E-commerce',
      url: 'https://inknovio.com/',
      isPartOf: { '@id': 'https://inknovio.com/#website' },
      about: { '@id': 'https://inknovio.com/#organization' },
      inLanguage: 'en'
    },
    ...[
      ['AI UGC Video Ads', 'AI-powered UGC-style video advertising creatives for DTC and e-commerce brands.'],
      ['AI Creators and Virtual Avatars', 'Virtual creators and avatars developed for advertising campaigns.'],
      ['Ad Creative Variations', 'Multiple creative hooks, angles, and variations for advertising tests.'],
      ['Product-Focused Advertising', 'Product storytelling and advertising creatives focused on clear product value.'],
      ['Ad Scripts and Creative Hooks', 'Direct-response ad scripts and hooks for paid creative production.'],
      ['Creative Testing Assets', 'Batch advertising assets prepared for creative testing workflows.']
    ].map(([name, description], index) => ({
      '@type': 'Service',
      '@id': `https://inknovio.com/#service-${index + 1}`,
      name,
      description,
      provider: { '@id': 'https://inknovio.com/#organization' }
    }))
  ]
});

module.exports = [
  '<title>INKNOVIO TECH | AI UGC Ads &amp; Creative Production for E-commerce</title>',
  '<meta name="description" content="INKNOVIO TECH creates AI-powered UGC video ads, virtual creators, product-focused advertising, and scalable creative assets for DTC and e-commerce brands.">',
  '<meta name="robots" content="index, follow, max-image-preview:large">',
  '<meta name="theme-color" content="#10131c">',
  '<link rel="icon" href="/favicon.png?v=inknovio-logo-v2" type="image/png" sizes="480x480">',
  '<link rel="icon" href="/favicon.ico?v=inknovio-logo-v2" type="image/x-icon" sizes="48x48">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=inknovio-logo-v2" sizes="180x180">',
  '<link rel="canonical" href="https://inknovio.com/">',
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="INKNOVIO TECH">',
  '<meta property="og:title" content="INKNOVIO TECH | AI UGC Ads &amp; Creative Production for E-commerce">',
  '<meta property="og:description" content="AI-powered UGC video ads, virtual creators, product-focused advertising, and scalable creative assets for DTC and e-commerce brands.">',
  '<meta property="og:url" content="https://inknovio.com/">',
  '<meta property="og:image" content="https://inknovio.com/assets/inknovio-logo.jpeg">',
  '<meta property="og:image:alt" content="INKNOVIO TECH AI creative production">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<meta name="twitter:title" content="INKNOVIO TECH | AI UGC Ads &amp; Creative Production for E-commerce">',
  '<meta name="twitter:description" content="AI-powered UGC video ads, virtual creators, product-focused advertising, and scalable creative assets for DTC and e-commerce brands.">',
  '<meta name="twitter:image" content="https://inknovio.com/assets/inknovio-logo.jpeg">',
  `<script type="application/ld+json">${structuredData}</script>`
].join('');

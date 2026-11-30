/** Canonical site URL used for SEO, sitemap, and social previews. Update when domain is live. */
export const siteUrl = 'https://nicleinc.com';

export const siteName = 'Nicle, Inc.';

export const defaultSeo = {
  title: 'Nicle, Inc. | AI Software, Social Platforms & the Nicer Ecosystem',
  description:
    'Nicle, Inc. builds the Nicer ecosystem: AI-powered communication and social products for positive human connection.',
  image: '/og-default.png',
  imageAlt: 'Nicle, Inc. — building the future of artificial intelligence and human connection',
  type: 'website' as const,
  twitterCard: 'summary_large_image' as const,
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nicle, Inc.',
  legalName: 'Nicle, Inc.',
  identifier: [
    {
      '@type': 'PropertyValue',
      propertyID: 'Delaware Division of Corporations File Number',
      value: '10843843',
    },
    {
      '@type': 'PropertyValue',
      propertyID: 'CAC RC Number (Nigeria), Nicle PLC',
      value: '9906392',
    },
  ],
  address: [
    {
      '@type': 'PostalAddress',
      addressLocality: 'Port Harcourt',
      addressRegion: 'Rivers',
      addressCountry: 'NG',
    },
    {
      '@type': 'PostalAddress',
      addressRegion: 'DE',
      addressCountry: 'US',
    },
  ],
  areaServed: 'Worldwide',
  url: siteUrl,
  logo: `${siteUrl}/nicle-n-512.png`,
  foundingDate: '2026-11-17',
  parentOrganization: {
    '@type': 'Organization',
    name: 'All Things Web Technology Inc.',
    foundingDate: '2019-07-05',
    founder: {
      '@type': 'Person',
      name: 'Mr. Highness HC',
    },
  },
  founder: [
    { '@type': 'Person', name: 'Mr. Highness HC' },
    { '@type': 'Person', name: 'Mr. Justice Friday' },
  ],
  sameAs: [],
  description: defaultSeo.description,
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteName,
  url: siteUrl,
  description: defaultSeo.description,
  publisher: {
    '@type': 'Organization',
    name: siteName,
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/nicle-n-512.png`,
    },
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: `${siteUrl}/products?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

export const sitemapPaths = [
  '/',
  '/about',
  '/about/founders',
  '/products',
  '/nicerwave',
  '/nicerapp',
  '/nicer-ai-plus',
  '/team',
  '/team/highness-hc',
  '/team/justice-friday',
  '/team/kiowa-george',
  '/team/divine-amadi',
  '/news',
  '/contact',
  '/careers',
  '/social',
  '/intelligence',
  '/security',
];

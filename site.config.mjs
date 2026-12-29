// ONE place to edit business details. Everything marked PLACEHOLDER should be swapped before launch.
export default {
  name: 'Victorium Hospitality',
  url: process.env.SITE_URL || 'https://www.example.com', // PLACEHOLDER: production domain (used for canonical URLs + sitemap)
  email: process.env.CONTACT_EMAIL || 'inquiries@example.com', // PLACEHOLDER: Victorium's inbox. Form submissions are delivered here.
  phone: '', // optional, e.g. '+1 555 000 0000'. Leave empty to hide. The site never depends on calls.
  address: '', // optional, e.g. 'City, State'
  // Form delivery. Default uses FormSubmit (no backend, emails the address above).
  // Swap for Formspree/Netlify Forms/your own API by changing this URL.
  // The first submission triggers a one-time confirmation email to `email`.
  formEndpoint: (email) => `https://formsubmit.co/${email}`,
  // Optional: set to your Formspree-style AJAX URL to override formEndpoint completely.
  formEndpointOverride: process.env.FORM_ENDPOINT || '',
  // Image format used for all site images in /images. Ships as 'svg' illustrations.
  // After adding real photos named the same (hero.webp, ...), change to 'webp'.
  imageExt: 'svg',
  // Live photos from the Unsplash CDN (free for commercial use). Value = the path after images.unsplash.com/.
  // Resized and compressed by the CDN per request. If one fails to load, the local illustration is shown.
  // To swap a photo: paste a new Unsplash photo path. To use local files only, set this to {}.
  remoteImages: {
    hero: 'photo-1566073771259-6a8506099945',
    'franchise-hero': 'photo-1551882547-ff40c63fe5fa',
    staffing: 'photo-1521737604893-d14cc237f11d',
    operations: 'photo-1564501049412-61c2a3083791',
    restaurant: 'photo-1414235077428-338989a2e8c0',
    housekeeping: 'photo-1631049307264-da0ec9d70304',
    'franchise-service': 'photo-1555396273-367ea4eb4db5',
    approach: 'photo-1517248135467-4c7edcad34c4',
    franchise: 'photo-1556761175-5973dc0f32e7',
    about: 'photo-1522071820081-009f0129c71c',
  },
  // Franchise brands under Victorium Hospitality (shown on the Franchise page).
  // `image` = Unsplash photo path, or a local file like '/images/brands/brewzeen.webp'.
  // `logo`  = optional local logo file, e.g. '/images/brands/brewzeen-logo.svg' (SVG or transparent PNG/WebP). Empty = hidden.
  brands: [
    { name: 'M3 Mayukha Mughal Mandi', type: 'Mughlai & Mandi Restaurant', url: 'https://www.m3mayukhamandi.com/',
      text: 'A restaurant brand serving Mughlai and mandi dishes, built for shared family dining.',
      image: 'photo-1563379091339-03b21ab4a4f8', logo: '/images/brands/m3-logo.svg' },
    { name: 'Panther The Restro', type: 'Restaurant', url: 'https://panthertherestro.com/',
      text: 'A restaurant brand designed around a strong identity, a dependable menu and consistent service.',
      image: 'photo-1552566626-52f8b828add9', logo: '/images/brands/panther-logo.svg' },
    { name: 'Brewzeen', type: 'Café', url: 'https://brewzeen.com/',
      text: 'A café brand for coffee, quick bites and everyday visits, with a compact, easy-to-run format.',
      image: 'photo-1501339847302-ac426a4a7cbb', logo: '/images/brands/brewzeen-logo.svg' },
  ],
  // Social-share image (must be JPG/PNG, 1200x630), e.g. '/images/og.jpg'. Empty = omitted.
  ogImage: '',
  responseTime: 'We reply within one business day.',
};

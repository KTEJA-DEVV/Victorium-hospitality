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
  // Social-share image (must be JPG/PNG, 1200x630), e.g. '/images/og.jpg'. Empty = omitted.
  ogImage: '',
  responseTime: 'We reply within one business day.',
};

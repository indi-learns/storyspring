// One place for every value you will need to change before launch.
// Anything in [BRACKETS] is a placeholder.

export const SITE = {
  name: 'StorySpring',
  // Your real domain, with https:// and no trailing slash. Used for canonical
  // URLs, the sitemap, RSS and structured data.
  url: 'https://www.storyspring.example',
  tagline: 'Writing workbooks and craft guides.',
  description:
    'Practical writing workbooks and long-form craft guides built on five story foundations: character, structure, world, scene and voice.',
  legalName: '[LEGAL ENTITY NAME]',
  contactEmail: 'hello@storyspring.example',
  // Business mailing address for email footers and legal pages.
  mailingAddress: '[BUSINESS MAILING ADDRESS]',
  locale: 'en_US',

  author: {
    name: '[AUTHOR NAME]',
    credentials: '[CREDENTIAL LINE, e.g. MFA, story development background]',
    bio: '[2–3 sentence bio: training, story-development work, teaching. This appears on every guide.]',
  },

  // Kit (formerly ConvertKit). In Kit: Grow › Landing Pages & Forms › your form
  // › Publish › HTML. Copy the form's action URL here.
  kit: {
    formAction: 'https://app.kit.com/forms/[KIT_FORM_ID]/subscriptions',
  },

  // Payhip. Each product's Payhip ID goes in that product's file in
  // src/content/products (the part after payhip.com/b/).
  payhip: {
    storeUrl: 'https://payhip.com/[YOUR_PAYHIP_STORE]',
  },

  social: {
    instagram: 'https://www.instagram.com/[HANDLE]',
    pinterest: 'https://www.pinterest.com/[HANDLE]',
  },
};

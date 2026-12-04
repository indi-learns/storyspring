// Every internal link goes through url() so the site works both at a domain
// root (www.yoursite.com/) and in a subfolder (indi-learns.github.io/storyspring/).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site-relative path with the base folder added: url('/shop/') → '/storyspring/shop/' */
export const url = (path: string) => (path.startsWith('/') ? BASE + path : path);

/** Full absolute URL, for canonical links, structured data and feeds. */
export const abs = (path: string) => new URL(url(path), import.meta.env.SITE).href;

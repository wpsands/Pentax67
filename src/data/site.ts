export const siteUrl = 'https://pentax67guide.com';
export const siteName = 'Pentax 67 Guide';
export const authorId = `${siteUrl}/#page-sands`;
export const defaultOgImage = '/images/og-pentax-67-guide.jpg';
export const lastUpdated = '2026-12-13';

export const author = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': authorId,
  name: 'Page Sands',
  url: `${siteUrl}/about/`,
  jobTitle: 'Photographer',
  homeLocation: { '@type': 'Place', name: 'Charleston, SC' },
  knowsAbout: ['Pentax 67', 'Pentax 6x7', 'Medium format film photography', '120 film', 'Film camera repair and CLA'],
  sameAs: [
    'https://pagesands.com',
    'https://www.flickr.com/photos/page/',
    'https://www.instagram.com/pagesands/',
    'https://www.linkedin.com/in/wpsands/',
  ],
};

export interface Guide {
  slug: string; // path without leading/trailing slash
  nav: string; // short label for menus
  title: string; // card title
  blurb: string; // one-line card description
  group: 'camera' | 'lenses' | 'shooting' | 'ownership' | 'more';
}

export const guides: Guide[] = [
  { slug: 'versions', nav: 'Versions', title: 'Pentax 6x7 vs 67 vs 67II: Every Version Compared', blurb: 'Which body to buy, what MLU means, and how to tell the versions apart.', group: 'camera' },
  { slug: 'specs', nav: 'Specs & Weight', title: 'Pentax 67 Specs and Weight', blurb: 'Body specs, weight with each finder and lens, battery, flash sync, and mount.', group: 'camera' },
  { slug: 'viewfinders', nav: 'Viewfinders', title: 'Pentax 67 Viewfinders and Prisms', blurb: 'Waist-level finder, TTL metering prism, AE prism, and how to tell prism versions apart.', group: 'camera' },
  { slug: 'waist-level-finder', nav: 'Waist-Level Finder', title: 'Pentax 67 Waist-Level Finder', blurb: 'Folding vs rigid hood, how it compares with a prism, and what to check before you buy.', group: 'camera' },
  { slug: 'lenses', nav: 'Lenses', title: 'Pentax 67 Lenses: The Complete Lineup', blurb: 'Every focal length from the 35mm fisheye to the 1000mm mirror, ranked by what to buy first.', group: 'lenses' },
  { slug: 'manual', nav: 'How to Use', title: 'Pentax 67 Manual: How to Use the 6x7 and 67', blurb: 'Controls, loading film, metering, mirror lockup, flash, and handheld technique.', group: 'shooting' },
  { slug: 'mirror-lockup', nav: 'Mirror Lockup', title: 'Pentax 67 Mirror Lockup (MLU)', blurb: 'Which bodies have it, how to use it, and which shutter speeds it helps.', group: 'shooting' },
  { slug: 'film', nav: 'Film', title: 'Best Film for the Pentax 67', blurb: 'Color negative, black and white, and slide stocks that suit 6x7.', group: 'shooting' },
  { slug: 'scanning', nav: 'Scanning', title: 'How to Scan 6x7 Negatives at Home', blurb: 'Camera scanning, flatbeds, film holders, resolution, and converting negatives.', group: 'shooting' },
  { slug: 'accessories', nav: 'Accessories', title: 'Pentax 67 Accessories Worth Buying', blurb: 'Grips, cable releases, hoods, straps, meters, and flash.', group: 'shooting' },
  { slug: 'battery', nav: 'Battery', title: 'Pentax 67 Battery Guide', blurb: 'Which 6V battery to buy, how to change and test it, and how long it lasts.', group: 'ownership' },
  { slug: 'troubleshooting', nav: 'Troubleshooting', title: 'Pentax 67 Troubleshooting', blurb: 'Mirror stuck up, shutter will not fire, light leaks, meter drift, and frame spacing.', group: 'ownership' },
  { slug: 'repair', nav: 'CLA & Repair', title: 'Pentax 67 CLA and Repair', blurb: 'What a CLA includes, what it costs, and who services the 6x7, 67, and 67II.', group: 'ownership' },
  { slug: 'buying-guide', nav: 'Buying Guide', title: 'Pentax 67 Buying Guide', blurb: 'Where to buy, what to check, and what a full starter kit costs.', group: 'ownership' },
  { slug: 'compare', nav: 'Comparisons', title: 'Pentax 67 vs Other Medium Format Cameras', blurb: 'Against the Mamiya RB67/RZ67, Mamiya 7, Hasselblad 500C/M, and Fuji GW690.', group: 'more' },
  { slug: 'compare/mamiya-7', nav: 'vs Mamiya 7', title: 'Pentax 67 vs Mamiya 7', blurb: 'SLR vs rangefinder: weight, lenses, flash sync, and price.', group: 'more' },
  { slug: 'compare/mamiya-rb67', nav: 'vs Mamiya RB67', title: 'Pentax 67 vs Mamiya RB67', blurb: 'Field SLR vs studio system: rotating back, bellows, flash, and battery.', group: 'more' },
  { slug: 'sample-images', nav: 'Sample Images', title: 'Pentax 67 Sample Images', blurb: 'Real rolls from the Lowcountry, with the lens and film for each frame.', group: 'more' },
  { slug: 'glossary', nav: 'Glossary', title: 'Pentax 67 Glossary', blurb: 'CLA, MLU, LS, TTL, CdS, Takumar, and the other terms you will run into.', group: 'more' },
  { slug: 'about', nav: 'About', title: 'About the Author', blurb: 'Who writes this guide and why.', group: 'more' },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

export interface Lens {
  slug: string;
  name: string; // full name
  short: string; // e.g. "105mm f/2.4"
  equiv: string; // 35mm equivalent focal length
  type: string;
  price?: string;
  verdict: string;
  priority?: number; // purchase priority for the ranked list
  use: string; // one-line use case for the ranked table
  weight: string;
  filter: string;
  siblings: [string, string]; // slugs of two related lens pages
}

export const lensPages: Lens[] = [
  { slug: '105mm-f2-4', name: 'SMC Pentax 67 105mm f/2.4', short: '105mm f/2.4', equiv: '≈ 50mm', type: 'Standard', price: '$400–700', verdict: 'Buy this first.', priority: 1, use: 'Everyday, portraits', weight: '590 g', filter: '67mm', siblings: ['90mm-f2-8', '165mm-f2-8'] },
  { slug: '75mm-f4-5', name: 'SMC Pentax 67 75mm f/4.5', short: '75mm f/4.5', equiv: '≈ 36mm', type: 'Wide-normal', price: '$100–200', verdict: 'The second lens to buy. Absurd value.', priority: 2, use: 'Wide-normal, travel', weight: '560 g', filter: '82mm', siblings: ['55mm-f4', '105mm-f2-4'] },
  { slug: '165mm-f2-8', name: 'SMC Pentax 67 165mm f/2.8', short: '165mm f/2.8', equiv: '≈ 79mm', type: 'Portrait telephoto', verdict: 'Premium portrait lens.', priority: 3, use: 'Head-and-shoulders portraits', weight: '830 g', filter: '67mm', siblings: ['105mm-f2-4', '165mm-f4-ls'] },
  { slug: '90mm-f2-8', name: 'SMC Pentax 67 90mm f/2.8 (and 90mm f/2.8 LS)', short: '90mm f/2.8', equiv: '≈ 43mm', type: 'Standard', verdict: 'Closer-focusing alternative to the 105mm. LS version for flash.', priority: 4, use: 'Close portraits, flash (LS)', weight: '480 g (LS 610 g)', filter: '67mm', siblings: ['105mm-f2-4', '75mm-f4-5'] },
  { slug: '55mm-f4', name: 'SMC Pentax 67 55mm f/4', short: '55mm f/4', equiv: '≈ 26mm', type: 'Wide angle', verdict: 'The wide angle most kits need.', priority: 5, use: 'Landscape, architecture', weight: '725 g', filter: '77mm', siblings: ['45mm-f4', '75mm-f4-5'] },
  { slug: '135mm-f4-macro', name: 'SMC Pentax 67 135mm f/4 Macro', short: '135mm f/4 Macro', equiv: '≈ 65mm', type: 'Macro', verdict: 'Excellent if close-up work is your thing.', priority: 6, use: 'Close-up, tight portraits', weight: '620 g', filter: '67mm', siblings: ['105mm-f2-4', '165mm-f2-8'] },
  { slug: '45mm-f4', name: 'SMC Pentax 67 45mm f/4', short: '45mm f/4', equiv: '≈ 22mm', type: 'Ultra-wide', verdict: 'Specialized. Buy only if you need ultra-wide.', priority: 7, use: 'Ultra-wide landscape', weight: '485 g', filter: '82mm', siblings: ['55mm-f4', '35mm-fisheye'] },
  { slug: '200mm-f4', name: 'SMC Pentax 67 200mm f/4', short: '200mm f/4', equiv: '≈ 96mm', type: 'Telephoto', verdict: 'Good if you need reach.', priority: 8, use: 'Compressed landscape, reach', weight: '795 g', filter: '77mm', siblings: ['165mm-f2-8', '300mm-f4'] },
  { slug: '120mm-f3-5-soft', name: 'SMC Pentax 67 Soft 120mm f/3.5', short: '120mm f/3.5 Soft', equiv: '≈ 58mm', type: 'Soft focus', price: '$130–250', verdict: 'A specialty portrait and glow lens.', use: 'Soft-focus portraits', weight: '520 g', filter: '77mm', siblings: ['105mm-f2-4', '165mm-f2-8'] },
  { slug: '165mm-f4-ls', name: 'SMC Pentax 67 LS 165mm f/4', short: '165mm f/4 LS', equiv: '≈ 79mm', type: 'Leaf-shutter telephoto', price: '$300–500', verdict: 'The portrait lens for flash at up to 1/500s.', use: 'Portraits with flash', weight: '780 g', filter: '77mm', siblings: ['165mm-f2-8', '90mm-f2-8'] },
  { slug: '300mm-f4', name: 'SMC Pentax 67 300mm f/4 (and ED [IF])', short: '300mm f/4', equiv: '≈ 144mm', type: 'Telephoto', price: '$100–250 ($850–1,500 for ED [IF])', verdict: 'Cheap long reach; 5 m close focus.', use: 'Long telephoto', weight: '≈ 1,430 g', filter: '82mm', siblings: ['200mm-f4', '400mm-f4'] },
  { slug: '400mm-f4', name: 'Pentax 67 400mm f/4 (Takumar and M* ED [IF])', short: '400mm f/4', equiv: '≈ 192mm', type: 'Telephoto', price: '$250–600 (Takumar)', verdict: 'Specialist tripod telephoto.', use: 'Wildlife, distant subjects', weight: '2,570 g (Takumar)', filter: '77mm rear (Takumar)', siblings: ['300mm-f4', '200mm-f4'] },
  { slug: '35mm-fisheye', name: 'SMC Pentax 67 Fish-Eye 35mm f/4.5', short: '35mm f/4.5 Fisheye', equiv: '≈ 17mm (fisheye)', type: 'Fisheye', verdict: 'A specialty lens. Rent before you buy.', use: 'Fisheye, creative', weight: '900 g', filter: 'Built-in', siblings: ['45mm-f4', '55mm-f4'] },
];

export const lensBySlug = (slug: string) => lensPages.find((l) => l.slug === slug);

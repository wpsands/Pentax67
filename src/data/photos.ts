// Page Sands' own Pentax 6x7 frames, from his Flickr photostream (flickr.com/photos/page).
// Sizes are the 1600px renditions made from his Flickr originals.
export interface Photo {
  slug: string;
  w: number;
  h: number;
  film: string;
  lens?: string; // only when Page's Flickr notes name it
  place: string;
  alt: string;
  flickr: string;
}

export const photos: Record<string, Photo> = {
  shemCreek: { slug: 'shem-creek-path-portra160', w: 1600, h: 1260, film: 'Portra 160', lens: 'Takumar 55mm f/3.5', place: 'Shem Creek, SC', alt: 'Wooden boardwalk crossing marsh grass toward docks at sunset, lamppost and long shadows, sun through a tree', flickr: 'https://www.flickr.com/photos/page/51885667530/' },
  sportfisher: { slug: 'sportfisher-portra400', w: 1600, h: 1305, film: 'Portra 400', place: 'Morehead City, NC', alt: 'Glossy white sportfishing boat moored at a marina beside wooden pilings, warm light on the water', flickr: 'https://www.flickr.com/photos/page/54969580418/' },
  sullivansFog: { slug: 'sullivans-fog-portra400', w: 1600, h: 1305, film: 'Portra 400', place: "Sullivan's Island, SC", alt: 'Person throwing a ball for a dog at the edge of a fog-covered beach, footprints in the wet sand', flickr: 'https://www.flickr.com/photos/page/54969516713/' },
  overpass: { slug: 'charleston-overpass-portra400', w: 1600, h: 1305, film: 'Portra 400', place: 'Downtown Charleston, SC', alt: 'Curving concrete highway overpasses mirrored in still water on a hazy morning, ducks swimming', flickr: 'https://www.flickr.com/photos/page/55068600576/' },
  breachFishing: { slug: 'breach-inlet-fishing-cinestill400d', w: 1600, h: 1305, film: 'CineStill 400D', place: 'Breach Inlet, SC', alt: 'Two people fishing from camp chairs on a bridge sidewalk above a tidal creek and green marsh', flickr: 'https://www.flickr.com/photos/page/53952831657/' },
  sullivansBw: { slug: 'sullivans-fog-2', w: 1600, h: 1305, film: 'Black and white', place: "Sullivan's Island, SC", alt: 'Black-and-white view of gentle waves rolling onto a beach, the horizon lost in thick fog', flickr: 'https://www.flickr.com/photos/page/54968509447/' },
  frenchBroad: { slug: 'french-broad-river-portra400', w: 1600, h: 1305, film: 'Portra 400', place: 'French Broad River, NC', alt: 'Leaning trees in early golden light over a misty river, green grass on the bank', flickr: 'https://www.flickr.com/photos/page/55227755876/' },
  dunes: { slug: 'dunes-400h', w: 1600, h: 1247, film: 'Fuji Pro 400H', lens: 'Takumar 55mm f/3.5', place: 'Folly Beach, SC', alt: 'White sand dune with footprints and dry grass under maritime trees and a clear blue sky', flickr: 'https://www.flickr.com/photos/page/51891447355/' },
  breachFlats: { slug: 'breach-inlet-400h', w: 1600, h: 1305, film: 'Fuji Pro 400H', place: 'Breach Inlet, SC', alt: 'Low-tide sand flats with a winding channel under heavy grey clouds, two small figures far off', flickr: 'https://www.flickr.com/photos/page/53953695051/' },
};

export const gallery = ['sportfisher', 'sullivansFog', 'overpass', 'breachFishing', 'sullivansBw', 'frenchBroad', 'dunes', 'breachFlats'].map((k) => photos[k]);

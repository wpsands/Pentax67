// Page Sands' own Pentax 6x7 frames, from his Flickr photostream (flickr.com/photos/page).
export interface Photo {
  slug: string;
  w: number;
  h: number;
  film: string;
  place: string;
  alt: string;
  flickr: string;
}

export const photos: Record<string, Photo> = {
  shemCreek: { slug: 'shem-creek-path-portra160', w: 1023, h: 806, film: 'Portra 160', place: 'Shem Creek, SC', alt: 'Wooden boardwalk crossing marsh grass toward docks at sunset, lamppost and long shadows, sun through a tree', flickr: 'https://www.flickr.com/photos/page/51885667530/' },
  sportfisher: { slug: 'sportfisher-portra400', w: 1023, h: 835, film: 'Portra 400', place: 'Charleston, SC', alt: 'Glossy white sportfishing boat moored at a marina beside wooden pilings, warm light on the water', flickr: 'https://www.flickr.com/photos/page/54969580418/' },
  sullivansFog: { slug: 'sullivans-fog-portra400', w: 1024, h: 835, film: 'Portra 400', place: "Sullivan's Island, SC", alt: 'Person throwing a ball for a dog at the edge of a fog-covered beach, footprints in the wet sand', flickr: 'https://www.flickr.com/photos/page/54969516713/' },
  overpass: { slug: 'charleston-overpass-portra400', w: 1023, h: 835, film: 'Portra 400', place: 'Downtown Charleston, SC', alt: 'Curving concrete highway overpasses mirrored in still water on a hazy morning, ducks swimming', flickr: 'https://www.flickr.com/photos/page/55068600576/' },
  breachFishing: { slug: 'breach-inlet-fishing-cinestill400d', w: 1024, h: 835, film: 'CineStill 400D', place: 'Breach Inlet, SC', alt: 'Two people fishing from camp chairs on a bridge sidewalk above a tidal creek and green marsh', flickr: 'https://www.flickr.com/photos/page/53952831657/' },
  sullivansBw: { slug: 'sullivans-fog-2', w: 1023, h: 835, film: 'Black and white', place: "Sullivan's Island, SC", alt: 'Black-and-white view of gentle waves rolling onto a beach, the horizon lost in thick fog', flickr: 'https://www.flickr.com/photos/page/54968509447/' },
  frenchBroad: { slug: 'french-broad-river-portra400', w: 1024, h: 835, film: 'Portra 400', place: 'French Broad River, NC', alt: 'Leaning trees in early golden light over a misty river, green grass on the bank', flickr: 'https://www.flickr.com/photos/page/55227755876/' },
  dunes: { slug: 'dunes-400h', w: 1024, h: 798, film: 'Fuji Pro 400H', place: 'Lowcountry dunes, SC', alt: 'White sand dune with footprints and dry grass under maritime trees and a clear blue sky', flickr: 'https://www.flickr.com/photos/page/51891447355/' },
  breachFlats: { slug: 'breach-inlet-400h', w: 1023, h: 835, film: 'Fuji Pro 400H', place: 'Breach Inlet, SC', alt: 'Low-tide sand flats with a winding channel under heavy grey clouds, two small figures far off', flickr: 'https://www.flickr.com/photos/page/53953695051/' },
};

export const gallery = ['sportfisher', 'sullivansFog', 'overpass', 'breachFishing', 'sullivansBw', 'frenchBroad', 'dunes', 'breachFlats'].map((k) => photos[k]);

// Where each public place is, for search engines. From OpenStreetMap, the Census address lookup and the
// photos' own location tags, checked against each other in December 2026. Large parks use one central point.
// Never add a client's home or any private address.
const POINTS: Record<string, [lat: number, lon: number]> = {
  // Cities
  'los-angeles-photographer': [34.0536, -118.2427],
  'manhattan-beach-photographer': [33.8872, -118.4104],
  'el-segundo-photographer': [33.917, -118.4156],
  'redondo-beach-photographer': [33.8398, -118.3845],
  'torrance-photographer': [33.8371, -118.3413],
  'palos-verdes-photographer': [33.7872, -118.4018],
  'malibu-photographer': [34.0355, -118.6894],
  'carson-photographer': [33.8317, -118.2817],
  // Photoshoot locations
  'malaga-cove': [33.804, -118.3953],
  'malaga-cove-library': [33.7987, -118.3892],
  'palos-verdes-cliffs': [33.7872, -118.4018],
  'redondo-beach-harbor': [33.8456, -118.3991],
  'manhattan-beach-pier': [33.8838, -118.4133],
  'el-segundo-beach': [33.9106, -118.4262],
  'downtown-los-angeles': [34.048, -118.2521],
  'pasadena-city-hall': [34.1477, -118.1439],
  'malibu-beaches': [34.0355, -118.6894],
  'malibu-creek': [34.0836, -118.7453],
  'vasquez-rocks': [34.4885, -118.3215],
  'angeles-national-forest': [34.3213, -117.9615],
  'imperial-sand-dunes': [32.9982, -115.0523],
  // Wedding venues
  'neighborhood-church-palos-verdes': [33.8014, -118.3989],
  'redondo-beach-historic-library': [33.8376, -118.3896],
  'alexandria-ballrooms': [34.0473, -118.2501],
  'greystone-mansion': [34.0921, -118.4016],
  'la-arboretum': [34.1433, -118.0527],
  'langham-huntington-pasadena': [34.1208, -118.1334],
  'bel-air-bay-club': [34.04, -118.545],
  'calamigos-ranch': [34.0917, -118.8178],
  'surf-and-sand-laguna-beach': [33.5304, -117.7733],
  'franciscan-gardens': [33.501, -117.663],
  'rancho-las-lomas': [33.6875, -117.6225],
  'heritage-museum-of-orange-county': [33.7218, -117.9097],
  'hilton-santa-barbara-beachfront': [34.4171, -119.6757],
  // Stories
  'la-arboretum-wedding': [34.1433, -118.0527],
  'the-adamson-house-wedding': [34.0345, -118.6805],
  'la-venta-inn-wedding': [33.7951, -118.4],
  'millwick-wedding-venue': [34.0442, -118.2368],
  'smogshoppe-wedding': [34.0337, -118.3769],
  'wayfarers-chapel-wedding': [33.744, -118.3778],
  'quail-ranch-wedding-simi-valley': [34.2734, -118.801],
  'virginia-country-club-wedding': [33.8376, -118.1967],
  'the-odonnell-house-wedding-palm-springs': [33.8239, -116.5508],
  'meadowood-napa-valley-wedding': [38.5193, -122.4627],
  'vasquez-rocks-engagement': [34.4885, -118.3215],
  'angeles-forest-engagement': [34.3096, -118.0003],
};

/** For a place whose two map sources disagree. */
const ADDRESSES: Record<string, string> = { 'saddlerock-ranch': '31727 Mulholland Highway, Malibu, CA 90265' };

/** The coordinates of a page's place, ready to spread into its data. */
export const located = (slug: string) => ({
  ...(POINTS[slug] && { geo: { '@type': 'GeoCoordinates', latitude: POINTS[slug][0], longitude: POINTS[slug][1] } }),
  ...(ADDRESSES[slug] && { address: ADDRESSES[slug] }),
});

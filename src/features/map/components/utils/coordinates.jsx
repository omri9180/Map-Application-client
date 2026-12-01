export function geoJsonToLeaflet(coordinates) {
  return coordinates.map(([lon, lat]) => [lat, lon]);
}
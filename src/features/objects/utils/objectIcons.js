import L from 'leaflet';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

export const defaultMarkerIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export const jeepIcon = L.divIcon({
  className: 'jeep-marker',
  html: '<span style="font-size: 30px;">🚙</span>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18],
});

export const peopleIcon = L.divIcon({
  className: 'people-icon',
  html: '<span style="font-size:30px">👥</span>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

export const campIcon = L.divIcon({
  className: 'camp-icon',
  html: '<span style="font-size:30px">⛺</span>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});
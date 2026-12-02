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

export const selectedMarkerIcon = L.divIcon({
  className: 'selected-marker',
  html: `
    <div style="
      width: 30px;
      height: 30px;
      background: #16a34a;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 0 0 2px #16a34a;
    "></div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  tooltipAnchor: [0, -15],
});

export const selectedJeepIcon = L.divIcon({
  className: 'selected-jeep-marker',
  html: `
    <div style="
      width: 36px;
      height: 36px;
      background: #dcfce7;
      border: 2px solid #16a34a;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      box-sizing: border-box;
    ">🚙</div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});
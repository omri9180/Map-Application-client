import { MapContainer, TileLayer } from 'react-leaflet';

import { MAP_CONFIG } from '../../../config/map.config';

import 'leaflet/dist/leaflet.css';
import styles from './MapView.module.css';
import MapDrawing from './MapDrawing';
import PolygonLayer from './PolygonLayer';

import MapObjectPlacement from './MapObjectPlacement';
import ObjectLayer from './ObjectLayer';

const MapView = () => {

 return (
    <MapContainer
      center={MAP_CONFIG.center}
      zoom={MAP_CONFIG.zoom}
      minZoom={MAP_CONFIG.minZoom}
      maxZoom={MAP_CONFIG.maxZoom}
      className={styles.map}
    >
      <TileLayer
        url={MAP_CONFIG.tileUrl}
        attribution={MAP_CONFIG.attribution}
        language={MAP_CONFIG.language}
      />

      <MapDrawing />

      <PolygonLayer />
      <MapObjectPlacement />
      <ObjectLayer />
    </MapContainer>
  );
}

export default MapView
import { Info } from 'lucide-react';

import useMapContext from '../../../hooks/useMapContext';
import { MAP_MODES } from '../../../config/map.constants';

import styles from './MapStatus.module.css';

const MapStatus =() => {
  const { state } = useMapContext();

  let message = 'Select an entity on the map.';

  if (state.mode === MAP_MODES.DRAW_POLYGON) {
    message = 'Click to add vertices. Click the first point to finish.';
  } else if (state.mode === MAP_MODES.ADD_OBJECT) {
    message = `Click on the map to place a ${state.objectType}.`;
  } else if (state.draftPolygon) {
    message = 'Polygon ready. Click Save to store it.';
  } else if (state.draftObjects.length > 0) {
    message = 'Objects ready. Click Save to store them.';
  }

  return (
    <div className={styles.status} role="status">
      <Info size={16} />
      <span>{message}</span>
    </div>
  );
}

export default MapStatus
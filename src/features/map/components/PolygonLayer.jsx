import { Polygon } from 'react-leaflet';

import useMapContext from '../../../hooks/useMapContext';
import { MAP_ACTIONS, MAP_MODES } from '../../../config/map.constants';
import { geoJsonToLeaflet } from './utils/coordinates';

const PolygonLayer = () => {
  const { state, dispatch } = useMapContext();

  const { polygons, draftPolygon, selectedItem, mode } = state;

  function handleSelect(polygon) {
    if (mode !== MAP_MODES.IDLE) return;

    dispatch({
      type: MAP_ACTIONS.SET_SELECTED_ITEM,
      payload: {
        id: polygon.id,
        type: 'polygon',
      },
    });
  }

  return (
    <>
      {polygons.map((polygon) => {const isSelected = selectedItem?.id === polygon.id && selectedItem?.type === 'polygon';
        return (
          <Polygon
            key={polygon.id}
            positions={polygon.geometry.coordinates.map(geoJsonToLeaflet)}
            pathOptions={{color: isSelected ? '#16a34a' : '#2563eb', fillOpacity: isSelected ? 0.4 : 0.2, weight: isSelected ? 4 : 2, }}
            eventHandlers={{ click: () => handleSelect(polygon), }}/>
        );
      })}

      {draftPolygon && (
        <Polygon
          key={draftPolygon.id}
          positions={ draftPolygon.geometry.coordinates.map(geoJsonToLeaflet)} pathOptions={{ color: '#f59e0b', fillOpacity: 0.2, weight: 2, dashArray: '6 6',}}
        />
      )}
    </>
  );
}

export default PolygonLayer
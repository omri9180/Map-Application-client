import {Polygon} from 'react-leaflet';

import useMapContext from '../../../hooks/useMapContext';
import {geoJsonToLeaflet} from './utils/coordinates';

const PolygonLayer = () => {
    const {state} = useMapContext();

    const {polygons, draftPolygon} = state;

    return (
        <>
            {polygons.map((polygon)=>(
                <Polygon
                    key={polygon.id}
                    positions={polygon.geometry.coordinates.map(geoJsonToLeaflet)}
                    pathOptions={{color: '#2563eb', fillOpacity: 0.2, weight: 2}}
                />
            ))}

            {draftPolygon && (
                <Polygon
                    key={draftPolygon.id}
                    positions={draftPolygon.geometry.coordinates.map(geoJsonToLeaflet)}
                    pathOptions={{color: '#2563eb', fillOpacity: 0.2, weight: 2, dashArray: '6 6'}}
                />
            )}
        </>
    );
}

export default PolygonLayer;
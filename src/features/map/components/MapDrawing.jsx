import {useEffect} from 'react';
import {useMap} from 'react-leaflet';

import useMapContext from '../../../hooks/useMapContext';

import {MAP_MODES, MAP_ACTIONS,} from '../../../config/map.constants';

import '@geoman-io/leaflet-geoman-free';
import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css';

const MapDrawing = () => {
    const map = useMap();
    const { state, dispatch } = useMapContext();

    const {mode} = state;

    useEffect(() => {
        if (mode === MAP_MODES.DRAW_POLYGON) {
            map.pm.enableDraw('Polygon', {
                snappable: false,
                allowsSelfIntersection: false,
            });
        }else{
            map.pm.disableDraw();
        }

        return () => {
            map.pm.disableDraw();
        }
    }, [map, mode]);

    useEffect(() => {
        const handleCreate = (e) => {
            if(e.shape !== 'Polygon') return;

            const layer = e.layer;

            const geometry = layer.toGeoJSON().geometry;

            map.removeLayer(layer);

            dispatch({
                type: MAP_ACTIONS.SET_DRAFT_POLYGON,
                payload: {
                    id: crypto.randomUUID(),
                    name: 'polygon',
                    geometry,
                },
            });
        }

        map.on('pm:create', handleCreate);

        return () => {
            map.off('pm:create', handleCreate);
        }
    }, [map, dispatch]);


    return null;
}

export default MapDrawing;
import {useMapEvents} from 'react-leaflet';
import useMapContext from '../../../hooks/useMapContext';

import{MAP_MODES, MAP_ACTIONS} from '../../../config/map.constants';

const MapObjectPlacement = () => {
    const { state, dispatch } = useMapContext();

    useMapEvents({
        click(e) {
            if(state.mode !== MAP_MODES.ADD_OBJECT || state.isLoading) return;

            const {lat, lng} = e.latlng;
            const newObject = {
                id: crypto.randomUUID(),
                name: state.objectType,
                type: state.objectType,
                geometry: {
                    type: 'Point',
                    coordinates: [lng, lat],
                },
            };
            dispatch({ type: MAP_ACTIONS.ADD_DRAFT_OBJECT, payload: newObject });
        }
    })
    return null;
}

export default MapObjectPlacement;
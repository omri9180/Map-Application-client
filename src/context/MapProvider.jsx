import {useReducer} from 'react';
import {MapContext} from './MapContext';
import {mapReducer, initialMapState} from './mapReducer';

const MapProvider = ({children}) => {
    const [state, dispatch] = useReducer(mapReducer, initialMapState);

    return (
        <MapContext.Provider value={{state, dispatch}}>
            {children}
        </MapContext.Provider>
    );
}

export default MapProvider;
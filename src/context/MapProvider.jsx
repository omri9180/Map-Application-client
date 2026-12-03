import {useReducer, useEffect} from 'react';
import {MapContext} from './MapContext';
import {mapReducer, initialMapState} from './mapReducer';

import { MAP_ACTIONS } from '../config/map.constants';
import { getPolygons } from '../api/polygon.api';
import { getObjects } from '../api/object.api';

const MapProvider = ({children}) => {
    const [state, dispatch] = useReducer(mapReducer, initialMapState);

    useEffect(()=>{
        let active = true;

        const loadMapData = async ()=>{
            dispatch({
                type: MAP_ACTIONS.SET_LOADING,
                payload: true
            })

            dispatch({
                type:MAP_ACTIONS.SET_ERROR,
                payload: null
            })

            try{
                const [polygons, objects] = await Promise.all([getPolygons(), getObjects()])

                if(!active) return

                dispatch({
                    type: MAP_ACTIONS.SET_POLYGONS,
                    payload: polygons
               })

                dispatch({
                    type:MAP_ACTIONS.SET_OBJECTS,
                    payload: objects   
                })
            }catch(error){
                if (!active) return;

                dispatch({
                type: MAP_ACTIONS.SET_ERROR,
                payload: 'Failed to load map data.',
                });

                console.error(error);
            }finally {
                if (active) {
                dispatch({
                    type: MAP_ACTIONS.SET_LOADING,
                    payload: false,
                });
                }
            }
        }
        loadMapData();
    },[])

    return (
        <MapContext.Provider value={{state, dispatch}}>
            {children}
        </MapContext.Provider>
    );
}

export default MapProvider;
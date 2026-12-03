import useMapContext from './useMapContext'
import { MAP_ACTIONS } from '../config/map.constants'
import { createPolygon } from '../api/polygon.api'
import { createObjects } from '../api/object.api'

const useMapActions = () =>{

    const {state, dispatch} = useMapContext();

    const executeAction =async (callBack) =>{
        if(state.isLoading) return;

        dispatch({
            type: MAP_ACTIONS.SET_LOADING,
            payload: true,
        })

        dispatch({
            type: MAP_ACTIONS.SET_ERROR,
            payload: null,
        })

        try {
        await callBack();
        } catch (error) {
            dispatch({
                type: MAP_ACTIONS.SET_ERROR,
                payload:
                error.response?.data?.message ||
                error.response?.data?.title ||
                'An unexpected error occurred.',
            });

            console.error(error);
            } finally {
            dispatch({
                type: MAP_ACTIONS.SET_LOADING,
                payload: false,
            });
        }
    }

        const savePolygon = async () => {
            if(!state.draftPolygon) return;

            await executeAction(async() =>{
                const polygons = await createPolygon(state.draftPolygon)

                dispatch({
                    type: MAP_ACTIONS.SAVE_DRAFT_POLYGON,
                    payload: polygons
                })
            })
        }

        const saveObjects = async() =>{
            if(state.draftObjects.length === 0 ) return;

            await executeAction(async () =>{
                const objects = await createObjects(state.draftObjects);

                dispatch({
                    type: MAP_ACTIONS.SAVE_DRAFT_OBJECTS,
                    payload: objects
                })
            })
        }

        return {savePolygon, saveObjects,}
  }
    
export default useMapActions
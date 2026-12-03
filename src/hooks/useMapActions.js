import useMapContext from './useMapContext'
import { MAP_ACTIONS } from '../config/map.constants'
import { createPolygon, deletePolygon, deleteAllPolygons } from '../api/polygon.api'
import { createObjects, deleteObject } from '../api/object.api'

const useMapActions = () =>{

    const {state, dispatch} = useMapContext();

    const executeAction =async (callBack, successMessage) =>{
        if(state.isLoading) return;

        dispatch({
            type: MAP_ACTIONS.SET_LOADING,
            payload: true,
        })

        dispatch({
            type: MAP_ACTIONS.SET_ERROR,
            payload: null,
        })

        dispatch({
            type: MAP_ACTIONS.SET_NOTIFICATION,
        })

        try {
            await callBack();

            dispatch({
            type: MAP_ACTIONS.SET_NOTIFICATION,
            payload: {
                type: 'success',
                message: successMessage,
            },
            });
        } catch (error) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.title ||
                'Unable to complete the operation.';

                dispatch({
                type: MAP_ACTIONS.SET_ERROR,
                payload: message,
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
            }, 'Polygon saved successfully')
        }

        const saveObjects = async() =>{
            if(state.draftObjects.length === 0 ) return;

            await executeAction(async () =>{
                const objects = await createObjects(state.draftObjects);

                dispatch({
                    type: MAP_ACTIONS.SAVE_DRAFT_OBJECTS,
                    payload: objects
                })
            },'Objects saved successfully')
        }

        const removePolygon =async () =>{
            const selected = state.selectedItem;

            if(!selected || selected.type !== 'polygon') return;

            await executeAction(async () =>{
                await deletePolygon(selected.id);

                dispatch({
                    type: MAP_ACTIONS.DELETE_POLYGON,
                    payload: selected.id,
                })
            },'Polygon deleted successfully')
        }

        const removeAllPolygons = async () =>{
            await executeAction(async () =>{
                await deleteAllPolygons()
            
            dispatch({
                type: MAP_ACTIONS.DELETE_ALL_POLYGONS
                })
            },'All polygons deleted successfully')
        }

        const removeObjects = async () =>{
            const selected = state.selectedItem;

            if(!selected || selected.type !== 'object') return;

            await executeAction(async ()=>{
                await deleteObject(selected.id)

                dispatch({
                    type: MAP_ACTIONS.DELETE_OBJECT,
                    payload: selected.id,
                })
            },'Object deleted successfully')
        }

        return {savePolygon, saveObjects, removePolygon, removeAllPolygons, removeObjects}


   }
    
export default useMapActions
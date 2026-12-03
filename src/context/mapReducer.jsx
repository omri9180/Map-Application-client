import {
  MAP_MODES,
  MAP_ACTIONS,
  OBJECT_TYPES,
} from '../config/map.constants';

export const initialMapState = {
  isLoading: false,
  error: null,

  mode: MAP_MODES.IDLE,
  objectType: OBJECT_TYPES.MARKER,

  polygons: [],
  objects: [],

  draftPolygon: null,
  draftObjects: [],

  selectedItem: null,
};

export function mapReducer(state, action) {
  switch (action.type) {
    case MAP_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      };
    case MAP_ACTIONS.SET_ERROR:
      return{
        ...state,
        error: action.payload
      }  
    case MAP_ACTIONS.SET_MODE:
      return {
        ...state,
        mode: action.payload,
      };

    case MAP_ACTIONS.SET_OBJECT_TYPE:
      return {
        ...state,
        objectType: action.payload,
      };

    case MAP_ACTIONS.SET_DRAFT_POLYGON:
      return {
        ...state,
        draftPolygon: action.payload,
        mode: MAP_MODES.IDLE,
      };

    case MAP_ACTIONS.CLEAR_DRAFT_POLYGON:
      return {
        ...state,
        draftPolygon: null,
      };

    case MAP_ACTIONS.ADD_DRAFT_OBJECT:
      return {
        ...state,
        draftObjects: [
          ...state.draftObjects,
          action.payload,
        ],
      };

    case MAP_ACTIONS.CLEAR_DRAFT_OBJECTS:
      return {
        ...state,
        draftObjects: [],
      };
    
    case MAP_ACTIONS.SAVE_DRAFT_OBJECTS:
      return {
        ...state,
        objects: action.payload,
        draftObjects: [],
        mode: MAP_MODES.IDLE,
      };

    case MAP_ACTIONS.DELETE_OBJECT:
      return {
        ...state,
        objects: state.objects.filter((obj) => obj.id !== action.payload),
        selectedItem: null,
      };

    case MAP_ACTIONS.SET_POLYGONS:
      return {
        ...state,
        polygons: action.payload,
      };

    case MAP_ACTIONS.SET_OBJECTS:
      return {
        ...state,
        objects: action.payload,
      };

    case MAP_ACTIONS.SET_SELECTED_ITEM:
      return {
        ...state,
        selectedItem: action.payload,
      };

    case MAP_ACTIONS.SAVE_DRAFT_POLYGON:
      return {
        ...state,
        polygons: action.payload,
        draftPolygon: null,
        mode: MAP_MODES.IDLE,
      };

    case MAP_ACTIONS.DELETE_POLYGON:
      return {
        ...state,
        polygons: state.polygons.filter(
          (polygon) => polygon.id !== action.payload
        ),
        selectedItem: null,
      };

    case MAP_ACTIONS.DELETE_ALL_POLYGONS:
      return {
        ...state,
        polygons: [],
        selectedItem: state.selectedItem?.type === 'polygon' ? null : state.selectedItem,
      };

    case MAP_ACTIONS.CANCEL_DRAWING:
      return {
        ...state,
        mode: MAP_MODES.IDLE,
        draftPolygon: null,
      };

    case MAP_ACTIONS.SET_NOTIFICATION:
      return{
        ...state,
        notification: action.payload,
      }
    case MAP_ACTIONS.CLEAR_NOTIFICATION:
      return{
        ...state,
        notification: null,
      }   

    default:
      return state;
  }
}
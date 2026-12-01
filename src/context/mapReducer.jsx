import {
  MAP_MODES,
  MAP_ACTIONS,
  OBJECT_TYPES,
} from '../config/map.constants';

export const initialMapState = {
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

    default:
      return state;
  }
}
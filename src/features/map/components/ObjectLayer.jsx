import { Marker, Tooltip } from 'react-leaflet';

import useMapContext from '../../../hooks/useMapContext';

import {OBJECT_TYPES, MAP_ACTIONS, MAP_MODES,} from '../../../config/map.constants';

import {defaultMarkerIcon, jeepIcon, peopleIcon, campIcon} from '../../objects/utils/objectIcons';

const ObjectLayer = () => {
  const { state, dispatch } = useMapContext();

  const {
    objects,
    draftObjects,
    selectedItem,
    mode,
  } = state;

  const handleSelect = (object) => {
    if (mode !== MAP_MODES.IDLE) return;

    dispatch({
      type: MAP_ACTIONS.SET_SELECTED_ITEM,
      payload: {
        id: object.id,
        type: 'object',
      },
    });
  }
    const getIcon = (object) => {
      switch (object.type) {
        case OBJECT_TYPES.JEEP:
          return jeepIcon;

        case OBJECT_TYPES.PEOPLE:
          return peopleIcon;

        case OBJECT_TYPES.CAMP:
          return campIcon;

        default:
          return defaultMarkerIcon;
      }
    };

  const renderObject = (object, isDraft) => {
    const [lon, lat] = object.geometry.coordinates;

    const isSelected =
      !isDraft &&
      selectedItem?.id === object.id &&
      selectedItem?.type === 'object';

    return (
      <Marker
        key={object.id}
        position={[lat, lon]}
        icon={getIcon(object)}
        opacity={isDraft ? 0.6 : isSelected ? 0.75 : 1}
        zIndexOffset={isSelected ? 1000 : 0}
        eventHandlers={{
          click: () => {
            if (!isDraft) {
              handleSelect(object);
            }
          },
        }}
      >
        <Tooltip>
          {object.name}
          {isDraft ? ' (Draft)' : ''}
        </Tooltip>
      </Marker>
    );
  }

  return (
    <>
      {objects.map((object) =>
        renderObject(object, false)
      )}

      {draftObjects.map((object) =>
        renderObject(object, true)
      )}
    </>
  );
}

export default ObjectLayer
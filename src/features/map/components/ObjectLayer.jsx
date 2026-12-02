import { Marker, Tooltip } from 'react-leaflet';

import useMapContext from '../../../hooks/useMapContext';

import {OBJECT_TYPES, MAP_ACTIONS, MAP_MODES,} from '../../../config/map.constants';

import {defaultMarkerIcon, jeepIcon, selectedMarkerIcon, selectedJeepIcon,} from '../../objects/utils/objectIcons';

export default function ObjectLayer() {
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

  const getIcon = (object, isSelected) => {
    if (object.type === OBJECT_TYPES.JEEP) {
      return isSelected
        ? selectedJeepIcon
        : jeepIcon;
    }

    return isSelected
      ? selectedMarkerIcon
      : defaultMarkerIcon;
  }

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
        icon={getIcon(object, isSelected)}
        opacity={isDraft ? 0.6 : 1}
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
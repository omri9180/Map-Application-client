import { Marker, Tooltip } from 'react-leaflet';

import useMapContext from '../../../hooks/useMapContext';

import {
  OBJECT_TYPES,
} from '../../../config/map.constants';

import {
  defaultMarkerIcon,
  jeepIcon,
} from '../../objects/utils/objectIcons';

const ObjectLayer = () => {
  const { state } = useMapContext();

  const { objects, draftObjects } = state;

  const renderObject = (object, isDraft) => {
    const [lon, lat] = object.geometry.coordinates;

    const icon =
      object.type === OBJECT_TYPES.JEEP
        ? jeepIcon
        : defaultMarkerIcon;

    return (
      <Marker
        key={object.id}
        position={[lat, lon]}
        icon={icon}
        opacity={isDraft ? 0.6 : 1}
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

export default ObjectLayer;
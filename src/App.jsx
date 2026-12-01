import MainLayout from './components/layout/MainLayout';

import MapView from './features/map/components/MapView';
import Polygonpanel from './features/polygons/components/PolygonPanel';
import ObjectPanel from './features/objects/components/ObjectsPanel'
import MapData from './features/map-data/MapDataTable'

export default function App() {
  return (
    <MainLayout map={<MapView />}>
      <Polygonpanel />
      <ObjectPanel />
      <MapData />
    </MainLayout>
  );
}
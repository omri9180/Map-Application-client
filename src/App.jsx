import MainLayout from './components/layout/MainLayout';
import MapProvider from './context/MapProvider';

import MapView from './features/map/components/MapView';
import Polygonpanel from './features/polygons/components/PolygonPanel';
import ObjectPanel from './features/objects/components/ObjectsPanel'
import MapData from './features/map-data/MapDataTable'

export default function App() {
  return (
    <MapProvider>
      <MainLayout map={<MapView />}>
        <Polygonpanel />
        <ObjectPanel />
        <MapData />
      </MainLayout>
    </MapProvider>
  );  
}
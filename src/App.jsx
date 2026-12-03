import MapProvider from './context/MapProvider';

import MainLayout from './components/layout/MainLayout';

import MapView from './features/map/components/MapView';
import MapStatus from './features/map/components/MapStatus';

import PolygonPanel from './features/polygons/components/PolygonPanel';
import ObjectsPanel from './features/objects/components/ObjectsPanel';
import MapDataTable from './features/map-data/MapDataTable';

import Notification from './components/common/Notification';
import LoadingIndicator from './components/common/LoadingIndicator';

export default function App() {
  return (
    <MapProvider>
      <MainLayout
        map={
          <>
            <MapView />
            <MapStatus />
          </>
        }
      >
        <PolygonPanel />
        <ObjectsPanel />
        <MapDataTable />
      </MainLayout>

      <Notification />
      <LoadingIndicator />
    </MapProvider>
  );
}
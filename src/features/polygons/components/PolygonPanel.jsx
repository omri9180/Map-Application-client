import { Plus, Save, Trash2 } from 'lucide-react';

import Panel from '../../../components/common/Panel';
import ActionButton from '../../../components/common/ActionButton';
import useMapContext from '../../../hooks/useMapContext';

import {
  MAP_MODES,
  MAP_ACTIONS,
} from '../../../config/map.constants';

import styles from '../../../components/common/Panel.module.css';

export default function PolygonPanel() {
  const { state, dispatch } = useMapContext();

  const isDrawing = state.mode === MAP_MODES.DRAW_POLYGON;

  const handleAdd = () => {
    dispatch({
      type: MAP_ACTIONS.SET_MODE,
      payload: MAP_MODES.DRAW_POLYGON,
    });
  }

  return (
    <Panel title="Polygon">
      <div className={styles.actions}>
        <ActionButton icon={Plus} onClick={handleAdd} disabled={ state.mode !== MAP_MODES.IDLE || !!state.draftPolygon}>Add</ActionButton>
        <ActionButton icon={Save} variant="success" disabled={!state.draftPolygon}>Save</ActionButton>
        <ActionButton icon={Trash2} variant="danger" disabled> Delete</ActionButton>
      </div>

      {isDrawing && (
        <p>Click on the map to draw a polygon.</p>
      )}
    </Panel>
  );
}
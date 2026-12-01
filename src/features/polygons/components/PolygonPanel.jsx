import { Plus, Save, Trash2, X } from 'lucide-react';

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
  const isIdle = state.mode === MAP_MODES.IDLE;
  const hasDraft = !!state.draftPolygon;
  const hasPolygons = state.polygons.length > 0;

  const hasSelectedPolygon =
    state.selectedItem?.type === 'polygon';

  function handleAdd() {
    dispatch({
      type: MAP_ACTIONS.SET_MODE,
      payload: MAP_MODES.DRAW_POLYGON,
    });
  }

  function handleSave() {
    dispatch({
      type: MAP_ACTIONS.SAVE_DRAFT_POLYGON,
    });
  }

  function handleDelete() {
    if (!hasSelectedPolygon) return;

    dispatch({
      type: MAP_ACTIONS.DELETE_POLYGON,
      payload: state.selectedItem.id,
    });
  }

  function handleDeleteAll() {
    if (!window.confirm('Delete all polygons?')) return;

    dispatch({
      type: MAP_ACTIONS.DELETE_ALL_POLYGONS,
    });
  }

  function handleCancel() {
    dispatch({
      type: MAP_ACTIONS.CANCEL_DRAWING,
    });
  }

  return (
    <Panel title="Polygon">
      <div className={styles.actions}>
        <ActionButton
          icon={Plus}
          onClick={handleAdd}
          disabled={!isIdle || hasDraft}
        >
          Add
        </ActionButton>

        <ActionButton
          icon={Save}
          variant="success"
          onClick={handleSave}
          disabled={!hasDraft || !isIdle}
        >
          Save
        </ActionButton>

        <ActionButton
          icon={Trash2}
          variant="danger"
          onClick={handleDelete}
          disabled={!hasSelectedPolygon || !isIdle}
        >
          Delete
        </ActionButton>
      </div>

      <div className={styles.secondaryActions}>
        <ActionButton
          icon={Trash2}
          variant="danger"
          onClick={handleDeleteAll}
          disabled={!hasPolygons || !isIdle}
        >
          Delete All
        </ActionButton>

        <ActionButton
          icon={X}
          variant="secondary"
          onClick={handleCancel}
          disabled={!isDrawing && !hasDraft}
        >
          Cancel
        </ActionButton>
      </div>

      {isDrawing && (
        <p>Click on the map to draw a polygon.</p>
      )}

      {hasDraft && (
        <p>Polygon is ready to save.</p>
      )}
    </Panel>
  );
}
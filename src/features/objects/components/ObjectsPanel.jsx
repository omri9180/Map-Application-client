import { Plus, Save, Trash2, X } from 'lucide-react';

import Panel from '../../../components/common/Panel';
import ActionButton from '../../../components/common/ActionButton';

import useMapContext from '../../../hooks/useMapContext';
import useMapActions from '../../../hooks/useMapActions';

import {
  MAP_MODES,
  MAP_ACTIONS,
  OBJECT_TYPES,
} from '../../../config/map.constants';

import styles from './ObjectsPanel.module.css';
import panelStyles from '../../../components/common/Panel.module.css';

export default function ObjectsPanel() {
  const { state, dispatch } = useMapContext();

  const { saveObjects} = useMapActions();

  const isAdding = state.mode === MAP_MODES.ADD_OBJECT;

  const isIdle = state.mode === MAP_MODES.IDLE;

  const hasDrafts = state.draftObjects.length > 0;

  const hasSelectedObject = state.selectedItem?.type === 'object';

  const handleSave = () => {
    dispatch({
      type: MAP_ACTIONS.SAVE_DRAFT_OBJECTS,
    });
  }

  const handleDelete = () => {
    if (!hasSelectedObject) return;

    dispatch({
      type: MAP_ACTIONS.DELETE_OBJECT,
      payload: state.selectedItem.id,
    });
  }

  const handleTypeChange = (event) => {
    dispatch({
      type: MAP_ACTIONS.SET_OBJECT_TYPE,
      payload: event.target.value,
    });
  }

  const handleAdd = () => {
    dispatch({
      type: MAP_ACTIONS.SET_MODE,
      payload: MAP_MODES.ADD_OBJECT,
    });
  }

  const handleFinish = () => {
    dispatch({
      type: MAP_ACTIONS.SET_MODE,
      payload: MAP_MODES.IDLE,
    });
  }

  const handleCancel = () => {
    dispatch({
      type: MAP_ACTIONS.CLEAR_DRAFT_OBJECTS,
    });

    dispatch({
      type: MAP_ACTIONS.SET_MODE,
      payload: MAP_MODES.IDLE,
    });
  }

  return (
    <Panel title="Objects">
      <select className={styles.select} value={state.objectType} onChange={handleTypeChange} disabled={!isIdle && !isAdding}>
        <option value={OBJECT_TYPES.MARKER}>Marker</option>
        <option value={OBJECT_TYPES.JEEP}>Jeep</option>
      </select>

      <div className={styles.actions}>
        <ActionButton icon={Plus} onClick={handleAdd} disabled={!isIdle}>Add</ActionButton>

        <ActionButton icon={Save} variant="success" onClick={saveObjects} disabled={!hasDrafts}>Save</ActionButton>

        <ActionButton icon={Trash2} variant="danger" onClick={handleDelete} disabled={!hasSelectedObject}>Delete</ActionButton>
      </div>

      <div className={styles.secondaryActions}>
        <ActionButton variant="secondary" onClick={handleFinish} disabled={!isAdding}>Finish</ActionButton>

        <ActionButton icon={X} variant="secondary" onClick={handleCancel} disabled={!isAdding && !(isIdle && hasDrafts)}>Cancel</ActionButton>
      </div>

      {isAdding && (<p>Click on the map to place objects.</p>)}

      {hasDrafts && (<p>Pending objects: {state.draftObjects.length}</p>)}

      {state.error && (<p style={{ color: 'red' }}>{state.error}</p>)}
    </Panel>
  );
}
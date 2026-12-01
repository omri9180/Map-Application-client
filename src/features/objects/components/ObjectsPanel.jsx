import { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';

import Panel from '../../../components/common/Panel';
import ActionButton from '../../../components/common/ActionButton';

import styles from './ObjectsPanel.module.css';

const ObjectPanel = () => {
    const [objectType, setObjectType] = useState('marker');

    return (
        <Panel title="Objects">
            <div className={styles.container}>
                <div className={styles.field}>
                    <label htmlFor="objectType">Object Type:</label>
                    <select id="objectType" value={objectType} onChange={(e) => setObjectType(e.target.value)}>
                        <option value="marker">Marker</option>
                        <option value="line">Line</option>
                        <option value="polygon">Polygon</option>
                        <option value="circle">Circle</option>
                        <option value="jeep">Jeep</option>
                    </select>
                </div>
                <div className={styles.actions}>
                    <ActionButton icon={Plus} label="Add" onClick={() => console.log(`Add ${objectType}`)} />
                    <ActionButton icon={Save} variant='success' label="Save" onClick={() => console.log(`Save ${objectType}`)} />
                    <ActionButton icon={Trash2} variant='destructive' label="Delete" onClick={() => console.log(`Delete ${objectType}`)} />
                </div>
            </div>
        </Panel>
    )
}
export default ObjectPanel
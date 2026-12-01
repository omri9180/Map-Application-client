import { Plus, Save, Trash2 } from 'lucide-react';

import Panel from '../../../components/common/Panel';
import ActionButton from '../../../components/common/ActionButton';
import styles from '../../../components/common/Panel.module.css';

const Polygonpanel = () => {

    return (
        <Panel title="Polygon">
            <div className={styles.actions}>
                <ActionButton icon={Plus} label="Add" onClick={() => console.log('Add polygon')} />
                <ActionButton icon={Save} variant='success' label="Save" onClick={() => console.log('Save polygon')} />
                <ActionButton icon={Trash2} variant='destructive' label="Delete" onClick={() => console.log('Delete polygon')} />
            </div>
        </Panel>
    )
}
export default Polygonpanel
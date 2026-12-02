
import {useMemo} from 'react';

import Panel from '../../components/common/Panel';
import useMapContext from '../../hooks/useMapContext';
import styles from './MapDataTable.module.css';

import {MAP_ACTIONS, MAP_MODES} from '../../config/map.constants';
import {polygonsToTabledRows, objectsToTabledRows} from './utils/mapData.utils';



const MapDataTable = () => {

    const {state, dispatch} = useMapContext();
    const {polygons, objects,selectedItem, mode} = state;

    const rows = useMemo(() => {
        return [...polygonsToTabledRows(polygons), ...objectsToTabledRows(objects)];
    }, [polygons, objects]);

    const handleSelectRow = (row) => {
        if (mode !== MAP_MODES.IDLE) return;

        dispatch({
            type: MAP_ACTIONS.SET_SELECTED_ITEM,
            payload: {
                id: row.entityId,
                type: row.type,
            },
        });
    }

    return (
        <Panel title="Map Data">
            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Object</th>
                            <th>Lat</th>
                            <th>Lng</th>
                        </tr>
                    </thead>
                        <tbody>
                            { rows.length === 0 ? (
                                <tr>
                                    <td colSpan="3">No data available</td>
                                </tr>
                            ) : (
                                rows.map((row) => {
                                    const isSelected = selectedItem?.id === row.entityId && selectedItem?.type === row.type;

                                    return (
                                        <tr
                                            key={row.id}
                                            className={`${styles.dataRow} ${
                                            isSelected ? styles.selected : ''
                                            }`}
                                            onClick={() => handleSelectRow(row)}
                                        >
                                            <td>{row.name}</td>
                                            <td>{row.lat.toFixed(6)}</td>
                                            <td>{row.lon.toFixed(6)}</td>
                                        </tr>
                                        );
                                    })
                                    )}
                        </tbody>
                </table>
            </div>               
        </Panel>
    )
}

export default MapDataTable
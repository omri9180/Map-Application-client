
import Panel from '../../components/common/Panel';
import styles from './MapDataTable.module.css';

const MapDataTable = ({data =[]}) => {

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
                            { data.length === 0 ? (
                                <tr>
                                    <td colSpan="3">No data available</td>
                                </tr>
                            ) : (
                                data.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.name}</td>
                                        <td>{item.lat.toFixed(6)}</td>
                                        <td>{item.lng.toFixed(6)}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                </table>
            </div>               
        </Panel>
    )
}

export default MapDataTable
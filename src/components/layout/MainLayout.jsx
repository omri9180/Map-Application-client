
import styles from './MainLayout.module.css';

const MainLayout = ({map, children}) => {
    return (
        <main className={styles.container}>
      <section className={styles.mapContainer}>
        {map}
      </section>

      <aside className={styles.sidebar}>
        {children}
      </aside>
    </main>
  );
}

export default MainLayout
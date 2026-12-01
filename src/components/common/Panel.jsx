import styles from './Panel.module.css'

const Panel = ({ title, children }) => {

    return (
        <section className={styles.panel}>
            <header className={styles.panel}>
                <h2>{title}</h2>
            </header>

            <div className={styles.content}>
                {children}
            </div>
        </section>
    );

}

export default Panel
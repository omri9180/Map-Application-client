import styles from './ActionButton.module.css'


const ActionButton = ({children, icon: Icon, variant = 'primary', onClick, disabled = false}) => {

    return (
        <button type="button" className={`${styles.button} ${styles[variant]}`} onClick={onClick} disabled={disabled}>
            {Icon && <Icon size={16} />}
            {children}
        </button>
    )
}

export default ActionButton
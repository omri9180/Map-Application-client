import { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

import useMapContext from '../../hooks/useMapContext';
import { MAP_ACTIONS } from '../../config/map.constants';

import styles from './Notification.module.css';
const Notification = () => {
  const { state, dispatch } = useMapContext();
  const { notification, error } = state;

  function dismiss() {
    dispatch({
      type: MAP_ACTIONS.CLEAR_NOTIFICATION,
    });

    dispatch({
      type: MAP_ACTIONS.SET_ERROR,
      payload: null,
    });
  }

  useEffect(() => {
    if (!notification || error) return;

    const timeout = setTimeout(() => {
      dispatch({
        type: MAP_ACTIONS.CLEAR_NOTIFICATION,
      });
    }, 4000);

    return () => clearTimeout(timeout);

  }, [notification, error, dispatch]);

  if (!notification && !error) return null;

  const isError = Boolean(error);
  const Icon = isError ? AlertCircle : CheckCircle;

  return (
    <div
      className={`${styles.notification} ${
        isError ? styles.error : styles.success
      }`}
      role={isError ? 'alert' : 'status'}
    >
      <Icon size={22} />

      <div className={styles.content}>
        <strong>
          {isError ? 'Error' : 'Success'}
        </strong>

        <span>
          {error || notification?.message}
        </span>
      </div>

      <button
        className={styles.closeButton}
        onClick={dismiss}
        aria-label="Dismiss notification"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default Notification
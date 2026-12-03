import { LoaderCircle } from 'lucide-react';

import useMapContext from '../../hooks/useMapContext';

import styles from './LoadingIndicator.module.css';

 const LoadingIndicator= () => {
  const { state } = useMapContext();

  if (!state.isLoading) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.container} role="status">
        <LoaderCircle
          size={32}
          className={styles.spinner}
        />

        <span>Processing...</span>
      </div>
    </div>
  );
}

export default LoadingIndicator
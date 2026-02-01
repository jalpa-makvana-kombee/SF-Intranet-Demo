import * as React from 'react';
import styles from '../SfDemo.module.scss';

const OrgChart: React.FC = () => {
  return (
    <div className={styles.pageContainer}>
      <h2>Org Chart</h2>
      <p>View the company hierarchy and reporting structure.</p>

      <div className={styles.placeholderCard}>
        Org chart visualization coming soon.
      </div>
    </div>
  );
};

export default OrgChart;

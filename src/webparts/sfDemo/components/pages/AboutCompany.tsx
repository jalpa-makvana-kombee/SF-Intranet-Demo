import * as React from 'react';
import styles from '../SfDemo.module.scss'

import { SPFI } from "@pnp/sp";

interface IAboutCompanyProps {
  sp: SPFI;
}


const AboutCompany: React.FC<IAboutCompanyProps> = (props) => {

  return (
    <div className={styles.aboutPage}>

      {/* PAGE TITLE */}
      <h1 className={styles.pageTitle}>About the Company</h1>

      {/* ABOUT OUR COMPANY */}
      <div className={styles.card}>
        <h2>About Our Company</h2>

        <p>
          Founded in 2010, we are a leading technology company dedicated to
          innovation and excellence. Our mission is to create solutions that
          empower businesses and individuals to achieve their full potential.
        </p>

        <p>
          With over 500 employees across 10 global offices, we serve clients in
          more than 50 countries. Our commitment to quality, integrity, and
          customer success has made us a trusted partner for organizations
          worldwide.
        </p>

        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <h3>200+</h3>
            <span>Employees</span>
          </div>
          <div className={styles.statCard}>
            <h3>10</h3>
            <span>Global Offices</span>
          </div>
          <div className={styles.statCard}>
            <h3>25+</h3>
            <span>Countries Served</span>
          </div>
        </div>
      </div>

      {/* VALUES + JOURNEY */}
      <div className={styles.twoColumn}>

        {/* OUR VALUES */}
        <div className={styles.card}>
          <h2>Our Values</h2>

          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <strong>Innovation</strong>
              <p>We embrace new ideas and continuously improve our solutions.</p>
            </div>

            <div className={styles.valueCard}>
              <strong>Integrity</strong>
              <p>We conduct business with honesty, transparency, and ethical standards.</p>
            </div>

            <div className={styles.valueCard}>
              <strong>Excellence</strong>
              <p>We strive for the highest quality in everything we do.</p>
            </div>

            <div className={styles.valueCard}>
              <strong>Collaboration</strong>
              <p>We work together to achieve shared goals and success.</p>
            </div>
          </div>
        </div>

        {/* OUR JOURNEY */}
        <div className={styles.card}>
          <h2>Our Journey</h2>

          <ul className={styles.timeline}>
            <li><span>2010</span> Company Founded</li>
            <li><span>2013</span> Expanded distribution across New Zealand</li>
            <li><span>2018</span> 100th Employee Hired</li>
            <li><span>2019</span> Expanded product portfolio to 500+ items</li>
            <li><span>2022</span> 200+ Employees Milestone</li>
            <li><span>2025</span> Recognized as a leading food services distributor</li>
          </ul>
        </div>

      </div>

      {/* LEADERSHIP TEAM */}
      <div className={styles.card}>
        <div className={styles.leadershipHeader}>
          <h2>Leadership Team</h2>
          <span className={styles.viewAll}>View All</span>
        </div>

        <div className={styles.leadershipGrid}>
          <div className={styles.leaderCard}>
            <img src="https://i.pravatar.cc/150?img=32" />
            <h4>Sarah Johnson</h4>
            <span>Chief Executive Officer</span>
          </div>

          <div className={styles.leaderCard}>
            <img src="https://i.pravatar.cc/150?img=12" />
            <h4>Michael Chen</h4>
            <span>Chief Technology Officer</span>
          </div>

          <div className={styles.leaderCard}>
            <img src="https://i.pravatar.cc/150?img=45" />
            <h4>Emily Rodriguez</h4>
            <span>Chief Operations Officer</span>
          </div>

          <div className={styles.leaderCard}>
            <img src="https://i.pravatar.cc/150?img=56" />
            <h4>David Park</h4>
            <span>Chief Financial Officer</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutCompany;

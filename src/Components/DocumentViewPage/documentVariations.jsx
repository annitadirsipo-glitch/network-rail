import React from "react";
import styles from "./documentVariations.module.css";

const DocumentVariations = () => {
    return (
        <>
            <div className={styles.variationsContainer}>
                <section>
                    <div className={styles.variationsSection}>
                        <span className={styles.variationsTitle}>
                            <h5>Variations</h5>
                        </span>
                        <div className={styles.variationsList}>
                            <a href="variation1.html" target="_blank" rel="noopener noreferrer" className={styles.variationItem}>
                                <p className={styles.variationTitle}>Lorem ipsum dolor sit amet consectetur</p>
                                <p className={styles.variationCategory}>Building and Civils Engineering</p>
                            </a>

                            <a href="variation2.html" target="_blank" rel="noopener noreferrer" className={styles.variationItem}>
                                <p className={styles.variationTitle}>Lorem ipsum dolor sit amet consectetur</p>
                                <p className={styles.variationCategory}>Building and Civils Engineering</p>
                            </a>

                            <a href="variation3.html" target="_blank" rel="noopener noreferrer" className={styles.variationItem}>
                                <p className={styles.variationTitle}>Lorem ipsum dolor sit amet consectetur</p>
                                <p className={styles.variationCategory}>Building and Civils Engineering</p>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default DocumentVariations;

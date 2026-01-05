import styles from "./ProgressSpinner.module.css";
import progressRgGif from "../../assets/images/progress_rg.gif";

const ProgressSpinnerComponent = () => {
  return (
    <div className={styles.spinnerWrapper}>
      <img
        className={styles.spinner}
        src={progressRgGif}
        alt="Loading..."
      />
    </div>
  );
};

export default ProgressSpinnerComponent;

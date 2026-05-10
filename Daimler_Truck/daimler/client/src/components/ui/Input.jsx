import styles from "./input.module.css";

export const Input = ({ label, id, ...props }) => {
  return (
    <div>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input className={styles.input} {...props} />
    </div>
  );
};

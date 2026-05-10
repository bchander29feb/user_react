import styles from "./button.module.css";

export const Button = ({ children, variant, ...props }) => {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
};

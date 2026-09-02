import styles from "./button.module.css";
const Button = ({ children, variant, ...props }) => {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} {...props}>
      {children}
    </button>
  );
};

export default Button;

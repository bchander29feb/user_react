import styles from "./button.module.css";

interface PropsType {
  type: string;
  children: string;
  vairiant: string;
}

const Button = ({ type, children, variant }: PropsType) => {
  return (
    <button className={styles[`btn-${variant}`]} type={type}>
      {children}
    </button>
  );
};

export default Button;

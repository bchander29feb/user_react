import { useContext } from "react";
import { Header } from "../components/Header";
import { ThemeContext } from "../context/ThemeContext";

const MainLayout = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <Header />

      <section
        style={{
          background: theme === "light" ? "#fff" : "#000",
          color: theme === "light" ? "#000" : "#fff",
        }}
      >
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime vero
          recusandae eius ex aliquid rerum iusto. Provident fugit vel cupiditate
          explicabo. Quas, repellendus expedita. Eos expedita rem corporis
          numquam minima!
        </p>
      </section>
    </>
  );
};

export default MainLayout;

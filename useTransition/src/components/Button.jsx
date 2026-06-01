import React, { Children } from "react";

const Button = ({ children, onClick }) => {
  console.log("child re-rendering");

  return (
    <>
      <button onClick={onClick}> {children} </button>
    </>
  );
};

export default Button;

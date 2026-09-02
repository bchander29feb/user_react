import React from "react";

const Input = ({ ...props }) => {
  return (
    <input
      className="rounded-md border border-red-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      {...props}
    />
  );
};

export default Input;

import React from "react";
import CasCadingForm from "../components/CasCadingForm";

const CasCading = () => {
  const formData = [
    { id: 1, type: "text", name: "firstName", label: "First Name" },
    { id: 2, type: "email", name: "email", label: "Email" },
    { id: 3, type: "password", name: "password", label: "Password" },
    {
      id: 4,
      type: "select",
      name: "role",
      label: "Role",
      skills: ["ract", "node"],
    },
  ];

  return <CasCadingForm casCading={formData} />;
};

export default CasCading;

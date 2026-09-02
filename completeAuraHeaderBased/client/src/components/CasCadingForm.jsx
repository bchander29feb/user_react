import { useState } from "react";
import Button from "./ui/Button";
import Input from "./ui/Input";

const CasCadingForm = ({ casCading }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmitForm}
        className="w-full max-w-md space-y-5 rounded-xl bg-white p-6 shadow-lg"
      >
        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          Registration Form
        </h2>

        {casCading?.map((fields) => {
          switch (fields.type) {
            case "text":
            case "email":
            case "password":
              return (
                <div key={fields.id} className="flex flex-col gap-2">
                  <label
                    htmlFor={fields.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    {fields.label}
                  </label>

                  <Input
                    id={fields.name}
                    name={fields.name}
                    type={fields.type}
                    onChange={handleChange}
                    value={formData[fields.name] || ""}
                  />
                </div>
              );

            case "select":
              return (
                <div key={fields.id} className="flex flex-col gap-2">
                  <label
                    htmlFor={fields.name}
                    className="text-sm font-medium text-gray-700"
                  >
                    {fields.label}
                  </label>

                  <select
                    id={fields.name}
                    value={formData[fields.name] || ""}
                    name={fields.name}
                    onChange={handleChange}
                    className="rounded-md border border-gray-300 bg-white px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  >
                    <option value="">Select</option>

                    {fields.skills.map((skill, index) => {
                      return (
                        <option key={index} value={skill}>
                          {skill}
                        </option>
                      );
                    })}
                  </select>
                </div>
              );

            default:
              return null;
          }
        })}

        <Button type="submit" variant="secondary">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default CasCadingForm;

import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

interface FormDataType {
  firstName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
}

interface ErrorType {
  firstName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

const Register = () => {
  const { register, registerError } = useContext(AuthContext);

  const [error, setError] = useState<ErrorType>({});
  const [formData, setFormData] = useState<FormDataType>({
    firstName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const handleValidation = () => {
    let newErrro = {};
    let isValid = true;

    if (!formData.firstName) {
      newErrro.firstName = "Enter Your Name";
      isValid = false;
    }

    if (!formData.email) {
      newErrro.email = "Enter Your Email ";
      isValid = false;
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      newErrro.email = "Email is not correct";
      isValid = false;
    }

    if (!formData.password) {
      newErrro.password = "Enter The Password";
      isValid = false;
    } else if (formData.password.length < 3) {
      newErrro.password = "Password should be at least 3 characters";
      isValid = false;
    }

    if (!formData.confirmPassword) {
      newErrro.confirmPassword = "Confirm your password";
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrro.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    if (!formData.phone) {
      newErrro.phone = "Phone is Required";
      isValid = false;
    } else if (formData.phone.length !== 10) {
      newErrro.phone = "Phone number is not correct";
      isValid = false;
    }

    setError(newErrro);

    return isValid;
  };

  const handleChnage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (handleValidation()) {
      console.log(formData);
      await register(formData);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitForm}>
        {registerError && <p>{registerError}</p>}
        <div>
          <label htmlFor="firstName"> FirstName : </label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            value={formData.firstName}
            onChange={handleChnage}
          />
          {error?.firstName && <p> {error.firstName} </p>}
        </div>
        <div>
          <label htmlFor="email"> Email : </label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChnage}
          />
          {error?.email && <p> {error.email} </p>}
        </div>
        <div>
          <label htmlFor="password"> Password : </label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            onChange={handleChnage}
          />
          {error?.password && <p> {error.password} </p>}
        </div>
        <div>
          <label htmlFor="confirmPassword"> Confirm Password : </label>
          <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChnage}
          />
          {error?.confirmPassword && <p> {error.confirmPassword} </p>}
        </div>
        <div>
          <label htmlFor="phone"> Phone : </label>
          <input
            type="tel"
            name="phone"
            id="phone"
            value={formData.phone}
            onChange={handleChnage}
          />
          {error?.phone && <p> {error.phone} </p>}
        </div>
        <div>
          <Button type="submit" variant="primary">
            Register
          </Button>
        </div>
      </form>
    </>
  );
};

export default Register;

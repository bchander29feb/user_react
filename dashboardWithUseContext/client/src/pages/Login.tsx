import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Button from "../components/ui/Button";
import { useNavigate } from "react-router-dom";

interface FormDataType {
  email: string;
  password: string;
}

interface ErrorType {
  email: string;
  password: string;
}

const Login = () => {
  const { login, loginError } = useContext(AuthContext);
  const navigate = useNavigate();

  const [error, setError] = useState<ErrorType>({});
  const [formData, setFormData] = useState<FormDataType>({
    email: "",
    password: "",
  });

  const handleValidation = () => {
    let newErrro = {};
    let isValid = true;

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

    setError(newErrro);
    return isValid;
  };

  const handleChnage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (handleValidation()) {
      await login(formData);
      navigate("/dashboard");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmitForm}>
        {loginError && <p>{loginError}</p>}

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
          <Button type="submit" variant="primary">
            Login
          </Button>
        </div>
      </form>
    </>
  );
};

export default Login;

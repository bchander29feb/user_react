import { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import Modal from "../components/ui/Modal";
const Home = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    passwod: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}> Opne Modal </button>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <form
          onSubmit={handleSubmitForm}
          style={{ maxWidth: "300px", margin: "20px auto" }}
        >
          <Input
            name="fullName"
            value={formData.fullName || ""}
            type="text"
            onChange={handleChange}
            label="FullName"
            id="fullName"
          />
          <Input
            name="email"
            value={formData.email || ""}
            type="email"
            onChange={handleChange}
            label="Email"
            id="email"
          />
          <Input
            name="password"
            value={formData.password || ""}
            type="passwod"
            onChange={handleChange}
            label="password"
            id="password"
          />
          <Input
            name="phone"
            value={formData.phone || ""}
            type="text"
            onChange={handleChange}
            label="Phone"
            id="phone"
          />

          <Button type="submit" variant="primary">
            Submit
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default Home;

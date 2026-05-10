import { useState, useActionState } from "react";

const UserAction = () => {
  const handleSubmit = async (prevData, formData) => {
    const name = formData.get("firstName");
    const email = formData.get("email");
    const password = formData.get("password");

    console.log(name, email, password);

    // validation

    if (!name || !email || !password) {
      return {
        success: false,
        error: "Please fill all the fields",
      };
    }

    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts",

        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        },
      );
      const data = await res.json();

      return {
        success: true,
        data,
        message: "Form Submitted Successfully",
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  };

  const [state, formAction, isPending] = useActionState(handleSubmit, null);

  return (
    <>
      <form action={formAction}>
        <div>
          <label htmlFor="name">FirstName :</label>
          <input type="text" name="firstName" id="name" />
        </div>
        <div>
          <label htmlFor="email">Email :</label>
          <input type="email" name="email" id="email" />
        </div>
        <div>
          <label htmlFor="password">Password :</label>
          <input type="password" name="password" id="password" />
        </div>
        <button disabled={isPending} type="submit">
          {isPending ? "Submitting..." : "Submit"}
        </button>

        {state?.error && <p> {state.error} </p>}
        {state?.message && <p> {state.message} </p>}
      </form>
    </>
  );
};

export default UserAction;

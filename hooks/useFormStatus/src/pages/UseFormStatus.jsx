import { useFormStatus } from "react-dom";

// /Submit Button (ONLY useFormStatus)
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}

// Server Action (simple backend logic)
async function handleSubmit(formData) {
  const name = formData.get("name");
  const email = formData.get("email");

  if (!name || !email) {
    return {
      error: "All fields are required",
    };
  }

  await new Promise((res) => setTimeout(res, 2000));

  return {
    message: "Form submitted successfully",
  };
}

// Form Component
export default function UseFormStatus() {
  return (
    <form action={handleSubmit}>
      <h2>Contact Form</h2>

      <input name="name" placeholder="Name" />
      <input name="email" placeholder="Email" />

      <SubmitButton />
    </form>
  );
}

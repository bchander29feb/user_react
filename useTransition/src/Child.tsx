import { useState } from "react";

interface UserType {
  name: string;
  age: number;
  isEligible: true;
}

const Child = () => {
  const [user, setuser] = useState<UserType | null>();

  return (
    <>
      <p> He is Name is {user?.name} </p>
    </>
  );
};

export default Child;

import { useEffect, useState } from "react";
import { getProfile } from "../api/auth";

const Profile = () => {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    getProfile(token)
      .then((res) => setUserProfile(res.data.user))
      .catch((error) => console.log(error));
  }, []);

  return (
    <>
      <h1>Profile</h1>
      <p>Name: {userProfile?.name}</p>
      <p>Email: {userProfile?.email}</p>
    </>
  );
};

export default Profile;

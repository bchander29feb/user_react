import UsersTable from "../components/UsersTable";
import { userData } from "../data/user";
const Listing = () => {
  return (
    <>
      <h1> Listing.. </h1>
      <UsersTable userData={userData} />
    </>
  );
};

export default Listing;

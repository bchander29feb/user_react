import { useEffect, useState } from "react";
import { SearchInput } from "../components/SearchInput";
const UsersTable = ({ userData }) => {
  const [allusers, setAllUsers] = useState(userData);
  const getUserText = (userText) => {
    let updateData = userData.filter((data) => {
      return data.name.toLowerCase().includes(userText);
    });
    setAllUsers(updateData);
  };

  useEffect(() => {
    setAllUsers(userData);
  }, [userData]);

  return (
    <>
      <SearchInput getUserText={getUserText} />
      <table border="1">
        <thead>
          <tr>
            <th>Name:</th>
            <th>Email:</th>
            <th>Role:</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {allusers.map((allUsers) => {
            return (
              <tr key={allUsers.id}>
                <td> {allUsers.name} </td>
                <td> {allUsers.email} </td>
                <td> {allUsers.role} </td>
                <td> {allUsers ? "Eligigle" : "Not Eligible"} </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default UsersTable;

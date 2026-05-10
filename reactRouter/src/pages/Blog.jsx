import { List } from "react-window";
const usersData = [
  {
    id: 1,
    name: "Bhuvan",
    email: "bhuvan@gmail.com",
    role: "Admin",
    status: true,
  },
  {
    id: 2,
    name: "Riya",
    email: "riya@gmail.com",
    role: "Editor",
    status: false,
  },
  { id: 3, name: "Amit", email: "amit@gmail.com", role: "User", status: true },
  {
    id: 4,
    name: "Sonal",
    email: "sonal@gmail.com",
    role: "User",
    status: true,
  },
  {
    id: 5,
    name: "Rahul",
    email: "rahul@gmail.com",
    role: "Admin",
    status: false,
  },
  {
    id: 6,
    name: "Neha",
    email: "neha@gmail.com",
    role: "Editor",
    status: true,
  },
  {
    id: 7,
    name: "Karan",
    email: "karan@gmail.com",
    role: "User",
    status: false,
  },
  {
    id: 8,
    name: "Pooja",
    email: "pooja@gmail.com",
    role: "Admin",
    status: true,
  },
];

const Row = ({ index, style, users }) => {
  const user = users?.[index];

  if (!user) {
    return <div style={style} />;
  }

  return (
    <div
      style={{
        ...style,
        display: "flex",
        gap: "20px",
        borderBottom: "1px solid #ccc",
        padding: "10px",
        alignItems: "center",
      }}
    >
      <div style={{ flex: 1 }}>{user.name}</div>
      <div style={{ flex: 1 }}>{user.email}</div>
      <div style={{ width: 140 }}>{user.role}</div>
      <div style={{ width: 140 }}>
        {user.status ? "Eligible" : "Not Eligible"}
      </div>
    </div>
  );
};

const Blog = ({ users = usersData }) => {
  return (
    <List
      style={{ height: 400, width: "100%" }}
      rowCount={users.length}
      rowHeight={50}
      rowComponent={Row}
      rowProps={{ users }}
      overscanCount={5}
    />
  );
};

export default Blog;

import Link from "next/link";

async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users");
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Foydalanuvchilar ro'yxati</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "20px" }}>
        {users.map((user: any) => (
          <div key={user.id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px" }}>
            <Link href={`/users/${user.id}`} style={{ textDecoration: "none", color: "#0070f3" }}>
              <h2>{user.name}</h2>
            </Link>
            <p style={{ color: "#555", marginTop: "5px" }}>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

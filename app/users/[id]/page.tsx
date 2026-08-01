import Link from "next/link";

async function getUser(id: string) {
  const res = await fetch(`http://localhost:3000/api/users/${id}`);
  if (!res.ok) {
    return null;
  }
  return res.json();
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <h1>Foydalanuvchi topilmadi</h1>
        <Link href="/users" style={{ color: "#0070f3", textDecoration: "none" }}>&larr; Ro'yxatga qaytish</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <Link href="/users" style={{ textDecoration: "none", color: "#0070f3", marginBottom: "20px", display: "inline-block" }}>
        &larr; Barcha foydalanuvchilar
      </Link>

      <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px", maxWidth: "400px" }}>
        <h1 style={{ marginBottom: "10px" }}>{user.name}</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", color: "#444" }}>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Rol:</strong> {user.role}</p>
          <p><strong>ID:</strong> {user.id}</p>
        </div>
      </div>
    </div>
  );
}

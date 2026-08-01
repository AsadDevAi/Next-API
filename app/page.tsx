import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>Next.js 15: Dynamic Routes & API Routes</h1>
      <p style={{ marginTop: "20px", color: "#555" }}>
        Bu loyiha foydalanuvchilar ma'lumotlarini API orqali olish va ko'rsatishni namoyish etadi.
      </p>
      
      <div style={{ marginTop: "30px", display: "flex", gap: "20px", justifyContent: "center" }}>
        <Link 
          href="/users" 
          style={{ 
            padding: "10px 20px", 
            backgroundColor: "#0070f3", 
            color: "white", 
            textDecoration: "none", 
            borderRadius: "5px",
            fontWeight: "bold"
          }}
        >
          Foydalanuvchilarni ko'rish
        </Link>
        <Link 
          href="/api/users" 
          style={{ 
            padding: "10px 20px", 
            backgroundColor: "#333", 
            color: "white", 
            textDecoration: "none", 
            borderRadius: "5px",
            fontWeight: "bold"
          }}
        >
          API JSON ko'rish
        </Link>
      </div>
    </main>
  );
}

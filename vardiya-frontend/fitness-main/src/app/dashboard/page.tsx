"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isLoggedIn = localStorage.getItem("isLoggedIn");
      const name = localStorage.getItem("userName");
      
      if (!isLoggedIn) {
        router.push("/login");
      } else {
        setUserName(name || "Kullanıcı");
      }
    }
  }, [router]);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userName");
    }
    router.push("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <h1 data-cy="welcome-message">Hoş Geldin, {userName}!</h1>
      <button
        onClick={handleLogout}
        data-cy="logout-button"
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          backgroundColor: "#dc2626",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Çıkış Yap
      </button>
    </div>
  );
}
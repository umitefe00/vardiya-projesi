"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasyon kontrolleri
    if (!email) {
      setMessage("E-posta alanı boş bırakılamaz!");
      return;
    }
    
    if (!password) {
      setMessage("Şifre alanı boş bırakılamaz!");
      return;
    }
    
    if (email === "test@mail.com" && password === "123456") {
      setMessage("Hoş Geldin, Test Kullanıcısı!");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", "Test Kullanıcısı");
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } else {
      setMessage("E-posta veya şifre hatalı!");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
      }}
    >
      <h2>Kullanıcı Girişi</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "250px",
          gap: "10px",
        }}
      >
        <input
          type="email"
          placeholder="E-posta"
          data-cy="email-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Şifre"
          data-cy="password-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" data-cy="login-button">
          Giriş Yap
        </button>
      </form>
      {message && (
        <p
          data-cy="login-message"
          style={{
            marginTop: "20px",
            color: message.includes("Hoş") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
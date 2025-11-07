"use client";

import React from "react";

export default function HomePage() {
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
      <h1 data-cy="welcome-message">Hoş Geldin, Test Kullanıcısı!</h1>
      <p style={{ marginTop: "10px", color: "#555" }}>
        Ana sayfaya başarıyla yönlendirildin 🎉
      </p>
    </div>
  );
}

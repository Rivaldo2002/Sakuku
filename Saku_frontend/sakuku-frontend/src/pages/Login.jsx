import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const Login = () => {
  // State form
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // State untuk menentukan apakah user sedang di mode Register atau Login
  const [isRegistering, setIsRegistering] = useState(false);

  // State UI
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      let response;

      // Jika mode Register, tembak API /register
      if (isRegistering) {
        response = await api.post("/register", {
          username: username,
          email: email,
          password: password,
        });
      }
      // Jika mode Login, tembak API /login
      else {
        response = await api.post("/login", {
          email: email,
          password: password,
        });
      }

      // Keduanya (login/register) di backend Anda mengembalikan access_token
      const token = response.data.data.access_token;
      localStorage.setItem("token", token);

      // Langsung arahkan ke Dashboard
      navigate("/dashboard");
    } catch (error) {
      if (error.response && error.response.data) {
        // Mengambil pesan error dari Laravel (bisa message umum atau validasi)
        const errorMessage = error.response.data.message || "Terjadi kesalahan";
        setErrorMsg(errorMessage);
      } else {
        setErrorMsg("Terjadi kesalahan pada server. Pastikan backend menyala.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // --- STYLING NEO-BRUTALISM ---
  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    padding: "20px",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    border: "4px solid #000000",
    padding: "40px",
    boxShadow: "12px 12px 0px #000000",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    border: "3px solid #000000",
    fontSize: "16px",
    boxSizing: "border-box",
    marginBottom: "20px",
    outline: "none",
    backgroundColor: "#f9f9f9",
    fontWeight: "500",
  };

  const btnStyle = {
    width: "100%",
    padding: "16px",
    backgroundColor: isLoading ? "#cccccc" : "#000000",
    color: isLoading ? "#666666" : "#ffffff",
    border: "3px solid #000000",
    fontSize: "16px",
    fontWeight: "900",
    cursor: isLoading ? "not-allowed" : "pointer",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginTop: "10px",
  };

  const toggleBtnStyle = {
    background: "none",
    border: "none",
    color: "#0000ee",
    textDecoration: "underline",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
    padding: 0,
    marginTop: "20px",
    display: "block",
    textAlign: "center",
    width: "100%",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Judul berubah tergantung mode */}
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "900",
            marginTop: "0",
            marginBottom: "30px",
            borderBottom: "4px solid #000",
            paddingBottom: "10px",
            letterSpacing: "-1px",
          }}
        >
          {isRegistering ? "Buat Akun." : "Login Sakuku."}
        </h1>

        {errorMsg && (
          <div
            style={{
              backgroundColor: "#000",
              color: "#fff",
              padding: "12px",
              marginBottom: "20px",
              fontWeight: "bold",
              border: "2px solid #000",
            }}
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Input Username HANYA muncul kalau mode Register */}
          {isRegistering && (
            <>
              <label
                style={{
                  fontWeight: "900",
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="username"
                style={inputStyle}
              />
            </>
          )}

          <label
            style={{ fontWeight: "900", display: "block", marginBottom: "8px" }}
          >
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="nama@email.com"
            style={inputStyle}
          />

          <label
            style={{ fontWeight: "900", display: "block", marginBottom: "8px" }}
          >
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            style={inputStyle}
            minLength={8}
          />

          <button type="submit" disabled={isLoading} style={btnStyle}>
            {isLoading
              ? "MEMPROSES..."
              : isRegistering
                ? "DAFTAR SEKARANG"
                : "MASUK"}
          </button>
        </form>

        {/* Tombol untuk menukar form Login / Register */}
        <button
          type="button"
          style={toggleBtnStyle}
          onClick={() => {
            setIsRegistering(!isRegistering); // Ubah mode
            setErrorMsg(""); // Bersihkan error jika ada
          }}
        >
          {isRegistering
            ? "Sudah punya akun? Masuk di sini"
            : "Belum punya akun? Daftar di sini"}
        </button>
      </div>
    </div>
  );
};

export default Login;

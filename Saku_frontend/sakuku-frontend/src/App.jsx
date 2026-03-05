import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import halaman yang sudah kita buat tadi
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    // BrowserRouter adalah "bungkus" wajib agar routing React berfungsi
    <BrowserRouter>
      {/* Routes adalah tempat kita mendaftar semua jalur URL */}
      <Routes>
        {/* Route mengatur: path (URL) apa, akan memanggil element (halaman) apa */}
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

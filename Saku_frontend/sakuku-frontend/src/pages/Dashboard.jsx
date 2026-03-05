import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api"; // Pastikan path ini benar (jika diluar folder pages, pakai "../api")

const Dashboard = () => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);

  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [isTransferLoading, setIsTransferLoading] = useState(false);
  const [transferMessage, setTransferMessage] = useState({
    type: "",
    text: "",
  });

  const [topupAmount, setTopupAmount] = useState("");
  const [isTopupLoading, setIsTopupLoading] = useState(false);
  const [topupMessage, setTopupMessage] = useState({ type: "", text: "" });

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const walletRes = await api.get("/wallet");
      const transRes = await api.get("/transactions");
      setBalance(walletRes.data.data.balance);
      setTransactions(transRes.data.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTopup = async (e) => {
    e.preventDefault();
    setIsTopupLoading(true);
    setTopupMessage({ type: "", text: "" });
    try {
      await api.post("/topup", { amount: topupAmount });
      setTopupMessage({ type: "success", text: "Top-up Berhasil!" });
      setTopupAmount("");
      fetchData();
    } catch (error) {
      setTopupMessage({
        type: "error",
        text: error.response?.data?.message || "Gagal",
      });
    } finally {
      setIsTopupLoading(false);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    setIsTransferLoading(true);
    setTransferMessage({ type: "", text: "" });
    try {
      await api.post("/transfer", { email: email, amount: amount });
      setTransferMessage({ type: "success", text: "Transfer Berhasil!" });
      setEmail("");
      setAmount("");
      fetchData();
    } catch (error) {
      setTransferMessage({
        type: "error",
        text: error.response?.data?.message || "Gagal",
      });
    } finally {
      setIsTransferLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // --- STYLING BERGAYA NEO-BRUTALISM ---
  const pageStyle = {
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    backgroundColor: "#ffffff",
    color: "#000000",
    minHeight: "100vh",
    padding: "40px 20px",
  };
  const containerStyle = { maxWidth: "1000px", margin: "auto" };
  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "4px solid #000",
    paddingBottom: "20px",
    marginBottom: "40px",
  };
  const btnLogoutStyle = {
    backgroundColor: "#000",
    color: "#fff",
    border: "2px solid #000",
    padding: "10px 20px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const balanceCardStyle = {
    border: "4px solid #000",
    padding: "30px",
    boxShadow: "8px 8px 0px #000",
    marginBottom: "40px",
    backgroundColor: "#fff",
  };

  const formSectionStyle = {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    marginBottom: "50px",
  };
  const formCardStyle = {
    flex: "1 1 300px",
    border: "3px solid #000",
    padding: "25px",
    backgroundColor: "#f9f9f9",
  };
  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "2px solid #000",
    boxSizing: "border-box",
    marginBottom: "15px",
    outline: "none",
  };
  const btnActionStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    border: "3px solid #000",
  };
  const thStyle = {
    border: "2px solid #000",
    padding: "15px",
    backgroundColor: "#000",
    color: "#fff",
    textAlign: "left",
  };
  const tdStyle = { border: "2px solid #000", padding: "15px" };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        {/* HEADER */}
        <div style={headerStyle}>
          <h1 style={{ margin: 0, fontWeight: "900", fontSize: "28px" }}>
            Sakuku<span style={{ color: "#888" }}>.App</span>
          </h1>
          <button onClick={handleLogout} style={btnLogoutStyle}>
            LOGOUT
          </button>
        </div>

        {/* SALDO */}
        <div style={balanceCardStyle}>
          <p
            style={{
              margin: "0 0 10px 0",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            Total Saldo Anda
          </p>
          <h1
            style={{
              margin: 0,
              fontSize: "56px",
              fontWeight: "900",
              letterSpacing: "-2px",
            }}
          >
            Rp {balance.toLocaleString("id-ID")}
          </h1>
        </div>

        {/* FORM KIRI KANAN */}
        <div style={formSectionStyle}>
          {/* TOPUP */}
          <div style={formCardStyle}>
            <h3
              style={{
                marginTop: 0,
                borderBottom: "2px solid #000",
                paddingBottom: "10px",
              }}
            >
              Top-up Saldo
            </h3>
            {topupMessage.text && (
              <p
                style={{
                  backgroundColor: "#000",
                  color: "#fff",
                  padding: "8px",
                  fontWeight: "bold",
                }}
              >
                {topupMessage.text}
              </p>
            )}
            <form onSubmit={handleTopup}>
              <label
                style={{
                  fontWeight: "bold",
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                Nominal (Rp)
              </label>
              <input
                type="number"
                value={topupAmount}
                onChange={(e) => setTopupAmount(e.target.value)}
                required
                min="1"
                placeholder="50000"
                style={inputStyle}
              />
              <button
                type="submit"
                disabled={isTopupLoading}
                style={btnActionStyle}
              >
                {isTopupLoading ? "MEMPROSES..." : "ISI SALDO"}
              </button>
            </form>
          </div>

          {/* TRANSFER */}
          <div style={formCardStyle}>
            <h3
              style={{
                marginTop: 0,
                borderBottom: "2px solid #000",
                paddingBottom: "10px",
              }}
            >
              Transfer Uang
            </h3>
            {transferMessage.text && (
              <p
                style={{
                  backgroundColor: "#000",
                  color: "#fff",
                  padding: "8px",
                  fontWeight: "bold",
                }}
              >
                {transferMessage.text}
              </p>
            )}
            <form onSubmit={handleTransfer}>
              <label
                style={{
                  fontWeight: "bold",
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                Email Penerima
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="budi@gmail.com"
                style={inputStyle}
              />
              <label
                style={{
                  fontWeight: "bold",
                  display: "block",
                  marginBottom: "5px",
                }}
              >
                Nominal (Rp)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                placeholder="10000"
                style={inputStyle}
              />
              <button
                type="submit"
                disabled={isTransferLoading}
                style={btnActionStyle}
              >
                {isTransferLoading ? "MEMPROSES..." : "KIRIM UANG"}
              </button>
            </form>
          </div>
        </div>

        {/* TABEL */}
        <h3
          style={{ fontSize: "24px", fontWeight: "900", marginBottom: "20px" }}
        >
          Riwayat Transaksi
        </h3>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Tanggal</th>
              <th style={thStyle}>Tipe</th>
              <th style={thStyle}>Keterangan</th>
              <th style={thStyle}>Nominal</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((trx) => (
              <tr key={trx.id}>
                <td style={tdStyle}>
                  {new Date(trx.created_at).toLocaleDateString("id-ID")}
                </td>
                <td
                  style={{
                    ...tdStyle,
                    fontWeight: "bold",
                    textTransform: "uppercase",
                  }}
                >
                  {trx.type}
                </td>
                <td style={tdStyle}>{trx.description}</td>
                <td
                  style={{
                    ...tdStyle,
                    fontWeight: "900",
                    textAlign: "right",
                    fontSize: "18px",
                  }}
                >
                  {trx.amount < 0 ? "-" : "+"}Rp{" "}
                  {Math.abs(trx.amount).toLocaleString("id-ID")}
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td
                  colSpan="4"
                  style={{ ...tdStyle, textAlign: "center", padding: "30px" }}
                >
                  Belum ada transaksi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;

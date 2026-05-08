import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginRequest } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password123");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMessage("");
    setLoading(true);

    try {
      const data = await loginRequest(email, password);

      login(data.token);
      navigate("/employees");
    } catch {
      setErrorMessage("メールアドレスまたはパスワードが正しくありません");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>社員管理システム</h1>
        <h2 style={subtitleStyle}>ログイン</h2>

        {errorMessage && (
          <p style={errorStyle}>{errorMessage}</p>
        )}

        <form onSubmit={handleLogin}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>メールアドレス</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>パスワード</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />
          </div>

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? "ログイン中..." : "ログイン"}
          </button>
        </form>
      </div>
    </div>
  );
}
const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#f4f6f8",
};

const cardStyle = {
  width: "100%",
  maxWidth: "420px",
  backgroundColor: "#fff",
  padding: "32px",
  borderRadius: "12px",
  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.1)",
};

const titleStyle = {
  margin: 0,
  textAlign: "center" as const,
  fontSize: "24px",
};

const subtitleStyle = {
  marginTop: "8px",
  marginBottom: "24px",
  textAlign: "center" as const,
  fontSize: "18px",
  color: "#555",
};

const formGroupStyle = {
  marginBottom: "16px",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontWeight: "bold",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "14px",
  boxSizing: "border-box" as const,
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  backgroundColor: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer",
};

const errorStyle = {
  backgroundColor: "#fdecea",
  color: "#d32f2f",
  padding: "10px",
  borderRadius: "6px",
  marginBottom: "16px",
  fontSize: "14px",
};
export default LoginPage;
import { Link, useNavigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";

type Props = {
  children: ReactNode;
};

function Layout({ children }: Props) {
  const navigate = useNavigate();
  const { logout, role , email } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <header
        style={{
            backgroundColor: "#fff",
            borderBottom: "1px solid #e0e0e0",
            padding: "16px 32px",
            marginBottom: "32px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "24px" }}>社員管理システム</h1>

          <nav style={{ marginTop: "12px" }}>
            <Link to="/employees" style={{ marginRight: "12px" }}>
              一覧
            </Link>

            {role === "ADMIN" && (
                <Link to="/employees/new">新規登録</Link>
            )}
          </nav>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "14px" }}>{email}</div>
            <div style={{ fontSize: "12px", color: "#666" }}>
            権限: {role}
            </div>
        </div>

        <button
            onClick={handleLogout}
            style={{
            padding: "8px 14px",
            cursor: "pointer",
            }}
        >
            ログアウト
        </button>
        </div>
      </header>

      <main
        style={{
            maxWidth: "1000px",
            margin: "0 auto",
            padding: "0 24px 48px",
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default Layout;
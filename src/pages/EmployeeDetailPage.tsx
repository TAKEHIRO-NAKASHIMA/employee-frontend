import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteEmployee, getEmployeeById } from "../api/employeeApi";
import type { Employee } from "../types/employee";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";

function EmployeeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { role } = useAuth();

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const data = await getEmployeeById(Number(id));
        setEmployee(data);
        setErrorMessage("");
      } catch (error) {
        console.error(error);
        setErrorMessage("社員情報の取得に失敗しました");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;

    const confirmed = confirm("本当に削除しますか？");
    if (!confirmed) return;

    setLoading(true);
    try {
      await deleteEmployee(Number(id));
      navigate("/employees");
    } catch (error) {
      console.error(error);
      setErrorMessage("社員の削除に失敗しました");
    } finally {
      setLoading(false);
    }
  };

    if (loading) {
    return (
        <Layout>
        <PageHeader title="社員詳細" />
        <p>読み込み中...</p>
        </Layout>
    );
    }

    if (errorMessage) {
    return (
        <Layout>
        <PageHeader title="社員詳細" />
        <p style={{ color: "red" }}>{errorMessage}</p>
        </Layout>
    );
    }
    if (!employee) {
    return (
        <Layout>
        <PageHeader title="社員詳細" />
        <p>社員情報が見つかりませんでした。</p>
        </Layout>
    );
    }

return (
  <Layout>
    <PageHeader title="社員詳細" />

    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "20px",
      }}
    >
      <p>
        <strong>ID:</strong> {employee.id}
      </p>
      <p>
        <strong>社員番号:</strong> {employee.employeeCode}
      </p>
      <p>
        <strong>氏名:</strong> {employee.name}
      </p>
      <p>
        <strong>メールアドレス:</strong> {employee.email}
      </p>
      <p>
        <strong>役職:</strong> {employee.position}
      </p>
    </div>

    <div>
        {role === "ADMIN" && (
        <>
      <button onClick={() => navigate(`/employees/${employee.id}/edit`)}>
        編集
      </button>
      <button
        onClick={handleDelete}
        disabled={loading}
        style={{ marginLeft: "8px" }}
      >
        削除
      </button>
        </>
        )}

    </div>
  </Layout>
);
}

export default EmployeeDetailPage;
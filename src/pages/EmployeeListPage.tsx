import { Link , useNavigate} from "react-router-dom";
import { useEmployees } from "../hooks/useEmployees";
import EmployeeSearchForm from "../components/EmployeeSearchForm";
import EmployeeList from "../components/EmployeeList";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

function EmployeeListPage() {
    const {
    employees,
    errorMessage,
    loading,
    currentPage,
    totalPages,
    searchParams,
    setSearchParams,
    sortParams,
    changeSort,
    search,
    fetchEmployees,
    movePage,
    removeEmployee,
    } = useEmployees();

    const navigate = useNavigate();

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        await search(searchParams);
    };

    const handleClear = async () => {
        await fetchEmployees();
    };
        const handleDelete = async (id: number) => {
        const confirmed = confirm("本当に削除しますか？");
        if (!confirmed) return;

        try {
            await removeEmployee(id);
        } catch (error) {
            console.error(error);
            alert("社員の削除に失敗しました");
        }
    };

    const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setSearchParams((prev) => ({
        ...prev,
        [name]: value,
    }));
    };
// ソート変更ハンドラを追加
    const handleSortChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
  const value = e.target.value;

  const [sortField, sortDirection] = value.split(",");

  await changeSort({
    sortField,
    sortDirection,
  });
};

  return (
  <Layout>
    <PageHeader title="社員一覧" />

    <div style={{ marginBottom: "16px" }}>
      <Link to="/employees/new">
        <button>新規登録へ</button>
      </Link>
    </div>

    {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
    {loading && <p>読み込み中...</p>}

    <EmployeeSearchForm
    searchParams={searchParams}
    onChange={handleSearchInputChange}
    onSearch={handleSearch}
    onClear={handleClear}
    />
    <div style={{ marginBottom: "16px" }}>
    <label style={{ marginRight: "8px" }}>並び替え:</label>
    <select
        value={`${sortParams.sortField},${sortParams.sortDirection}`}
        onChange={handleSortChange}
    >
        <option value="id,asc">ID昇順</option>
        <option value="id,desc">ID降順</option>
        <option value="name,asc">氏名昇順</option>
        <option value="name,desc">氏名降順</option>
        <option value="employeeCode,asc">社員番号昇順</option>
        <option value="employeeCode,desc">社員番号降順</option>
    </select>
    </div>

    <EmployeeList
      employees={employees}
      onDetail={(id) => navigate(`/employees/${id}`)}
      onEdit={(employee) => navigate(`/employees/${employee.id}/edit`)}
      onDelete={handleDelete}
    />

    <div style={{ marginTop: "20px" }}>
      <button
        onClick={() => movePage(currentPage - 1)}
        disabled={currentPage === 0 || loading}
      >
        前へ
      </button>

      <span style={{ margin: "0 12px" }}>
        {currentPage + 1} / {totalPages === 0 ? 1 : totalPages}
      </span>

        <button
        onClick={() => movePage(currentPage + 1)}
        disabled={currentPage >= totalPages - 1 || loading}
        >
            次へ
        </button>
    </div>
  </Layout>
);
}

export default EmployeeListPage;
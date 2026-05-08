import type { EmployeeSearchParams } from "../types/employee";

type Props = {
  searchParams: EmployeeSearchParams;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: (e: React.FormEvent) => void;
  onClear: () => void;
};

function EmployeeSearchForm({
  searchParams,
  onChange,
  onSearch,
  onClear,
}: Props) {
  return (
    <form onSubmit={onSearch} style={{ marginBottom: "20px" }}>
      <div style={{ marginBottom: "8px" }}>
        <input
          type="text"
          name="name"
          placeholder="氏名で検索"
          value={searchParams.name}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "8px" }}>
        <input
          type="text"
          name="email"
          placeholder="メールアドレスで検索"
          value={searchParams.email}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "8px" }}>
        <input
          type="text"
          name="position"
          placeholder="役職で検索"
          value={searchParams.position}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      <button type="submit">検索</button>
      <button
        type="button"
        style={{ marginLeft: "8px" }}
        onClick={onClear}
      >
        クリア
      </button>
    </form>
  );
}

export default EmployeeSearchForm;
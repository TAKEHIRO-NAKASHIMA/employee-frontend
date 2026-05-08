import type { EmployeeFormData, EmployeeFormErrors } from "../types/employee";

type Props = {
  form: EmployeeFormData;
  editingId: number | null;
  loading: boolean;
  errors: EmployeeFormErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
};

function EmployeeForm({
  form,
  editingId,
  loading,
  errors,
  onChange,
  onSubmit,
  onCancel,
}: Props) {
  return (
    <form onSubmit={onSubmit} style={{ marginBottom: "30px" }}>
      <div style={{ marginBottom: "8px" }}>
        <input
          name="employeeCode"
          placeholder="社員番号"
          value={form.employeeCode}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.employeeCode && (
          <p style={{ color: "red", margin: "4px 0 0" }}>
            {errors.employeeCode}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "8px" }}>
        <input
          name="name"
          placeholder="氏名"
          value={form.name}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.name && (
          <p style={{ color: "red", margin: "4px 0 0" }}>
            {errors.name}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "8px" }}>
        <input
          name="email"
          placeholder="メールアドレス"
          value={form.email}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.email && (
          <p style={{ color: "red", margin: "4px 0 0" }}>
            {errors.email}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "8px" }}>
        <input
          name="position"
          placeholder="役職"
          value={form.position}
          onChange={onChange}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.position && (
          <p style={{ color: "red", margin: "4px 0 0" }}>
            {errors.position}
          </p>
        )}
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "処理中..." : editingId === null ? "登録" : "更新"}
      </button>

      {editingId !== null && (
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          style={{ marginLeft: "8px" }}
        >
          キャンセル
        </button>
      )}
    </form>
  );
}

export default EmployeeForm;
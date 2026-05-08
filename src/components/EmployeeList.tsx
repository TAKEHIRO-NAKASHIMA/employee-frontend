import type { Employee } from "../types/employee";

type Props = {
  employees: Employee[];
  onDetail: (id: number) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
};

function EmployeeList({ employees, onDetail, onEdit, onDelete }: Props) {
  return (
    <table
    style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "16px",
    }}
    >
    <thead>
        <tr style={{ backgroundColor: "#f5f5f5" }}>
        <th style={thStyle}>ID</th>
        <th style={thStyle}>社員番号</th>
        <th style={thStyle}>氏名</th>
        <th style={thStyle}>メール</th>
        <th style={thStyle}>役職</th>
        <th style={thStyle}>操作</th>
        </tr>
    </thead>

    <tbody>
        {employees.length === 0 ? (
        <tr>
            <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>
            社員データがありません
            </td>
        </tr>
        ) : (
        employees.map((employee) => (
            <tr
            key={employee.id}
            style={{ borderBottom: "1px solid #ddd" }}
            onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#f9f9f9")
            }
            onMouseLeave={(e) =>
                (e.currentTarget.style.background = "white")
            }
            >
            <td style={tdStyle}>{employee.id}</td>
            <td style={tdStyle}>{employee.employeeCode}</td>

            <td style={tdStyle}>
                <button
                type="button"
                onClick={() => onDetail(employee.id)}
                style={{
                    background: "none",
                    border: "none",
                    color: "#1976d2",
                    cursor: "pointer",
                    padding: 0,
                }}
                >
                {employee.name}
                </button>
            </td>

            <td style={tdStyle}>{employee.email}</td>
            <td style={tdStyle}>{employee.position}</td>

            <td style={tdStyle}>
                <div style={{ display: "flex", gap: "8px" }}>
                    <button
                    style={editButton}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    onClick={() => onEdit(employee)}
                    >
                    編集
                    </button>
                    <button
                    style={deleteButton}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    onClick={() => onDelete(employee.id)}
                    >
                    削除
                    </button>
                </div>
            </td>
            </tr>
        ))
        )}
    </tbody>
    </table>
  );
}

const thStyle = {
  padding: "12px",
  textAlign: "left" as const,
};

const tdStyle = {
  padding: "12px",
};

const editButton = {
  padding: "6px 10px",
  backgroundColor: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

const deleteButton = {
  padding: "6px 10px",
  backgroundColor: "#d32f2f",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

export default EmployeeList;
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployeeById, updateEmployee } from "../api/employeeApi";
import type { EmployeeFormData, EmployeeFormErrors } from "../types/employee";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

function EmployeeEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<EmployeeFormData>({
    employeeCode: "",
    name: "",
    email: "",
    position: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState<EmployeeFormErrors>({});

  useEffect(() => {
    const fetchEmployee = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const employee = await getEmployeeById(Number(id));
        setForm({
          employeeCode: employee.employeeCode,
          name: employee.name,
          email: employee.email,
          position: employee.position,
        });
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

  const validateForm = (): EmployeeFormErrors => {
    const newErrors: EmployeeFormErrors = {};

    if (!form.employeeCode.trim()) {
      newErrors.employeeCode = "社員番号は必須です";
    }

    if (!form.name.trim()) {
      newErrors.name = "氏名は必須です";
    }

    if (!form.email.trim()) {
      newErrors.email = "メールアドレスは必須です";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "メールアドレスの形式が正しくありません";
    }

    if (!form.position.trim()) {
      newErrors.position = "役職は必須です";
    }

    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      await updateEmployee(Number(id), form);
      navigate("/employees");
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("社員情報の更新に失敗しました");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/employees");
  };

    return (
    <Layout>
        <PageHeader title="社員編集" />

        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

        <EmployeeForm
        form={form}
        editingId={Number(id)}
        loading={loading}
        errors={errors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        />
    </Layout>
    );
}

export default EmployeeEditPage;
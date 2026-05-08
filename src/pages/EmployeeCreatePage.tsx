import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { createEmployee } from "../api/employeeApi";
import type { EmployeeFormData , EmployeeFormErrors } from "../types/employee";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

function EmployeeCreatePage() {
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

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
        return;
    }

    setLoading(true);

    try {
        await createEmployee(form);
        navigate("/employees");
    } catch (error) {
        console.error(error);
        if (error instanceof Error) {
        setErrorMessage(error.message);
        } else {
        setErrorMessage("社員の登録に失敗しました");
        }
    } finally {
        setLoading(false);
    }
    };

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

  const handleCancel = () => {
    navigate("/employees");
  };

    return (
    <Layout>
        <PageHeader title="社員登録" />

        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

        <EmployeeForm
        form={form}
        editingId={null}
        loading={loading}
        errors={errors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        />
    </Layout>
    );
}

export default EmployeeCreatePage;
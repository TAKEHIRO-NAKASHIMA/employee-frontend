import { useEffect, useState } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employeeApi";

import type {
  Employee,
  EmployeeFormData,
  EmployeeSearchParams,
  EmployeeSortParams,
} from "../types/employee";

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
    const [searchParams, setSearchParams] = useState<EmployeeSearchParams>({
        name: "",
        email: "",
        position: "",
    });
    const [sortParams, setSortParams] = useState<EmployeeSortParams>({
        sortField: "id",
        sortDirection: "asc",
    });

    const loadEmployees = async (
    page = 0,
    params: EmployeeSearchParams = { name: "", email: "", position: "" },
    sort: EmployeeSortParams = { sortField: "id", sortDirection: "asc" }
    ) => {
    const data = await getEmployees(page, pageSize, params, sort);
    setEmployees(data.content);
    setTotalPages(data.totalPages);
    setCurrentPage(data.number);
    };

    const fetchEmployees = async () => {
    setLoading(true);
    try {
        const emptyParams = { name: "", email: "", position: "" };
        const defaultSort = { sortField: "id", sortDirection: "asc" };

        await loadEmployees(0, emptyParams, defaultSort);
        setSearchParams(emptyParams);
        setSortParams(defaultSort);
        setErrorMessage("");
    } catch (error) {
        console.error(error);
        setErrorMessage("社員一覧の取得に失敗しました");
    } finally {
        setLoading(false);
    }
    };

  const addEmployee = async (form: EmployeeFormData) => {
    setLoading(true);
    try {
      await createEmployee(form);
      await loadEmployees(currentPage, searchParams, sortParams);
      setErrorMessage("");
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const editEmployee = async (id: number, form: EmployeeFormData) => {
    setLoading(true);
    try {
      await updateEmployee(id, form);
      await loadEmployees(currentPage, searchParams, sortParams);
      setErrorMessage("");
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removeEmployee = async (id: number) => {
    setLoading(true);
    try {
      await deleteEmployee(id);

      const nextPage =
        currentPage > 0 && employees.length === 1 ? currentPage - 1 : currentPage;

      await loadEmployees(nextPage, searchParams, sortParams);
      setErrorMessage("");
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

    const search = async (params: EmployeeSearchParams) => {
    setLoading(true);
    try {
        setSearchParams(params);
        await loadEmployees(0, params, sortParams);
        setErrorMessage("");
    } catch (error) {
        console.error(error);
        setErrorMessage("検索に失敗しました");
    } finally {
        setLoading(false);
    }
    };

  const movePage = async (page: number) => {
    setLoading(true);
    try {
      await loadEmployees(page, searchParams, sortParams);
      setErrorMessage("");
    } catch (error) {
      console.error(error);
      setErrorMessage("ページ切り替えに失敗しました");
    } finally {
      setLoading(false);
    }
  };
// sort変更する関数を追加
  const changeSort = async (sort: EmployeeSortParams) => {
  setLoading(true);
  try {
    setSortParams(sort);
    await loadEmployees(0, searchParams, sort);
    setErrorMessage("");
  } catch (error) {
    console.error(error);
    setErrorMessage("並び替えに失敗しました");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchEmployees();
  }, []);

    return {
    employees,
    errorMessage,
    loading,
    currentPage,
    totalPages,
    searchParams,
    setSearchParams,
    fetchEmployees,
    addEmployee,
    editEmployee,
    removeEmployee,
    search,
    movePage,
    sortParams,
    setSortParams,
    changeSort,
    };
};
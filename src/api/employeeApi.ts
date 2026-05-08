import axiosInstance from "./axiosInstance";

import type {
  Employee,
  EmployeeFormData,
  EmployeePageResponse,
  EmployeeSearchParams,
  EmployeeSortParams,
} from "../types/employee";

// 一覧取得
export const getEmployees = async (
  page: number,
  size: number,
  searchParams?: EmployeeSearchParams,
  sortParams?: EmployeeSortParams
): Promise<EmployeePageResponse> => {
  const params = {
    page,
    size,
    sortField: sortParams?.sortField || "id",
    sortDirection: sortParams?.sortDirection || "asc",
    name: searchParams?.name || "",
    email: searchParams?.email || "",
    position: searchParams?.position || "",
  };

  const res = await axiosInstance.get<EmployeePageResponse>(
    "/employees",
    { params }
  );

  return res.data;
};

// 登録
export const createEmployee = async (
  employee: EmployeeFormData
): Promise<Employee> => {
  const res = await axiosInstance.post<Employee>(
    "/employees",
    employee
  );

  return res.data;
};

// 更新
export const updateEmployee = async (
  id: number,
  employee: EmployeeFormData
): Promise<Employee> => {
  const res = await axiosInstance.put<Employee>(
    `/employees/${id}`,
    employee
  );

  return res.data;
};

// 削除
export const deleteEmployee = async (
  id: number
): Promise<void> => {
  await axiosInstance.delete(`/employees/${id}`);
};

// 1件取得
export const getEmployeeById = async (
  id: number
): Promise<Employee> => {
  const res = await axiosInstance.get<Employee>(
    `/employees/${id}`
  );

  return res.data;
};
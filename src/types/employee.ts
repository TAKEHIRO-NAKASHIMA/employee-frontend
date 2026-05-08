export type Employee = {
  id: number;
  employeeCode: string;
  name: string;
  email: string;
  position: string;
};

export type EmployeeFormData = {
  employeeCode: string;
  name: string;
  email: string;
  position: string;
};

export type EmployeePageResponse = {
  content: Employee[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
};

export type EmployeeFormErrors = {
  employeeCode?: string;
  name?: string;
  email?: string;
  position?: string;
};

export type EmployeeSearchParams = {
  name: string;
  email: string;
  position: string;
};

export type EmployeeSortParams = {
  sortField: string;
  sortDirection: string;
};
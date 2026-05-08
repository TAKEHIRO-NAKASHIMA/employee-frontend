import axiosInstance from "./axiosInstance";

type LoginResponse = {
  token: string;
};

export const loginRequest = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  const res = await axiosInstance.post<LoginResponse>("/auth/login", {
    email,
    password,
  });

  return res.data;
};
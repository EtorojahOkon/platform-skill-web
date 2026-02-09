import axios from "axios";
import { cookies } from "next/headers";
import { env } from "process";

export const serverApi = axios.create({
  baseURL: env.API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

serverApi.interceptors.request.use(async (config) => {
  const token = (await cookies()).get("access_token")?.value;

  if (!token) {
    throw new Error("Missing access token Unauthenticated");
  }

  config.headers.Authorization = `Bearer ${token}`;
  return config;
});

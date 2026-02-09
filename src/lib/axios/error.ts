import { AxiosError } from "axios";

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}

export function parseAxiosError(error: unknown): ApiErrorResponse {
  if (error instanceof AxiosError) {
    return (
      error.response?.data ?? {
        message: "Unexpected server error",
      }
    );
  }

  return { message: "Unknown error occurred" };
}

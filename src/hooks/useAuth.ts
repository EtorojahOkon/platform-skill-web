import { useState } from "react";
import { useRouter } from "next/navigation";
import { clientApi } from "@/lib/axios/client";
import { AxiosError } from "axios";
import { useUserStore } from "@/store";
import toast from "react-hot-toast";

interface AuthErrors {
  email?: string;
  password?: string;
  name?: string;
  general?: string;
  code?: string;
}

export default function useAuth() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});
  const isLoginDisabled = !email || !password || loading;

  const { setUser, setPendingEmail, pendingEmail } = useUserStore();

  const login = async () => {
    setLoading(true);
    setErrors({});

    try {
      const response = await clientApi.post("/api/auth/login", {
        email,
        password,
      });

      toast.success(response.data.message);

      const { user } = response.data.data;

      setUser(user);

      router.replace("/dashboard");
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 422) {
        setErrors(error.response.data.errors);
      } else {
         toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    setLoading(true);
    setErrors({});
    try {
        const response = await clientApi.post("/api/auth/register", {
            name,
            email,
            password,
            password_confirmation: password, // As simplified in plan
        });

        toast.success(response.data.message || "Registration successful");
        
        setPendingEmail(email);
        
        router.push("/verify-email");
    } catch (error) {
       if (error instanceof AxiosError && error.response?.status === 422) {
        setErrors(error.response.data.errors);
      } else {
        toast.error("Registration failed. Please try again.");
      }
    } finally {
        setLoading(false);
    }
  };

  const verifyEmail = async (code: string) => {
    setLoading(true);
    setErrors({});
    try {
        if (!pendingEmail) {
           router.replace("/register");
           return;
        }

        const response = await clientApi.post("/api/auth/verify-email", {
            email: pendingEmail,
            code
        });

        toast.success(response.data.message || "Email verified successfully");

        const { user } = response.data.data;
        setUser(user);
        setPendingEmail(null); 

        router.replace("/dashboard");

    } catch (error) {
        if (error instanceof AxiosError && error.response?.status === 422) {
             setErrors(error.response.data.errors);
        } else {
            toast.error("Verification failed. Please check the code and try again.");
        }
    } finally {
        setLoading(false);
    }
  }

  return {
    loading,
    errors,
    email,
    password,
    name,
    setEmail,
    setPassword,
    setName,
    login,
    register,
    verifyEmail,
    isLoginDisabled,
  };
}

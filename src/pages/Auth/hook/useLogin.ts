import { API_URL } from "../../../service/api";
import { useNavigate } from "react-router-dom";
import { Bounce, toast } from "react-toastify";
import { useState } from "react";
import { apiFetch } from "../../../service/apiFetch";
import { staffAuth, userAuth } from "../../../service/auth";

interface LoginForm {
  email: string;
  password: string;
}

export const useLogin = (form: LoginForm) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const formData = new FormData();
    formData.append("email", form.email);
    formData.append("password", form.password);

    setLoading(true);

    try {
      const response = await apiFetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          response.status === 401
            ? "Invalid email or password!"
            : (data?.message ?? "Login failed");
        toast.warning(message, {
          position: "top-right",
          autoClose: 5000,
          theme: "light",
          transition: Bounce,
        });
        return;
      }

      const { user, accessToken, refreshToken, hasOrganizerProfile } = data;

      const isStaff = user.role === "admin" || user.role === "organizer";
      const auth = isStaff ? staffAuth : userAuth;
      const storage = isStaff ? sessionStorage : localStorage;

      auth.saveTokens(accessToken, refreshToken);

      storage.setItem(
        "user",
        JSON.stringify({
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          organizerId: user.organizerProfile?.id ?? null,
        }),
      );

      toast.success("Login success", {
        position: "top-right",
        autoClose: 2000,
        transition: Bounce,
      });

      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "organizer") {
        navigate(hasOrganizerProfile ? "/organizer" : "/organizer/setup");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Network failed:", error);
      toast.error("Cannot reach the server. Please try again.", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    handleLogin,
    loading,
  };
};

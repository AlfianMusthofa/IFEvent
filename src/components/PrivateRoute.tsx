import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { API_URL } from "../service/api";
import { userAuth } from "../service/auth";

const PrivateRoute = () => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    const checkAuth = async () => {
      if (!userAuth.getAccessToken() && !userAuth.getRefreshToken()) {
        if (active) setLoading(false);
        return;
      }

      try {
        const response = await userAuth.fetchWithAuth(`${API_URL}/auth/me`);

        if (response.ok) {
          if (active) setAuthorized(true);
          return;
        }

        // sesi benar-benar tidak valid: bersihkan
        if (response.status === 401 || response.status === 403) {
          userAuth.clearTokens();
          localStorage.removeItem("user");
        }
      } catch (error) {
        // jaringan/server bermasalah: jangan hapus token, user tidak perlu login ulang
        console.log("Auth check failed:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    void checkAuth();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Checking authentication...</p>;
  }

  return authorized ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;

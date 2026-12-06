import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { API_URL } from "../service/api";

type Role = "admin" | "organizer";

const RoleRoute = ({ role }: { role: Role }) => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasRole, setHasRole] = useState(false);

  useEffect(() => {
    const checkRole = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) {
        setLoading(false);
        return;
      }

      try {
        let response = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (response.status === 401 || response.status === 403) {
          const storedRefreshToken = sessionStorage.getItem("refreshToken");
          if (!storedRefreshToken) throw new Error("Refresh token missing");

          const refreshResponse = await fetch(`${API_URL}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken: storedRefreshToken }),
          });

          if (!refreshResponse.ok) throw new Error("Refresh token invalid");

          const refreshedData = await refreshResponse.json();
          const newAccessToken: string = refreshedData.accessToken;
          sessionStorage.setItem("accessToken", newAccessToken);

          if (refreshedData.refreshToken) {
            sessionStorage.setItem("refreshToken", refreshedData.refreshToken);
          }

          response = await fetch(`${API_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${newAccessToken}` },
          });
        }

        if (!response.ok) throw new Error("Unauthorized");

        const data = await response.json();
        const user = data.user ?? data;
        setIsAuthenticated(true);
        setHasRole(user.role === role);
      } catch (error) {
        console.log(`${role} auth failed:`, error);
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
      } finally {
        setLoading(false);
      }
    };

    checkRole();
  }, [role]);

  if (loading) {
    return <p className="text-center mt-10">Checking authentication...</p>;
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return hasRole ? <Outlet /> : <Navigate to="/" replace />;
};

export default RoleRoute;

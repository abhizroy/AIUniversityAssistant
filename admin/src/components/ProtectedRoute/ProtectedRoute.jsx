import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { getCurrentUser } from "../../services/authService";

function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);

  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();

        // Update latest user information
        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );

        // Only admins can access
        if (
          response.user.role !== "admin" &&
          response.user.role !== "super_admin"
        ) {
          throw new Error("Unauthorized");
        }

        setAuthenticated(true);
      } catch (error) {
        console.log(error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setAuthenticated(false);
      }

      setLoading(false);
    };

    verifyUser();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "20px",
          fontWeight: "600",
        }}
      >
        Verifying Session...
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
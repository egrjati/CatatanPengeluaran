import { Navigate } from "react-router";

export function RuteTerlindungi({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
}
export default RuteTerlindungi;

import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const isLogin = true;

  if (!isLogin) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
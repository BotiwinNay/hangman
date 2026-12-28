import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Game from "./pages/Game.jsx";
import Login from "./pages/Login.jsx";

export default function App() {
  const { isLoggedIn } = useAuth();
  const home = isLoggedIn ? "/game" : "/login";

  return (
    <Routes>
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/game" replace /> : <Login />}
      />
      <Route
        path="/game"
        element={isLoggedIn ? <Game /> : <Navigate to="/login" replace />}
      />
      {/* Index and unknown URLs */}
      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}

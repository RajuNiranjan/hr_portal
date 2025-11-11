import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import DashBoard from "./pages/DashBoard";
import AuthRedirect from "./routes/AuthRedirect";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { useDispatch } from "react-redux";
import { useRefreshTokenQuery } from "./redux/features/auth/authApi";
import { useEffect } from "react";
import { setCredentials } from "./redux/features/auth/authSlice";
import AddEmploye from "./pages/AddEmploye";
import { Toaster } from "react-hot-toast";
const App = () => {
  const dispatch = useDispatch();
  const { data, isSuccess } = useRefreshTokenQuery(undefined, { skip: false });

  useEffect(() => {
    if (isSuccess && data) {
      dispatch(
        setCredentials({ user: data.user, accessToken: data.access_token })
      );
    }
  }, [isSuccess, data, dispatch]);

  return (
    <>
      <Routes>
        <Route element={<AuthRedirect />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/employees/new" element={<AddEmploye />} />
          <Route path="/employees/:id/edit" element={<AddEmploye />} />
        </Route>
      </Routes>
      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
};

export default App;

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../redux/store";
import { useLogoutMutation } from "../../redux/features/auth/authApi";
import { logout } from "../../redux/features/auth/authSlice";

const Header: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutUser, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      dispatch(logout());
      navigate("/login");
    }
  };

  return (
    <header className="w-full bg-[hsl(var(--background))] border-b border-[hsl(var(--border))] py-3 px-6 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-[hsl(var(--foreground))]">
        HR Portal
      </h1>

      {user ? (
        <div className="flex items-center gap-4">
          <div className="text-sm text-[hsl(var(--muted-foreground))] text-right">
            <p className="font-medium text-[hsl(var(--foreground))]">
              {user.username}
            </p>
            <p className="text-xs text-[hsl(var(--muted-foreground))] capitalize">
              {user.role}
            </p>
          </div>

          <button
            onClick={handleLogout}
            disabled={isLoading}
            className="px-4 py-2 text-sm rounded-lg font-medium bg-black text-white hover:opacity-90 transition disabled:opacity-60"
          >
            {isLoading ? "Logging out..." : "Logout"}
          </button>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 text-sm rounded-lg font-medium bg-black text-white hover:opacity-90"
        >
          Login
        </button>
      )}
    </header>
  );
};

export default Header;
